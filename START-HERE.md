# 🚀 START HERE - How to Run Your Game

## ❌ STOP! Don't Run Game.js Directly!

**You cannot run `Game.js` directly with Node.js!** It's a React component, not a standalone script.

## ✅ Correct Way to Run the Game:

### Step 1: Check if Node.js is Installed

**Option A: Run the checker**
```bash
check-setup.bat
```

**Option B: Check manually**
Open terminal and type:
```bash
node --version
```

### Step 2: If Node.js is NOT Installed

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Click "Download Node.js (LTS)" - the green button
   - Save and run the installer

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through all prompts
   - **IMPORTANT:** Check "Automatically install necessary tools" if asked
   - Finish the installation

3. **RESTART YOUR COMPUTER** (very important!)

4. **Open a NEW terminal** and check again:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers.

### Step 3: Install Project Dependencies

Once Node.js is installed, in your project folder run:
```bash
npm install
```

This will download React and all required packages (takes 2-5 minutes).

### Step 4: Start the Game

```bash
npm start
```

This will:
- Start the React development server
- Automatically open your browser
- Show the game at `http://localhost:3000`

---

## 🎮 How to Play

- **SPACE** - Jump / Start game
- **← → Arrow Keys** - Move left/right
- Avoid the green pipes!
- Score points by passing through gaps

---

## 📝 Quick Checklist

- [ ] Node.js installed? (Run `check-setup.bat`)
- [ ] Computer restarted after installing Node.js?
- [ ] Ran `npm install`?
- [ ] Ran `npm start`?
- [ ] Game opened in browser?

---

## ❓ Common Issues

### "node is not recognized"
→ Node.js is not installed or not in PATH
→ Install Node.js and **restart your computer**

### "npm is not recognized"  
→ Same as above - install Node.js

### "Cannot find module"
→ Run `npm install` first

### Game.js won't run directly
→ **This is normal!** React apps must run with `npm start`, not by running individual files

---

## 🎯 Remember:

- ❌ **DON'T** run `node Game.js` 
- ✅ **DO** run `npm start` from the project folder

