/**
 * ==============================================================================
 * IITGN TIMETABLE AUTO-SYNC BRIDGE (Google Apps Script)
 * ==============================================================================
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1v830eIZkD6xRmIOOU4q9gfLZdmj9dXngj640kqMw7dw/edit?gid=333133726#gid=333133726
 *
 * HOW IT WORKS:
 * 1. Runs natively inside your IITGN Google Account (@iitgn.ac.in).
 * 2. Exports the domain-restricted Google Sheet directly to .xlsx format using
 *    Drive OAuth scope (explicitly requested via DriveApp).
 * 3. Validates the exported XLSX payload and compares MD5 checksums.
 * 4. Automatically commits `timetable_sem2.xlsx` to your GitHub repository.
 * 5. GitHub Actions detects the push, runs `process_timetable.py`, and
 *    deploys the updated `courses.js` to your website!
 *
 * ==============================================================================
 * 3-MINUTE SETUP:
 * 1. Open https://script.google.com logged into your @iitgn.ac.in account.
 * 2. Create/open your project and paste this entire file into Code.gs.
 * 3. In Project Settings (gear icon on left) -> "Script Properties", add:
 *      - GITHUB_TOKEN: GitHub Personal Access Token (classic 'repo' scope, or
 *        fine-grained PAT with Contents Read & Write on this repository).
 *      - GITHUB_REPO: "ashu999gold-dot/timetable" (optional, defaults to this).
 * 4. Select `syncTimetableToGitHub` and click "Run" once to authorize Drive +
 *    external URL fetch permissions.
 * 5. Either run `installHourlySyncTrigger` once from the editor OR add a
 *    time-driven trigger manually under Triggers (clock icon on left).
 * ==============================================================================
 */

const SPREADSHEET_ID = "1v830eIZkD6xRmIOOU4q9gfLZdmj9dXngj640kqMw7dw";
const TARGET_PATH = "timetable_sem2.xlsx";

/**
 * Exports the domain-restricted Google Sheet as raw XLSX bytes.
 * Calling DriveApp.getFileById ensures Apps Script requests the Drive OAuth
 * scope for ScriptApp.getOAuthToken().
 */
function exportSpreadsheetAsXlsxBytes(spreadsheetId) {
  let fileName = spreadsheetId;
  try {
    // Forces Apps Script's static analyzer to include the Drive OAuth scope
    // and verifies the active @iitgn.ac.in account can access the sheet.
    const file = DriveApp.getFileById(spreadsheetId);
    fileName = file.getName();
    Logger.log("Verified Drive access to: " + fileName);
  } catch (err) {
    throw new Error(
      "Cannot access spreadsheet " + spreadsheetId +
      ". Ensure this script runs under an @iitgn.ac.in account with view access. Details: " + err
    );
  }

  const token = ScriptApp.getOAuthToken();
  const driveExportUrl =
    "https://www.googleapis.com/drive/v3/files/" +
    encodeURIComponent(spreadsheetId) +
    "/export?mimeType=" +
    encodeURIComponent("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");

  let response = UrlFetchApp.fetch(driveExportUrl, {
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true
  });

  // Fallback to Docs export URL if Drive v3 export fails
  if (response.getResponseCode() !== 200) {
    Logger.log(
      "Drive v3 export returned HTTP " + response.getResponseCode() +
      ", trying Docs export fallback..."
    );
    const docsExportUrl =
      "https://docs.google.com/spreadsheets/d/" +
      encodeURIComponent(spreadsheetId) +
      "/export?format=xlsx";
    response = UrlFetchApp.fetch(docsExportUrl, {
      headers: { Authorization: "Bearer " + token },
      followRedirects: false,
      muteHttpExceptions: true
    });
  }

  if (response.getResponseCode() !== 200) {
    throw new Error(
      "Export failed with HTTP " + response.getResponseCode() + ": " +
      response.getContentText().slice(0, 300)
    );
  }

  const bytes = response.getBlob().getBytes();
  // XLSX files are ZIP archives and must start with 'PK' (0x50, 0x4B)
  if (!bytes || bytes.length < 4 || bytes[0] !== 80 || bytes[1] !== 75) {
    throw new Error(
      "Exported response is not a valid XLSX archive (size=" +
      (bytes ? bytes.length : 0) + "). Check Drive permissions."
    );
  }

  return bytes;
}

function syncTimetableToGitHub() {
  const props = PropertiesService.getScriptProperties();
  let githubToken = (props.getProperty("GITHUB_TOKEN") || "").trim();
  // Strip accidental surrounding quotes or "Bearer "/"token " prefixes
  githubToken = githubToken.replace(/^["']|["']$/g, "").replace(/^(Bearer|token)\s+/i, "").trim();
  const githubRepo = (props.getProperty("GITHUB_REPO") || "ashu999gold-dot/timetable").trim();
  const branch = (props.getProperty("GITHUB_BRANCH") || "main").trim();
  const spreadsheetId = (props.getProperty("SPREADSHEET_ID") || SPREADSHEET_ID).trim();

  if (!githubToken) {
    Logger.log("ERROR: GITHUB_TOKEN is missing. Add it in Project Settings -> Script Properties.");
    return;
  }

  const tokenFormat = githubToken.startsWith("github_pat_")
    ? "github_pat_*"
    : githubToken.startsWith("ghp_")
      ? "ghp_*"
      : "unrecognized (expected ghp_... or github_pat_...)";
  Logger.log("Using GITHUB_TOKEN format: " + tokenFormat + " | length: " + githubToken.length);

  // 1. Export the Google Sheet as XLSX bytes
  const bytes = exportSpreadsheetAsXlsxBytes(spreadsheetId);
  const base64Content = Utilities.base64Encode(bytes);

  const currentMd5 = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bytes)
    .map(b => (b < 0 ? b + 256 : b).toString(16).padStart(2, "0"))
    .join("");
  Logger.log("Exported XLSX size: " + bytes.length + " bytes | MD5: " + currentMd5);

  // 2. Check existing file on GitHub first so missing repo files are always uploaded
  const ghHeaders = {
    Authorization: "Bearer " + githubToken,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "IITGN-Timetable-Sync"
  };

  const fileUrl =
    "https://api.github.com/repos/" + githubRepo + "/contents/" + TARGET_PATH + "?ref=" + encodeURIComponent(branch);
  const fileRes = UrlFetchApp.fetch(fileUrl, {
    method: "get",
    headers: ghHeaders,
    muteHttpExceptions: true
  });

  let existingSha = null;
  const fileCode = fileRes.getResponseCode();
  if (fileCode === 200) {
    const fileData = JSON.parse(fileRes.getContentText());
    existingSha = fileData.sha;
  } else if (fileCode !== 404) {
    throw new Error(
      "GitHub contents lookup failed with HTTP " + fileCode + ": " +
      fileRes.getContentText().slice(0, 300)
    );
  }

  const lastSeenMd5 = props.getProperty("LAST_SEEN_MD5");
  if (existingSha && currentMd5 === lastSeenMd5) {
    Logger.log("Timetable has not changed since last check (MD5 matches and file exists on GitHub). Skipping commit.");
    return;
  }

  // 3. Commit updated XLSX to GitHub repository
  const putUrl = "https://api.github.com/repos/" + githubRepo + "/contents/" + TARGET_PATH;
  const putPayload = {
    message: "chore(sync): automated sync of " + TARGET_PATH + " from official IITGN Google Sheet",
    content: base64Content,
    branch: branch
  };
  if (existingSha) {
    putPayload.sha = existingSha;
  }

  const putRes = UrlFetchApp.fetch(putUrl, {
    method: "put",
    contentType: "application/json",
    headers: ghHeaders,
    payload: JSON.stringify(putPayload),
    muteHttpExceptions: true
  });

  const putCode = putRes.getResponseCode();
  if (putCode === 200 || putCode === 201) {
    Logger.log("SUCCESS! Pushed updated " + TARGET_PATH + " to GitHub branch " + branch);
    props.setProperty("LAST_SEEN_MD5", currentMd5);
  } else {
    throw new Error("Commit to GitHub failed (HTTP " + putCode + "): " + putRes.getContentText());
  }
}

/**
 * Optional helper: run once from the Apps Script editor to set up an automatic
 * 4-hour sync trigger without duplicating existing triggers.
 */
function installSyncTrigger() {
  const existing = ScriptApp.getProjectTriggers();
  for (const t of existing) {
    if (t.getHandlerFunction() === "syncTimetableToGitHub") {
      ScriptApp.deleteTrigger(t);
    }
  }
  ScriptApp.newTrigger("syncTimetableToGitHub")
    .timeBased()
    .everyHours(4)
    .create();
  Logger.log("Installed 4-hour time-driven trigger for syncTimetableToGitHub.");
}
