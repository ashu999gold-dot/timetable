"""
SlotSync • Automated Online Timetable Synchronizer
Downloads updated .xlsx from IITGN-restricted Google Sheets / Drive,
compares hashes, executes parser, and updates courses.js.
"""

import os
import sys
import hashlib
import argparse
import subprocess
import urllib.parse
import requests

DEFAULT_SEM2_SHEET_ID = "1v830eIZkD6xRmIOOU4q9gfLZdmj9dXngj640kqMw7dw"
XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
GSHEET_MIME = "application/vnd.google-apps.spreadsheet"


def get_file_md5(filepath):
    if not os.path.exists(filepath):
        return None
    hash_md5 = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            hash_md5.update(chunk)
    return hash_md5.hexdigest()


def refresh_google_access_token(client_id, client_secret, refresh_token):
    if not (client_id and client_secret and refresh_token):
        return None
    resp = requests.post(
        "https://oauth2.googleapis.com/token",
        data={
            "client_id": client_id,
            "client_secret": client_secret,
            "refresh_token": refresh_token,
            "grant_type": "refresh_token",
        },
        timeout=30,
    )
    if resp.status_code != 200:
        raise RuntimeError(
            f"OAuth token refresh failed with HTTP {resp.status_code}: {resp.text[:200]}"
        )
    token = resp.json().get("access_token")
    if not token:
        raise RuntimeError("OAuth token refresh response did not include access_token.")
    return token


def download_gdrive_file(file_id, dest_path, access_token=None):
    """
    Downloads a native Google Spreadsheet (via /export) or binary Drive file
    (via ?alt=media) to dest_path, validating that the result is an XLSX zip.
    """
    headers = {}
    if access_token:
        headers["Authorization"] = f"Bearer {access_token}"

    mime_type = None
    if access_token:
        meta_url = f"https://www.googleapis.com/drive/v3/files/{file_id}?fields=mimeType,name"
        meta_resp = requests.get(meta_url, headers=headers, timeout=30)
        if meta_resp.status_code == 200:
            meta = meta_resp.json()
            mime_type = meta.get("mimeType")
            print(f"Detected Drive file '{meta.get('name', file_id)}' ({mime_type})")

    if mime_type == GSHEET_MIME:
        encoded_mime = urllib.parse.quote(XLSX_MIME, safe="")
        url = f"https://www.googleapis.com/drive/v3/files/{file_id}/export?mimeType={encoded_mime}"
    elif mime_type is not None:
        url = f"https://www.googleapis.com/drive/v3/files/{file_id}?alt=media"
    else:
        # Without Drive metadata (e.g. public sheet fallback), try Docs XLSX export
        url = f"https://docs.google.com/spreadsheets/d/{file_id}/export?format=xlsx"

    print(f"Downloading file {file_id} to {dest_path}...")
    response = requests.get(url, headers=headers, stream=True, timeout=60)
    if response.status_code != 200:
        raise RuntimeError(
            f"Google Drive download failed with HTTP {response.status_code}: {response.text[:200]}"
        )

    with open(dest_path, "wb") as f:
        for chunk in response.iter_content(chunk_size=8192):
            if chunk:
                f.write(chunk)

    with open(dest_path, "rb") as f:
        magic = f.read(4)
    if not magic.startswith(b"PK"):
        os.remove(dest_path)
        raise RuntimeError(
            f"Downloaded payload for {file_id} is not a valid XLSX archive (magic={magic!r})."
        )

    print(f"Successfully saved to {dest_path} ({os.path.getsize(dest_path)} bytes)")


def sync(sem2_file_id=None, sem1_file_id=None, access_token=None, force=False):
    base_dir = os.path.dirname(os.path.abspath(__file__))
    sem2_target = os.path.join(base_dir, "timetable_sem2.xlsx")
    sem1_target = os.path.join(base_dir, "timetable_sem1.xlsx")

    if not access_token:
        access_token = refresh_google_access_token(
            os.environ.get("GDRIVE_CLIENT_ID"),
            os.environ.get("GDRIVE_CLIENT_SECRET"),
            os.environ.get("GDRIVE_REFRESH_TOKEN"),
        )

    changed = False

    if sem2_file_id and access_token:
        old_hash = get_file_md5(sem2_target)
        temp_dest = sem2_target + ".tmp"
        download_gdrive_file(sem2_file_id, temp_dest, access_token)
        new_hash = get_file_md5(temp_dest)
        if force or old_hash != new_hash:
            os.replace(temp_dest, sem2_target)
            print("Semester II Excel updated with new changes!")
            changed = True
        else:
            os.remove(temp_dest)
            print("Semester II file has not changed (identical MD5).")

    if sem1_file_id and access_token:
        old_hash = get_file_md5(sem1_target)
        temp_dest = sem1_target + ".tmp"
        download_gdrive_file(sem1_file_id, temp_dest, access_token)
        new_hash = get_file_md5(temp_dest)
        if force or old_hash != new_hash:
            os.replace(temp_dest, sem1_target)
            print("Semester I Excel updated with new changes!")
            changed = True
        else:
            os.remove(temp_dest)
            print("Semester I file has not changed (identical MD5).")

    if changed or force:
        print("\nRegenerating courses.js...")
        py_exec = sys.executable
        script_path = os.path.join(base_dir, "process_timetable.py")
        subprocess.check_call([py_exec, script_path])
        print("Sync complete!")
    else:
        print("No changes detected. Timetable is already up to date.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Synchronize online timetable")
    parser.add_argument(
        "--sem2-id",
        help="Google Sheet / Drive File ID for Sem-II",
        default=os.environ.get("IITGN_SEM2_FILE_ID") or DEFAULT_SEM2_SHEET_ID,
    )
    parser.add_argument(
        "--sem1-id",
        help="Google Sheet / Drive File ID for Sem-I",
        default=os.environ.get("IITGN_SEM1_FILE_ID"),
    )
    parser.add_argument(
        "--token",
        help="Google OAuth2 / Service Account access token",
        default=os.environ.get("GOOGLE_ACCESS_TOKEN"),
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Force regenerate courses.js even if hash matches",
    )
    args = parser.parse_args()

    sync(args.sem2_id, args.sem1_id, args.token, args.force)
