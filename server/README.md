# Granther Backend

This is a minimal Express backend that initializes the Firebase Admin SDK using a service account JSON provided via the `FIREBASE_SERVICE_ACCOUNT` environment variable.

Setup (Windows PowerShell):

1. Install dependencies:

```powershell
cd server
npm install
```

2. Create a Firebase service account key in the Firebase Console and save the JSON file locally (e.g. `serviceAccountKey.json`).

3. Load the service account JSON into the env var and start the server (PowerShell):

```powershell
# Load service account and start server
$env:FIREBASE_SERVICE_ACCOUNT = Get-Content serviceAccountKey.json -Raw; npm start
```

Notes:
- Keep your service account private. Do not commit it to git.
- The server exposes `/health` and `/user/:uid` endpoints as examples of server-side Firebase Admin usage.
