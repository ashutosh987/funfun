'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Player = 'player1' | 'player2';
type GameState = 'selecting' | 'revealing' | 'success' | 'failed';

export default function GridGamePage() {
  const router = useRouter();
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState<Player>('player1');
  const [level, setLevel] = useState(0);
  const [player1Choice, setPlayer1Choice] = useState<number | null>(null);
  const [player2Choice, setPlayer2Choice] = useState<number | null>(null);
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [showMessage, setShowMessage] = useState('');
  const [romanticTask, setRomanticTask] = useState('');

  const romanticTasks = [
    { task: 'Give each other a 30-second hug 🤗', emoji: '🤗' },
    { task: 'Share your favorite memory together 💭', emoji: '💭' },
    { task: 'Take a cute selfie right now! 📸', emoji: '📸' },
    { task: 'Dance together for one song 💃🕺', emoji: '💃' },
    { task: 'Tell each other 3 things you love about them 💕', emoji: '💕' },
    { task: 'Give each other a sweet kiss 💋', emoji: '💋' },
    { task: 'Write love notes to each other ✍️', emoji: '✍️' },
    { task: 'Plan your next date together 📅', emoji: '📅' },
    { task: 'Share your dreams for the future together 🌟', emoji: '🌟' },
    { task: 'Make a promise to each other 🤝', emoji: '🤝' },
    { task: 'Cook or order your favorite meal together 🍕', emoji: '🍕' },
    { task: 'Watch the sunset/sunrise together 🌅', emoji: '🌅' },
    { task: 'Give each other a 5-minute massage 💆', emoji: '💆' },
    { task: 'Compliment each other for 2 minutes straight 💖', emoji: '💖' },
    { task: 'Recreate your first date (or plan it!) 💑', emoji: '💑' },
  ];

  const playMatchSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const notes = [
        { freq: 523.25, time: 0 },
        { freq: 659.25, time: 0.1 },
        { freq: 783.99, time: 0.2 },
      ];
      
      notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.15);
        
        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + 0.15);
      });
      
      setTimeout(() => audioContext.close(), 500);
    } catch (e) {
      console.log('Audio not available');
    }
  };

  const playMismatchSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const notes = [
        { freq: 400, time: 0 },
        { freq: 300, time: 0.15 },
      ];
      
      notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'triangle';
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime + note.time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.2);
        
        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + 0.2);
      });
      
      setTimeout(() => audioContext.close(), 400);
    } catch (e) {
      console.log('Audio not available');
    }
  };

  const playWinSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const notes = [
        { freq: 523.25, time: 0 },
        { freq: 659.25, time: 0.15 },
        { freq: 783.99, time: 0.3 },
        { freq: 1046.50, time: 0.45 },
      ];
      
      notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.15);
        
        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + 0.15);
      });
      
      setTimeout(() => audioContext.close(), 700);
    } catch (e) {
      console.log('Audio not available');
    }
  };

  const getQuadrantFromCell = (cellIndex: number, gridSize: number) => {
    const row = Math.floor(cellIndex / gridSize);
    const col = cellIndex % gridSize;
    const halfSize = gridSize / 2;
    
    if (row < halfSize && col < halfSize) return 0;
    if (row < halfSize && col >= halfSize) return 1;
    if (row >= halfSize && col < halfSize) return 2;
    return 3;
  };

  const handleCellClick = (index: number) => {
    if (gameState !== 'selecting') return;

    const gridSize = level === 0 ? 16 : level === 1 ? 8 : 4;
    const quadrant = getQuadrantFromCell(index, gridSize);

    if (currentPlayer === 'player1') {
      setPlayer1Choice(quadrant);
      setCurrentPlayer('player2');
      setShowMessage(`${player2Name}'s turn! Pick the same area! 💕`);
    } else {
      setPlayer2Choice(quadrant);
      setGameState('revealing');
      
      setTimeout(() => {
        if (player1Choice === quadrant) {
          playMatchSound();
          
          if (level === 2) {
            setGameState('success');
            playWinSound();
            // Pick a random romantic task
            const randomTask = romanticTasks[Math.floor(Math.random() * romanticTasks.length)];
            setRomanticTask(randomTask.task);
          } else {
            setShowMessage('Perfect match! Zooming in... 💖');
            setTimeout(() => {
              setLevel(level + 1);
              setPlayer1Choice(null);
              setPlayer2Choice(null);
              setCurrentPlayer('player1');
              setGameState('selecting');
              setShowMessage(`${player1Name}'s turn! Pick a cell! 🎯`);
            }, 2000);
          }
        } else {
          playMismatchSound();
          setGameState('failed');
        }
      }, 1000);
    }
  };

  const resetGame = () => {
    setLevel(0);
    setPlayer1Choice(null);
    setPlayer2Choice(null);
    setCurrentPlayer('player1');
    setGameState('selecting');
    setShowMessage(`${player1Name}'s turn! Pick a cell! 🎯`);
    setRomanticTask('');
  };

  const startGame = () => {
    if (!player1Name.trim() || !player2Name.trim()) {
      alert('Please enter both names! 💕');
      return;
    }
    setGameStarted(true);
    setShowMessage(`${player1Name}'s turn! Pick a cell! 🎯`);
  };

  const getGridSize = () => {
    if (level === 0) return 16;
    if (level === 1) return 8;
    return 4;
  };

  const getCellColor = (index: number) => {
    const gridSize = getGridSize();
    const quadrant = getQuadrantFromCell(index, gridSize);
    
    if (gameState === 'revealing' || gameState === 'failed') {
      if (player1Choice === quadrant && player2Choice === quadrant) {
        return 'bg-green-400 border-green-600 animate-pulse';
      }
      if (player1Choice === quadrant) {
        return 'bg-pink-400 border-pink-600';
      }
      if (player2Choice === quadrant) {
        return 'bg-purple-400 border-purple-600';
      }
    }
    
    if (currentPlayer === 'player1' && player1Choice === quadrant) {
      return 'bg-pink-300 border-pink-500';
    }
    if (currentPlayer === 'player2' && player2Choice === quadrant) {
      return 'bg-purple-300 border-purple-500';
    }
    
    const colors = [
      'bg-gradient-to-br from-pink-100 to-pink-200 border-pink-300',
      'bg-gradient-to-br from-purple-100 to-purple-200 border-purple-300',
      'bg-gradient-to-br from-blue-100 to-blue-200 border-blue-300',
      'bg-gradient-to-br from-rose-100 to-rose-200 border-rose-300',
    ];
    
    return `${colors[quadrant]} hover:scale-105 hover:shadow-lg`;
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="max-w-xl w-full">
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <div className="text-8xl mb-6 animate-bounce">💑🎯</div>
            <h1 className="text-4xl font-bold text-pink-600 mb-4">
              Love Connection
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Find the same spot together! 💕
            </p>

            <div className="bg-pink-50 p-6 rounded-2xl mb-8 text-left border-2 border-pink-200">
              <h3 className="font-bold text-pink-600 mb-3 text-lg">🎮 How to Play:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>🎯 <strong>Level 1:</strong> 16×16 grid - Pick same quadrant (4 areas)</li>
                <li>💖 <strong>Level 2:</strong> 8×8 grid - Pick same sub-quadrant</li>
                <li>✨ <strong>Level 3:</strong> 4×4 grid - Pick same final spot!</li>
                <li>🏆 Match all 3 times = Perfect connection!</li>
                <li>💔 One mismatch = Game over!</li>
              </ul>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-left font-semibold text-gray-700 mb-2">
                  Player 1 Name 💕
                </label>
                <input
                  type="text"
                  value={player1Name}
                  onChange={(e) => setPlayer1Name(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-400"
                />
              </div>
              <div>
                <label className="block text-left font-semibold text-gray-700 mb-2">
                  Player 2 Name 💖
                </label>
                <input
                  type="text"
                  value={player2Name}
                  onChange={(e) => setPlayer2Name(e.target.value)}
                  placeholder="Partner's name"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-full font-bold text-xl hover:shadow-lg transition-all"
            >
              Start Game! 🚀
            </button>

            <button
              onClick={() => router.push('/')}
              className="w-full mt-4 bg-gray-200 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-300 transition-all"
            >
              Back Home 🏠
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'success') {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-3">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              {['💕', '💖', '💗', '💝', '⭐', '✨'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>

        <div className="max-w-xl w-full relative z-10">
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
            <div className="text-7xl mb-4 animate-bounce">🎉💕🎉</div>
            <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-3">
              Perfect Connection!
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-4">
              {player1Name} & {player2Name} are perfectly in sync! 💖
            </p>
            
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-2xl mb-6 border-3 border-pink-300">
              <p className="text-2xl font-bold text-pink-600 mb-3">
                You found the exact same spot! 
              </p>
              <p className="text-base text-gray-700 mb-3">
                From 256 cells to 1 - perfectly matched! 🎯
              </p>
              <div className="flex justify-center gap-3 text-5xl mb-4">
                <span className="animate-bounce">🐻</span>
                <span className="animate-pulse">💕</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🐰</span>
              </div>
            </div>

            {/* Romantic Task */}
            <div className="bg-gradient-to-r from-red-100 via-pink-100 to-purple-100 p-6 rounded-3xl mb-6 border-3 border-red-300 animate-bounce-in">
              <div className="text-5xl mb-3">💝</div>
              <h3 className="text-xl font-bold text-red-600 mb-3">
                Your Romantic Challenge:
              </h3>
              <div className="bg-white rounded-2xl p-4 border-2 border-red-300 shadow-lg">
                <p className="text-xl md:text-2xl font-bold text-pink-600 mb-3">
                  {romanticTask}
                </p>
                <p className="text-base text-gray-600">
                  Complete this together right now! 💖
                </p>
              </div>
              <div className="mt-4 flex justify-center gap-3 text-4xl animate-pulse">
                <span>💑</span>
                <span>💕</span>
                <span>✨</span>
              </div>
            </div>

            <button
              onClick={resetGame}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full font-bold text-lg hover:shadow-lg transition-all mb-3"
            >
              Play Again! 🔄
            </button>

            <button
              onClick={() => router.push('/')}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-300 transition-all"
            >
              Back Home 🏠
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(-100vh) rotate(360deg);
              opacity: 0;
            }
          }
          @keyframes bounce-in {
            0% {
              transform: scale(0.3);
              opacity: 0;
            }
            50% {
              transform: scale(1.05);
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .animate-float {
            animation: float 5s ease-in infinite;
          }
          .animate-bounce-in {
            animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }
        `}</style>
      </div>
    );
  }

  if (gameState === 'failed') {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-3">
        <div className="max-w-xl w-full">
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
            <div className="text-7xl mb-4">💔😢</div>
            <h1 className="text-3xl font-bold text-red-600 mb-3">
              Different Areas!
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              {player1Name} and {player2Name} picked different quadrants! 
            </p>
            
            <div className="bg-red-50 p-4 rounded-2xl mb-6 border-2 border-red-200">
              <p className="text-gray-700 mb-2 text-base">
                You need to pick cells in the SAME colored area!
              </p>
              <p className="text-gray-600 mt-3 text-sm">
                💡 Look at the quadrant colors and coordinate better!
              </p>
            </div>

            <button
              onClick={resetGame}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full font-bold text-lg hover:shadow-lg transition-all mb-3"
            >
              Try Again! 🔄
            </button>

            <button
              onClick={() => router.push('/')}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-300 transition-all"
            >
              Back Home 🏠
            </button>
          </div>
        </div>
      </div>
    );
  }

  const gridSize = getGridSize();
  const levelTitles = ['16×16 Grid - Pick Same Quadrant', '8×8 Grid - Pick Same Sub-Quadrant', '4×4 Grid - Pick Same Spot!'];
  const levelEmojis = ['🎯', '💕', '💖'];

  return (
    <div className="min-h-screen gradient-bg p-3 py-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-4">
          <div className="flex justify-center items-center gap-3 mb-3 flex-wrap">
            <div className={`px-6 py-3 rounded-full font-bold text-base shadow-xl transition-all duration-300 ${
              currentPlayer === 'player1' 
                ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white scale-125 animate-bounce shadow-pink-400/50 border-4 border-pink-300' 
                : 'bg-gradient-to-r from-pink-100 to-pink-200 text-pink-700 scale-100 border-2 border-pink-300'
            }`}>
              <span className="text-xl mr-2">💕</span>
              <span className="font-extrabold">{player1Name}</span>
            </div>
            <div className="text-4xl animate-pulse">💖</div>
            <div className={`px-6 py-3 rounded-full font-bold text-base shadow-xl transition-all duration-300 ${
              currentPlayer === 'player2' 
                ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white scale-125 animate-bounce shadow-purple-400/50 border-4 border-purple-300' 
                : 'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 scale-100 border-2 border-purple-300'
            }`}>
              <span className="text-xl mr-2">💖</span>
              <span className="font-extrabold">{player2Name}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 mb-3 shadow-2xl border-3 border-pink-300 animate-slide-down">
            <div className="text-3xl mb-2 animate-bounce">{levelEmojis[level]}</div>
            <h2 className="text-lg md:text-2xl font-bold text-pink-600 mb-2 animate-pulse">
              Level {level + 1}: {levelTitles[level]}
            </h2>
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl p-3 border-2 border-pink-300">
              <p className="text-base md:text-lg text-gray-700 font-bold animate-pulse">
                {showMessage}
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-3 mb-3">
            {[0, 1, 2].map((l) => (
              <div
                key={l}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${
                  l < level 
                    ? 'bg-gradient-to-br from-green-400 to-green-500 scale-110 rotate-12 shadow-lg' 
                    : l === level 
                    ? 'bg-gradient-to-br from-pink-400 to-pink-500 scale-125 animate-bounce shadow-xl' 
                    : 'bg-gray-200 scale-90 opacity-50'
                }`}
              >
                {l < level ? '✓' : levelEmojis[l]}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-3 md:p-5 shadow-2xl border-3 border-pink-300 animate-fade-in">
          <div 
            className="grid gap-1 mx-auto"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              maxWidth: gridSize === 16 ? '480px' : gridSize === 8 ? '400px' : '320px'
            }}
          >
            {[...Array(gridSize * gridSize)].map((_, index) => (
              <button
                key={index}
                onClick={() => handleCellClick(index)}
                disabled={gameState !== 'selecting' || (currentPlayer === 'player2' && player1Choice === null)}
                className={`aspect-square rounded border-2 transition-all duration-300 transform ${getCellColor(index)} ${
                  gameState === 'selecting' ? 'hover:scale-110 hover:shadow-xl hover:z-10 cursor-pointer active:scale-95' : ''
                } disabled:cursor-not-allowed disabled:opacity-50`}
              />
            ))}
          </div>
          
          <div className="mt-4 text-center text-xs md:text-sm text-gray-600 bg-gradient-to-r from-pink-50 to-purple-50 p-3 rounded-xl border-2 border-pink-200">
            <p className="font-bold text-pink-600 mb-1">💡 Tip: Each colored area is a different quadrant</p>
            <p>Pick a cell in the same colored area as your partner!</p>
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-3 text-4xl animate-bounce-slow">
          <span className="animate-wiggle">🐻</span>
          <span className="animate-pulse">💕</span>
          <span className="animate-wiggle" style={{ animationDelay: '0.2s' }}>🐰</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes wiggle {
          0%, 100% {
            transform: rotate(-3deg);
          }
          50% {
            transform: rotate(3deg);
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-wiggle {
          animation: wiggle 2s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

