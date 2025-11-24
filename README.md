# Flappy Bird React Game

A Flappy Bird-style game built with React using functional components and hooks.

## Features

1. **Dual Obstacles**: Top and bottom pipes moving together with a gap in between
2. **Horizontal Movement**: Use ArrowLeft and ArrowRight keys to move the player horizontally (with boundary checks)
3. **Scoring System**: Score increases when the player successfully passes an obstacle pair
4. **Jump Mechanics**: Press Spacebar to jump and avoid obstacles

## Installation

**Note:** Make sure you have Node.js and npm installed. See [INSTALLATION.md](INSTALLATION.md) for detailed setup instructions.

1. Install dependencies:
```bash
npm install
```

## Running the Game

Start the development server:
```bash
npm start
```

The game will open in your browser at `http://localhost:3000`

## Controls

- **SPACE**: Jump / Start Game
- **← Arrow Left**: Move player left
- **→ Arrow Right**: Move player right

## Game Rules

- Avoid hitting the top and bottom obstacles
- Pass through the gaps between obstacles to score points
- Each obstacle pair passed increases your score by 1
- The game ends if you hit an obstacle or the boundaries

## Project Structure

```
flappy-bird-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Game.js
│   │   └── Game.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Technologies Used

- React 18.2.0
- React Hooks (useState, useEffect, useRef, useCallback)
- CSS3 for styling

## Assignment Requirements

✅ Dual Obstacles (Top and Bottom Pipes) - Implemented with gap between them
✅ Horizontal Movement - ArrowLeft and ArrowRight keys with boundary prevention
✅ Scoring System - Score increases when passing obstacle pairs

