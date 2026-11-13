"""
SlotSync • Automated Online Timetable Synchronizer
Downloads updated .xlsx from IITGN-restricted Google Drive / Link,
compares hashes, executes parser, and updates courses.js.
"""

import os
import sys
import hashlib
import argparse
import subprocess
import requests

def get_file_md5(filepath):
    if not os.path.exists(filepath):
        return None
    hash_md5 = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            hash_md5.update(chunk)
    return hash_md5.hexdigest()

def download_gdrive_file(file_id, dest_path, access_token=None):
    """
    Downloads file from Google Drive.
    If access_token is provided (OAuth2 / Service Account), uses official API with domain credentials.
    """
    url = f"https://www.googleapis.com/drive/v3/files/{file_id}?alt=media"
    headers = {}
    if access_token:
        headers["Authorization"] = f"Bearer {access_token}"

    print(f"Downloading file {file_id} to {dest_path}...")
    response = requests.get(url, headers=headers, stream=True)
    if response.status_code != 200:
        raise Exception(f"Google Drive download failed with HTTP {response.status_code}: {response.text[:200]}")

    with open(dest_path, "wb") as f:
        for chunk in response.iter_content(chunk_size=8192):
            if chunk:
                f.write(chunk)
    print(f"Successfully saved to {dest_path} ({os.path.getsize(dest_path)} bytes)")

def sync(sem2_file_id=None, sem1_file_id=None, access_token=None, force=False):
    base_dir = os.path.dirname(os.path.abspath(__file__))
    sem2_target = os.path.join(base_dir, "timetable_sem2.xlsx")
    sem1_target = os.path.join(base_dir, "timetable_sem1.xlsx")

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
    parser.add_argument("--sem2-id", help="Google Drive File ID for Sem-II", default=os.environ.get("IITGN_SEM2_FILE_ID"))
    parser.add_argument("--sem1-id", help="Google Drive File ID for Sem-I", default=os.environ.get("IITGN_SEM1_FILE_ID"))
    parser.add_argument("--token", help="Google OAuth2 / Service Account access token", default=os.environ.get("GOOGLE_ACCESS_TOKEN"))
    parser.add_argument("--force", action="store_true", help="Force regenerate courses.js even if hash matches")
    args = parser.parse_args()

    sync(args.sem2_id, args.sem1_id, args.token, args.force)
