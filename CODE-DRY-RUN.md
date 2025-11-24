# Code Dry Run - Flappy Bird React Game

## 📋 Code Structure Verification

✅ **All files are correctly structured:**
- `src/index.js` - Entry point, renders App component
- `src/App.js` - Main app component, renders Game
- `src/components/Game.js` - Main game logic (318 lines)
- `src/components/Game.css` - Game styling
- `package.json` - Dependencies configured correctly

## 🎮 How the Code Works

### 1. **Initialization (When page loads)**
```
index.js → App.js → Game.js
```
- React renders the Game component
- Game starts in "not started" state
- Shows start screen with instructions

### 2. **Game States**
- `gameStarted: false` - Start screen visible
- `gameStarted: true, gameOver: false` - Game running
- `gameOver: true` - Game over screen visible

### 3. **Game Loop (Runs 60 times per second)**
Every frame, the game:
1. **Applies gravity** to player (velocity increases by 0.5)
2. **Updates player position** (moves down due to gravity)
3. **Moves obstacles** left by 3 pixels
4. **Creates new obstacles** when needed
5. **Checks collisions** between player and obstacles
6. **Updates score** when player passes obstacles
7. **Checks boundaries** (top/bottom of screen)

### 4. **Player Controls**
- **SPACE**: 
  - If game not started → Starts game
  - If game running → Makes player jump (velocity = -10)
- **Arrow Left**: Moves player left (max 5px, stops at x=0)
- **Arrow Right**: Moves player right (max 5px, stops at x=760)

### 5. **Obstacles System**
- Creates pairs of obstacles (top + bottom pipes)
- Gap between pipes: 200 pixels
- Obstacles move left at 3 pixels per frame
- New obstacles spawn every 400 pixels
- Obstacles removed when off-screen

### 6. **Scoring System**
- Score increases when player's X position passes obstacle's right edge
- Each obstacle pair = 1 point
- Score tracked using refs to prevent duplicate counting

### 7. **Collision Detection**
- Checks if player rectangle overlaps with:
  - Top obstacle rectangle
  - Bottom obstacle rectangle
- If collision detected → Game Over

## 🖥️ Expected Output When Running

### **Visual Output:**

```
┌─────────────────────────────────────────┐
│  Flappy Bird React    Score: 0          │
├─────────────────────────────────────────┤
│                                         │
│  [START SCREEN - Before game starts]    │
│  ┌─────────────────────┐                │
│  │   Flappy Bird       │                │
│  │ Press SPACE to start│                │
│  │ Use ← → to move     │                │
│  │  [Start Game]       │                │
│  └─────────────────────┘                │
│                                         │
│  [GAME AREA - 800x600px]                │
│  - Sky gradient background              │
│  - Yellow bird (player)                 │
│  - Green pipes (obstacles)              │
│                                         │
└─────────────────────────────────────────┘
│  Controls: SPACE - Jump, ← → - Move    │
└─────────────────────────────────────────┘
```

### **During Gameplay:**
- Player (yellow circle with 🐦) falls due to gravity
- Press SPACE → Player jumps up
- Press ← → → Player moves horizontally
- Green pipes move from right to left
- Score increases when passing obstacles
- Game ends if player hits pipe or screen edge

### **Game Over Screen:**
```
┌─────────────────────┐
│   Game Over!        │
│  Final Score: 5     │
│  [Play Again]       │
└─────────────────────┘
```

## 🔄 Code Flow Example

### **Scenario: Player starts game and plays**

1. **User presses SPACE**
   - `handleKeyDown` detects Space key
   - `setGameStarted(true)` called
   - Start screen disappears
   - Game loop starts

2. **Game loop runs (60 FPS)**
   ```
   Frame 1:
   - Player at y=300, velocity=0
   - Apply gravity: velocity = 0 + 0.5 = 0.5
   - New position: y = 300 + 0.5 = 300.5
   - Obstacles move left by 3px
   
   Frame 2:
   - Player at y=300.5, velocity=0.5
   - Apply gravity: velocity = 0.5 + 0.5 = 1.0
   - New position: y = 300.5 + 1.0 = 301.5
   - Obstacles move left by 3px more
   ```

3. **User presses SPACE (jump)**
   - `jump()` called
   - `setPlayerVelocity(-10)`
   - Player moves up

4. **User presses Arrow Right**
   - `moveHorizontal('right')` called
   - Player X position increases by 5
   - Clamped to max 760 (800 - 40)

5. **Player passes obstacle**
   - Obstacle X + width < Player X
   - Score increases by 1
   - Score displayed updates

6. **Player hits obstacle**
   - `checkCollision()` returns true
   - `setGameOver(true)` called
   - Game loop stops
   - Game over screen appears

## ✅ Assignment Requirements Check

### **1. Dual Obstacles (Top and Bottom Pipes)** ✅
- **Lines 263-283**: Obstacles rendered as pairs
- **Lines 192-204**: Top and bottom obstacles created
- **Line 12**: OBSTACLE_GAP = 200 (gap between pipes)
- **Lines 51-61**: `createObstacle()` creates both top and bottom

### **2. Horizontal Movement** ✅
- **Lines 80-92**: `moveHorizontal()` function
- **Lines 103-109**: Arrow key event handlers
- **Lines 85, 87**: Boundary checks (Math.max/Math.min)
- Prevents moving outside game box (0 to 760)

### **3. Scoring System** ✅
- **Line 22**: Score state variable
- **Line 249**: Score displayed in header
- **Lines 169-179**: Score increases when passing obstacles
- **Line 176**: `setScore()` updates display

## 🧪 Test Scenarios

### **Test 1: Start Game**
- **Action**: Press SPACE
- **Expected**: Start screen disappears, game begins, player falls

### **Test 2: Jump**
- **Action**: Press SPACE during game
- **Expected**: Player moves up, then falls due to gravity

### **Test 3: Move Left**
- **Action**: Press Arrow Left
- **Expected**: Player moves left, stops at x=0

### **Test 4: Move Right**
- **Action**: Press Arrow Right
- **Expected**: Player moves right, stops at x=760

### **Test 5: Pass Obstacle**
- **Action**: Move player past an obstacle pair
- **Expected**: Score increases by 1

### **Test 6: Collision**
- **Action**: Player hits a pipe
- **Expected**: Game over screen appears

### **Test 7: Boundary Hit**
- **Action**: Player hits top or bottom of screen
- **Expected**: Game over screen appears

## 🚀 To Run the Code

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the game:**
   ```bash
   npm start
   ```

3. **Expected terminal output:**
   ```
   Compiled successfully!
   
   You can now view flappy-bird-react in the browser.
   
     Local:            http://localhost:3000
     On Your Network:  http://192.168.x.x:3000
   ```

4. **Browser opens automatically** showing the game

## 📊 Performance

- **Frame Rate**: 60 FPS (using requestAnimationFrame)
- **Game Loop**: Runs continuously while game is active
- **Memory**: Uses refs to prevent unnecessary re-renders
- **Optimization**: Collision detection only on active obstacles

## 🎯 Code Quality

✅ Uses React Hooks properly (useState, useEffect, useRef, useCallback)
✅ No memory leaks (cleanup functions in useEffect)
✅ Proper event listener cleanup
✅ Efficient game loop with requestAnimationFrame
✅ Clean component structure
✅ All assignment requirements met

---

**Status**: Code is ready to run! Just need to complete `npm install` first.

