# Quick Start Guide

## ⚠️ IMPORTANT: Install Node.js First!

You **MUST** install Node.js before you can run this project.

### Step 1: Install Node.js

**Option A: Automatic (Recommended)**
1. Run this PowerShell script:
   ```powershell
   .\install-nodejs.ps1
   ```
   This will open the Node.js download page in your browser.

**Option B: Manual**
1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. **RESTART YOUR COMPUTER** after installation

### Step 2: Verify Node.js Installation

Open a **NEW** terminal and run:
```bash
node --version
npm --version
```

You should see version numbers. If not, restart your computer and try again.

### Step 3: Install Project Dependencies

In your project folder, run:
```bash
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- React Scripts 5.0.1

### Step 4: Run the Game

```bash
npm start
```

The game will automatically open in your browser at `http://localhost:3000`

---

## VS Code Extensions (Optional but Recommended)

To install helpful VS Code extensions for React development:

**Option A: Run the script**
```powershell
.\install-extensions.ps1
```

**Option B: Manual installation**
1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Search and install:
   - ES7+ React/Redux/React-Native snippets
   - ESLint
   - Prettier - Code formatter
   - Auto Rename Tag
   - GitLens

---

## Troubleshooting

### "node is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js and **restart your computer**
- Open a **new terminal** after restarting

### "npm is not recognized"
- Same as above - install Node.js

### Port 3000 already in use
- The terminal will ask if you want to use a different port
- Type `Y` and press Enter

### Extensions won't install
- Make sure VS Code is installed
- Try installing manually from the Extensions panel

