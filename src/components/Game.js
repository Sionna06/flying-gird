import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Game.css';

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const PLAYER_SIZE = 40;
const PLAYER_START_X = 100;
const PLAYER_START_Y = 300;
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const OBSTACLE_WIDTH = 60;
const OBSTACLE_GAP = 200;
const OBSTACLE_SPEED = 3;
const HORIZONTAL_SPEED = 5;
const MIN_OBSTACLE_HEIGHT = 80;
const MAX_OBSTACLE_HEIGHT = GAME_HEIGHT - OBSTACLE_GAP - MIN_OBSTACLE_HEIGHT;

const Game = () => {
  const [playerPosition, setPlayerPosition] = useState({ x: PLAYER_START_X, y: PLAYER_START_Y });
  const [playerVelocity, setPlayerVelocity] = useState(0);
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const gameLoopRef = useRef(null);
  const obstaclesRef = useRef([]);
  const scoreRef = useRef(0);
  const passedObstaclesRef = useRef(new Set());
  const playerPositionRef = useRef({ x: PLAYER_START_X, y: PLAYER_START_Y });
  const playerVelocityRef = useRef(0);
  const gameOverRef = useRef(false);
  const gameStartedRef = useRef(false);

  useEffect(() => {
    playerPositionRef.current = playerPosition;
  }, [playerPosition]);

  useEffect(() => {
    playerVelocityRef.current = playerVelocity;
  }, [playerVelocity]);

  useEffect(() => {
    gameOverRef.current = gameOver;
  }, [gameOver]);

  useEffect(() => {
    gameStartedRef.current = gameStarted;
  }, [gameStarted]);

  const createObstacle = (xPosition) => {
    const topHeight = Math.random() * (MAX_OBSTACLE_HEIGHT - MIN_OBSTACLE_HEIGHT) + MIN_OBSTACLE_HEIGHT;
    const bottomHeight = GAME_HEIGHT - topHeight - OBSTACLE_GAP;
    return {
      id: Date.now() + Math.random(),
      x: xPosition,
      topHeight,
      bottomHeight,
      passed: false
    };
  };

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const initialObstacles = [];
      for (let i = 0; i < 3; i++) {
        initialObstacles.push(createObstacle(GAME_WIDTH + i * 400));
      }
      obstaclesRef.current = initialObstacles;
      setObstacles(initialObstacles);
    }
  }, [gameStarted, gameOver]);

  const jump = useCallback(() => {
    if (!gameOver && gameStarted) {
      setPlayerVelocity(JUMP_STRENGTH);
    }
  }, [gameOver, gameStarted]);

  const moveHorizontal = useCallback((direction) => {
    if (!gameOver && gameStarted) {
      setPlayerPosition(prev => {
        let newX = prev.x;
        if (direction === 'left') {
          newX = Math.max(0, prev.x - HORIZONTAL_SPEED);
        } else if (direction === 'right') {
          newX = Math.min(GAME_WIDTH - PLAYER_SIZE, prev.x + HORIZONTAL_SPEED);
        }
        return { ...prev, x: newX };
      });
    }
  }, [gameOver, gameStarted]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!gameStartedRef.current) {
          setGameStarted(true);
        } else if (!gameOverRef.current) {
          jump();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveHorizontal('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveHorizontal('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [jump, moveHorizontal]);

  const checkCollision = (rect1, rect2) => {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  };

  useEffect(() => {
    if (!gameStarted || gameOver) {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    const gameLoop = () => {
      if (!gameStartedRef.current || gameOverRef.current) {
        return;
      }

      const currentVelocity = playerVelocityRef.current + GRAVITY;
      playerVelocityRef.current = currentVelocity;
      const currentPos = playerPositionRef.current;
      const newY = Math.max(0, Math.min(GAME_HEIGHT - PLAYER_SIZE, currentPos.y + currentVelocity));
      
      if (newY <= 0 || newY >= GAME_HEIGHT - PLAYER_SIZE) {
        setGameOver(true);
        return;
      }

      setPlayerPosition(prev => ({ ...prev, y: newY }));
      setPlayerVelocity(currentVelocity);

      setObstacles(prev => {
        let updated = prev.map(obstacle => ({
          ...obstacle,
          x: obstacle.x - OBSTACLE_SPEED
        }));

        updated = updated.filter(obstacle => obstacle.x + OBSTACLE_WIDTH > 0);

        const lastObstacle = updated[updated.length - 1];
        if (!lastObstacle || lastObstacle.x < GAME_WIDTH - 400) {
          updated.push(createObstacle(GAME_WIDTH));
        }

        obstaclesRef.current = updated;

        const currentPlayerX = playerPositionRef.current.x;
        updated.forEach(obstacle => {
          if (!obstacle.passed && obstacle.x + OBSTACLE_WIDTH < currentPlayerX) {
            obstacle.passed = true;
            if (!passedObstaclesRef.current.has(obstacle.id)) {
              passedObstaclesRef.current.add(obstacle.id);
              scoreRef.current += 1;
              setScore(scoreRef.current);
            }
          }
        });

        return updated;
      });

      const playerRect = {
        x: playerPositionRef.current.x,
        y: playerPositionRef.current.y,
        width: PLAYER_SIZE,
        height: PLAYER_SIZE
      };

      obstaclesRef.current.forEach(obstacle => {
        const topObstacle = {
          x: obstacle.x,
          y: 0,
          width: OBSTACLE_WIDTH,
          height: obstacle.topHeight
        };

        const bottomObstacle = {
          x: obstacle.x,
          y: GAME_HEIGHT - obstacle.bottomHeight,
          width: OBSTACLE_WIDTH,
          height: obstacle.bottomHeight
        };

        if (checkCollision(playerRect, topObstacle)) {
          setGameOver(true);
          return;
        }

        if (checkCollision(playerRect, bottomObstacle)) {
          setGameOver(true);
          return;
        }
      });

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameStarted, gameOver]);

  const resetGame = () => {
    setPlayerPosition({ x: PLAYER_START_X, y: PLAYER_START_Y });
    setPlayerVelocity(0);
    setObstacles([]);
    setScore(0);
    setGameOver(false);
    setGameStarted(false);
    obstaclesRef.current = [];
    scoreRef.current = 0;
    passedObstaclesRef.current = new Set();
    playerPositionRef.current = { x: PLAYER_START_X, y: PLAYER_START_Y };
    playerVelocityRef.current = 0;
    gameOverRef.current = false;
    gameStartedRef.current = false;
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Flappy Bird React</h1>
        <div className="score">Score: {score}</div>
      </div>
      
      <div className="game-box" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        <div
          className="player"
          style={{
            left: playerPosition.x,
            top: playerPosition.y,
            width: PLAYER_SIZE,
            height: PLAYER_SIZE
          }}
        />

        {obstacles.map(obstacle => (
          <React.Fragment key={obstacle.id}>
            <div
              className="obstacle obstacle-top"
              style={{
                left: obstacle.x,
                top: 0,
                width: OBSTACLE_WIDTH,
                height: obstacle.topHeight
              }}
            />
            <div
              className="obstacle obstacle-bottom"
              style={{
                left: obstacle.x,
                top: GAME_HEIGHT - obstacle.bottomHeight,
                width: OBSTACLE_WIDTH,
                height: obstacle.bottomHeight
              }}
            />
          </React.Fragment>
        ))}

        {gameOver && (
          <div className="game-over-overlay">
            <div className="game-over-content">
              <h2>Game Over!</h2>
              <p>Final Score: {score}</p>
              <button onClick={resetGame}>Play Again</button>
            </div>
          </div>
        )}

        {!gameStarted && !gameOver && (
          <div className="start-overlay">
            <div className="start-content">
              <h2>Flappy Bird</h2>
              <p>Press SPACE to start and jump</p>
              <p>Use ← → arrows to move horizontally</p>
              <button onClick={() => setGameStarted(true)}>Start Game</button>
            </div>
          </div>
        )}
      </div>

      <div className="game-instructions">
        <p><strong>Controls:</strong></p>
        <p>SPACE - Jump / Start</p>
        <p>← → Arrow Keys - Move Left/Right</p>
      </div>
    </div>
  );
};

export default Game;
