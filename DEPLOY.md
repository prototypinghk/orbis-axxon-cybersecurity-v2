# Singleton `index.html` → Railway Deployment Guide

How to deploy a single static HTML file to [Railway](https://railway.com) using a minimal Node.js wrapper, and push to GitHub over SSH with the **prototypinghk** account.

---

## Why not upload HTML directly?

Railway runs **long-lived processes**, not raw static files. Your app must:

1. Start a web server process
2. Listen on **`0.0.0.0`**
3. Use the **`PORT`** environment variable Railway injects at runtime

Alone `index.html` has no process to run, so Railway cannot serve it on its own.

---

## Project scaffold

Minimum file layout:

```
your-project/
├── index.html       # your static site (everything in one file is fine)
├── server.js        # tiny Express server
├── package.json     # tells Railway how to start
├── .gitignore       # ignore node_modules, etc.
└── DEPLOY.md        # this file
```

### `package.json`

```json
{
  "name": "your-site-name",
  "version": "1.0.0",
  "private": true,
  "description": "Static site served via Express for Railway",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=18"
  },
  "dependencies": {
    "express": "^4.21.2"
  }
}
```

### `server.js`

```js
const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Listening on port ${port}`);
});
```

### `.gitignore` (essentials)

```
node_modules
.env
.env.*
*.log
```

> **Note:** If you use a lockfile for reproducible Railway builds, remove `package-lock.json` from `.gitignore` and commit it after `npm install`.

---

## Local development

```powershell
cd path\to\your-project
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

To use a custom port locally:

```powershell
$env:PORT=3456; npm start
```

---

## GitHub SSH — `prototypinghk` account

This machine uses a **dedicated SSH key** for the `prototypinghk` GitHub org/user. Do **not** use the default `git@github.com:...` URL — that picks the wrong key and causes:

```
Permission denied (publickey).
fatal: Could not read from remote repository.
```

### 1. SSH config (`~/.ssh/config`)

Add this block (Windows path shown; adjust username if needed):

```
# GitHub account: prototypinghk
Host github.com-prototypinghk
    HostName github.com
    User git
    IdentityFile "C:\Users\SMPL Simeon\.ssh\github_prototypinghk"
    IdentitiesOnly yes
```

| Setting | Purpose |
|---------|---------|
| `Host github.com-prototypinghk` | Custom alias — use this in Git remote URLs |
| `IdentityFile` | Private key for the prototypinghk account only |
| `IdentitiesOnly yes` | Prevents SSH from trying other keys first |

### 2. Generate the key (first time only)

Skip if `github_prototypinghk` already exists.

```powershell
ssh-keygen -t ed25519 -C "prototypinghk@github" -f "$env:USERPROFILE\.ssh\github_prototypinghk"
```

Copy the **public** key:

```powershell
Get-Content "$env:USERPROFILE\.ssh\github_prototypinghk.pub"
```

Add it in GitHub → **Settings → SSH and GPG keys → New SSH key** while logged in as **prototypinghk** (or an org admin with deploy access).

### 3. Test the connection

```powershell
ssh -T git@github.com-prototypinghk
```

Expected success message:

```
Hi prototypinghk! You've successfully authenticated...
```

If the key has a passphrase, you may be prompted once (or add it to `ssh-agent` — see troubleshooting).

### 4. Set the Git remote URL

**Correct** (uses SSH alias):

```powershell
git remote add origin git@github.com-prototypinghk:prototypinghk/mobile-architecture-fe.git
```

**Wrong** (will fail with `Permission denied`):

```powershell
git remote add origin git@github.com:prototypinghk/mobile-architecture-fe.git
```

To fix an existing wrong remote:

```powershell
git remote set-url origin git@github.com-prototypinghk:prototypinghk/mobile-architecture-fe.git
git remote -v
```

### 5. Push

```powershell
git add .
git commit -m "Initial commit: static site with Railway server"
git push -u origin main
```

---

## Deploy to Railway

### Option A — GitHub (recommended)

1. Push the repo to `prototypinghk/mobile-architecture-fe` (see above).
2. Go to [railway.com/new](https://railway.com/new) → **Deploy from GitHub repo**.
3. Select the repo. Railway detects Node.js via Nixpacks:
   - **Build:** `npm install`
   - **Start:** `npm start` → `node server.js`
4. **Settings → Networking → Generate Domain** for a public URL.

No extra config is required unless you change the start command.

### Option B — Railway CLI

```powershell
npm install -g @railway/cli
railway login
cd path\to\your-project
railway init
railway up
railway domain
```

---

## Reusing this pattern for another single-HTML project

1. Copy `server.js` and `package.json` into the new folder.
2. Drop in your `index.html`.
3. Update `name` / `description` in `package.json`.
4. Create a GitHub repo under **prototypinghk**.
5. Set remote with the **`github.com-prototypinghk`** host alias:

   ```powershell
   git remote add origin git@github.com-prototypinghk:prototypinghk/REPO-NAME.git
   ```

6. Connect the repo in Railway.

---

## Troubleshooting

### `Permission denied (publickey)` on push

| Check | Action |
|-------|--------|
| Remote URL | Must use `git@github.com-prototypinghk:...`, not `git@github.com:...` |
| SSH config | Confirm `Host github.com-prototypinghk` block exists in `~/.ssh/config` |
| Key file | `Test-Path "$env:USERPROFILE\.ssh\github_prototypinghk"` should be `True` |
| GitHub | Public key added to the **prototypinghk** account |
| Test | `ssh -T git@github.com-prototypinghk` |

### SSH hangs or asks for passphrase every time

Start the agent and add the key (PowerShell):

```powershell
Get-Service ssh-agent | Set-Service -StartupType Manual
Start-Service ssh-agent
ssh-add "$env:USERPROFILE\.ssh\github_prototypinghk"
```

### Railway: "Application failed to respond"

- Server must listen on `process.env.PORT`, not a hardcoded port only.
- Server must bind to `0.0.0.0`, not `127.0.0.1`.
- Confirm `package.json` has `"start": "node server.js"`.

### Railway build fails

- Ensure `package.json` is committed.
- Run `npm install` locally to verify dependencies resolve.
- Check deploy logs in the Railway dashboard.

---

## This repo

| Item | Value |
|------|-------|
| GitHub remote | `git@github.com-prototypinghk:prototypinghk/mobile-architecture-fe.git` |
| SSH host alias | `github.com-prototypinghk` |
| SSH key | `~/.ssh/github_prototypinghk` |
| Local start | `npm install && npm start` → [http://localhost:3000](http://localhost:3000) |
