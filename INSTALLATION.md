# Installation Guide

## Prerequisites

You need to have Node.js and npm installed on your computer.

### Check if you have Node.js installed:
```bash
node --version
npm --version
```

### If not installed, download from:
- Visit: https://nodejs.org/
- Download and install the LTS (Long Term Support) version
- This will install both Node.js and npm

## Installation Steps

1. **Open terminal/command prompt in the project folder**

2. **Install all dependencies:**
   ```bash
   npm install
   ```
   This will install:
   - React 18.2.0
   - React DOM 18.2.0
   - React Scripts 5.0.1

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **The game will open automatically in your browser at:**
   ```
   http://localhost:3000
   ```

## Troubleshooting

### If npm is not recognized:
- Make sure Node.js is installed
- Restart your terminal/command prompt after installing Node.js
- On Windows, you may need to restart your computer

### If port 3000 is already in use:
- The terminal will ask if you want to use a different port
- Type 'Y' and press Enter

### If you get permission errors:
- On Windows: Run terminal as Administrator
- On Mac/Linux: Use `sudo npm install` (not recommended, better to fix permissions)

## Building for Production

To create a production build:
```bash
npm run build
```

This creates an optimized build in the `build` folder.

