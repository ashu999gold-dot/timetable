/**
 * ==============================================================================
 * IITGN TIMETABLE AUTO-SYNC BRIDGE (Google Apps Script)
 * ==============================================================================
 * Setup Instructions:
 * 1. Log in to your IITGN Google Account (@iitgn.ac.in).
 * 2. Go to https://script.google.com and click "New Project".
 * 3. Paste this entire code into `Code.gs`.
 * 4. In Project Settings -> Script Properties, add:
 *      - GITHUB_TOKEN: A GitHub Personal Access Token (classic, with 'repo' scope).
 *      - GITHUB_REPO: Your GitHub repo in format "username/repository" (e.g. "ashu999gold-dot/timetable").
 *      - SEM2_FILE_ID: The Google Drive File ID from your college's timetable link.
 * 5. Click "Triggers" (clock icon on the left) -> "Add Trigger":
 *      - Function to run: `checkAndSyncTimetable`
 *      - Event source: Time-driven
 *      - Type: Day timer (e.g. 6am to 7am) or Hour timer (every 6 hours).
 * ==============================================================================
 */

function checkAndSyncTimetable() {
  const props = PropertiesService.getScriptProperties();
  const githubToken = props.getProperty('GITHUB_TOKEN');
  const githubRepo = props.getProperty('GITHUB_REPO');
  const fileId = props.getProperty('SEM2_FILE_ID');

  if (!githubToken || !githubRepo || !fileId) {
    Logger.log('Error: Missing required Script Properties (GITHUB_TOKEN, GITHUB_REPO, SEM2_FILE_ID)');
    return;
  }

  // 1. Fetch file metadata inside IITGN Domain
  const file = DriveApp.getFileById(fileId);
  const lastUpdated = file.getLastUpdated().getTime().toString();
  const previousUpdated = props.getProperty('LAST_SEEN_UPDATE');

  Logger.log('Current File Timestamp: ' + lastUpdated);
  Logger.log('Previous Seen Timestamp: ' + previousUpdated);

  if (lastUpdated === previousUpdated) {
    Logger.log('No new updates detected in the timetable file.');
    return;
  }

  // 2. Trigger GitHub Actions repository_dispatch
  const url = `https://api.github.com/repos/${githubRepo}/dispatches`;
  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'Authorization': `token ${githubToken}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'IITGN-Timetable-Sync-Script'
    },
    payload: JSON.stringify({
      event_type: 'timetable-update',
      client_payload: {
        file_name: file.getName(),
        last_modified: lastUpdated
      }
    }),
    muteHttpExceptions: true
  };

  const response = UrlFetchApp.fetch(url, options);
  const statusCode = response.getResponseCode();

  if (statusCode === 204) {
    Logger.log('Successfully triggered GitHub Action workflow dispatch!');
    props.setProperty('LAST_SEEN_UPDATE', lastUpdated);
  } else {
    Logger.log('Failed to trigger GitHub Action: ' + response.getContentText());
  }
}
