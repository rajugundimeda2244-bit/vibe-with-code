import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';

// Game Constants
const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [hasStarted, setHasStarted] = useState(false);

  // Prevent rapid direction changes
  const [lastDirection, setLastDirection] = useState<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setLastDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameOver) return;

      // Prevent default scrolling for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Escape') {
        if (hasStarted) setIsPaused(prev => !prev);
        else setHasStarted(true);
        return;
      }

      if (isPaused || !hasStarted) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastDirection.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastDirection.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastDirection.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastDirection.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    },
    [lastDirection, gameOver, isPaused, hasStarted]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = () => {
    if (gameOver || isPaused || !hasStarted) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        // Increase speed slightly
        setSpeed(s => Math.max(50, s - 2));
      } else {
        newSnake.pop(); // Remove tail if no food eaten
      }

      setLastDirection(direction);
      return newSnake;
    });
  };

  useInterval(gameLoop, gameOver || isPaused || !hasStarted ? null : speed);

  return (
    <div className="flex flex-col items-center">
      {/* Score Board */}
      <div className="mb-6 flex items-center justify-between w-full max-w-[400px] px-4 py-3 bg-gray-900/80 backdrop-blur-sm border border-cyan-500/50 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.2)]">
        <div className="flex flex-col">
          <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Score</span>
          <span className="text-5xl font-digital text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] text-glitch-anim" data-text={score.toString().padStart(4, '0')}>
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Status</span>
          <span className={`text-sm font-bold tracking-wider ${
            gameOver ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 
            isPaused ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]' : 
            'text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]'
          }`}>
            {gameOver ? 'GAME OVER' : isPaused ? 'PAUSED' : hasStarted ? 'PLAYING' : 'READY'}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative bg-gray-950 border-2 border-cyan-500/30 rounded-lg p-1 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
        {/* Grid Background */}
        <div 
          className="grid gap-px bg-gray-800/50 border border-gray-800"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full rounded-sm transition-all duration-75 ${
                  isSnakeHead 
                    ? 'bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,1)] z-10 scale-110' 
                    : isSnakeBody 
                      ? 'bg-cyan-500/80 shadow-[0_0_5px_rgba(6,182,212,0.8)]' 
                      : isFood 
                        ? 'bg-fuchsia-500 shadow-[0_0_12px_rgba(217,70,239,1)] animate-pulse rounded-full scale-75' 
                        : 'bg-gray-900/40'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-gray-950/60 backdrop-blur-sm flex items-center justify-center rounded-lg z-20">
            <div className="text-center p-6 bg-gray-900/90 border border-cyan-500/50 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              {gameOver ? (
                <>
                  <h2 className="text-3xl font-bold text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] mb-2">SYSTEM FAILURE</h2>
                  <p className="text-gray-300 mb-6 font-mono">Final Score: <span className="text-cyan-400 font-bold">{score}</span></p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded tracking-widest transition-all shadow-[0_0_15px_rgba(8,145,178,0.6)] hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]"
                  >
                    REBOOT
                  </button>
                </>
              ) : !hasStarted ? (
                <>
                  <h2 className="text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] mb-4">NEON SNAKE</h2>
                  <p className="text-gray-400 text-sm mb-6 max-w-[200px] mx-auto">Use Arrow Keys or WASD to move. Space to pause.</p>
                  <button 
                    onClick={() => setHasStarted(true)}
                    className="px-6 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold rounded tracking-widest transition-all shadow-[0_0_15px_rgba(192,38,211,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]"
                  >
                    INITIALIZE
                  </button>
                </>
              ) : isPaused ? (
                <>
                  <h2 className="text-2xl font-bold text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] mb-6 tracking-widest">PAUSED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded tracking-widest transition-all shadow-[0_0_15px_rgba(8,145,178,0.6)] hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]"
                  >
                    RESUME
                  </button>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
      
      {/* Mobile Controls Hint */}
      <div className="mt-6 text-gray-500 text-xs font-mono text-center max-w-xs">
        <p>Desktop: Arrow Keys / WASD to move</p>
        <p>Spacebar to pause/resume</p>
      </div>
    </div>
  );
}
