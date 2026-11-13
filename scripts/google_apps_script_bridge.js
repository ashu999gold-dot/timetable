/**
 * ==============================================================================
 * IITGN TIMETABLE AUTO-SYNC BRIDGE (Google Apps Script)
 * ==============================================================================
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1v830eIZkD6xRmIOOU4q9gfLZdmj9dXngj640kqMw7dw/edit
 *
 * HOW IT WORKS:
 * 1. Runs natively inside your IITGN Google Account (@iitgn.ac.in).
 * 2. Exports the domain-restricted spreadsheet directly to .xlsx format using
 *    your authenticated IITGN Google session token.
 * 3. Compares the MD5 checksum to detect if any course or slot was modified.
 * 4. Automatically commits `timetable_sem2.xlsx` to your GitHub repository.
 * 5. GitHub Actions detects the new file, executes `process_timetable.py`,
 *    and deploys the updated schedule to your website!
 *
 * ==============================================================================
 * 3-MINUTE SETUP:
 * 1. Open https://script.google.com logged into your @iitgn.ac.in account.
 * 2. Click "New Project" and paste this code into Code.gs.
 * 3. In Project Settings (gear icon on left) -> "Script Properties", add:
 *      - GITHUB_TOKEN: A GitHub Personal Access Token (classic, scope: 'repo').
 *      - GITHUB_REPO: "ashu999gold-dot/timetable" (or your repo name).
 * 4. Click Triggers (clock icon on left) -> "Add Trigger":
 *      - Choose function: `syncTimetableToGitHub`
 *      - Event source: Time-driven
 *      - Type: Day timer (e.g. 6am to 7am) or Hour timer (every 4 to 6 hours).
 * 5. Click "Run" once to grant permission. That's it!
 * ==============================================================================
 */

const SPREADSHEET_ID = "1v830eIZkD6xRmIOOU4q9gfLZdmj9dXngj640kqMw7dw";

function syncTimetableToGitHub() {
  const props = PropertiesService.getScriptProperties();
  const githubToken = props.getProperty("GITHUB_TOKEN");
  const githubRepo = props.getProperty("GITHUB_REPO") || "ashu999gold-dot/timetable";
  const branch = props.getProperty("GITHUB_BRANCH") || "main";
  const targetPath = "timetable_sem2.xlsx";

  if (!githubToken) {
    Logger.log("ERROR: GITHUB_TOKEN is missing. Please add it to Script Properties.");
    return;
  }

  // 1. Export the domain-restricted Google Sheet as an XLSX blob
  const exportUrl = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=xlsx`;
  const fetchOptions = {
    headers: {
      "Authorization": "Bearer " + ScriptApp.getOAuthToken()
    },
    muteHttpExceptions: true
  };

  Logger.log("Fetching latest timetable from Google Sheets (" + SPREADSHEET_ID + ")...");
  const response = UrlFetchApp.fetch(exportUrl, fetchOptions);
  
  if (response.getResponseCode() !== 200) {
    Logger.log("Export failed with status " + response.getResponseCode() + ": " + response.getContentText().slice(0, 300));
    return;
  }

  const bytes = response.getBlob().getBytes();
  const base64Content = Utilities.base64Encode(bytes);
  
  // Compute MD5 hash to avoid redundant commits
  const currentMd5 = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bytes)
    .map(b => (b < 0 ? b + 256 : b).toString(16).padStart(2, '0'))
    .join('');

  Logger.log("Exported XLSX size: " + bytes.length + " bytes | Checksum: " + currentMd5);

  const lastSeenMd5 = props.getProperty("LAST_SEEN_MD5");
  if (currentMd5 === lastSeenMd5) {
    Logger.log("Timetable has not changed since last check. Skipping commit.");
    return;
  }

  // 2. Fetch existing file SHA from GitHub (needed to update an existing file via Contents API)
  const fileUrl = `https://api.github.com/repos/${githubRepo}/contents/${targetPath}?ref=${branch}`;
  const getFileOptions = {
    method: "get",
    headers: {
      "Authorization": "token " + githubToken,
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "IITGN-Timetable-Sync"
    },
    muteHttpExceptions: true
  };

  let existingSha = null;
  const fileRes = UrlFetchApp.fetch(fileUrl, getFileOptions);
  if (fileRes.getResponseCode() === 200) {
    const fileData = JSON.parse(fileRes.getContentText());
    existingSha = fileData.sha;
  }

  // 3. Commit updated XLSX directly to GitHub repository
  const putUrl = `https://api.github.com/repos/${githubRepo}/contents/${targetPath}`;
  const putPayload = {
    message: "chore(sync): automated sync of timetable_sem2.xlsx from official IITGN Google Sheet",
    content: base64Content,
    branch: branch
  };
  if (existingSha) {
    putPayload.sha = existingSha;
  }

  const putOptions = {
    method: "put",
    contentType: "application/json",
    headers: {
      "Authorization": "token " + githubToken,
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "IITGN-Timetable-Sync"
    },
    payload: JSON.stringify(putPayload),
    muteHttpExceptions: true
  };

  const putRes = UrlFetchApp.fetch(putUrl, putOptions);
  if (putRes.getResponseCode() === 200 || putRes.getResponseCode() === 201) {
    Logger.log("SUCCESS! Pushed updated " + targetPath + " to GitHub branch " + branch);
    props.setProperty("LAST_SEEN_MD5", currentMd5);
  } else {
    Logger.log("Commit to GitHub failed: " + putRes.getContentText());
  }
}
