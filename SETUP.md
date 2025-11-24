# Quick Setup Guide

## Step 1: Install Node.js
1. Go to: **https://nodejs.org/**
2. Download the **LTS version** (recommended)
3. Run the installer
4. **Restart your computer** after installation

## Step 2: Verify Installation
Open a new terminal/command prompt and type:
```bash
node --version
npm --version
```
You should see version numbers (like v18.x.x and 9.x.x)

## Step 3: Install Project Dependencies
In your project folder, run:
```bash
npm install
```
Wait for it to finish (this may take a few minutes the first time)

## Step 4: Run the Game
```bash
npm start
```
The game will automatically open in your browser at `http://localhost:3000`

## Important Notes:
- ❌ **DON'T** run `Game.js` directly with Node
- ✅ **DO** use `npm start` to run the React app
- The game runs in your web browser, not in the terminal

## If You Still Get Errors:
1. Make sure you restarted your computer after installing Node.js
2. Open a NEW terminal window (close and reopen)
3. Navigate to your project folder: `cd "C:\Users\simra\OneDrive\Documents\internet tools"`
4. Try `npm install` again
5. Then `npm start`

