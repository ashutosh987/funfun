'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type WheelItem = {
  text: string;
  emoji: string;
  color: string;
};

export default function SpinWheelPage() {
  const router = useRouter();
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<WheelItem | null>(null);
  const [rotation, setRotation] = useState(0);

  const wheelItems: WheelItem[] = [
    { text: 'Kiss for 10 seconds', emoji: '💋', color: 'from-pink-400 to-pink-600' },
    { text: 'Tell me what you love about me', emoji: '💕', color: 'from-red-400 to-red-600' },
    { text: 'Dance together to our song', emoji: '💃', color: 'from-purple-400 to-purple-600' },
    { text: 'Give a 5-minute massage', emoji: '💆', color: 'from-blue-400 to-blue-600' },
    { text: 'Share your favorite memory of us', emoji: '🥰', color: 'from-pink-500 to-pink-700' },
    { text: 'Make a silly face and hold it', emoji: '🤪', color: 'from-yellow-400 to-yellow-600' },
    { text: 'Cuddle for 2 minutes', emoji: '🤗', color: 'from-orange-400 to-orange-600' },
    { text: 'Say 3 things you\'re grateful for', emoji: '🙏', color: 'from-green-400 to-green-600' },
    { text: 'Give 10 kisses anywhere', emoji: '😘', color: 'from-red-500 to-red-700' },
    { text: 'Plan our next date together', emoji: '📅', color: 'from-indigo-400 to-indigo-600' },
    { text: 'Share a secret wish', emoji: '⭐', color: 'from-purple-500 to-purple-700' },
    { text: 'Take a cute selfie together', emoji: '📸', color: 'from-pink-600 to-pink-800' },
  ];

  const playSpinSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a spinning sound effect
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.5);
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
    
    setTimeout(() => audioContext.close(), 600);
  };

  const playResultSound = () => {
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
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.2);
      
      oscillator.start(audioContext.currentTime + note.time);
      oscillator.stop(audioContext.currentTime + note.time + 0.2);
    });
    
    setTimeout(() => audioContext.close(), 500);
  };

  const handleSpin = () => {
    if (spinning) return;

    playSpinSound();
    setSpinning(true);
    setResult(null);

    // Random rotation between 1440 and 2160 degrees (4-6 full rotations)
    const spins = 1440 + Math.random() * 720;
    const newRotation = rotation + spins;
    setRotation(newRotation);

    // Calculate which item was selected
    setTimeout(() => {
      const normalizedRotation = newRotation % 360;
      const segmentSize = 360 / wheelItems.length;
      const selectedIndex = Math.floor((360 - normalizedRotation) / segmentSize) % wheelItems.length;
      
      setResult(wheelItems[selectedIndex]);
      setSpinning(false);
      playResultSound();
    }, 3000);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Floating hearts */}
        <div className="fixed inset-0 pointer-events-none opacity-10">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-float-slow"
              style={{
                left: `${(i * 7) % 100}%`,
                top: `${(i * 11) % 100}%`,
                animationDelay: `${i * 0.7}s`,
              }}
            >
              {['💕', '💖', '💝', '💗'][i % 4]}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl text-center relative z-10 border-4 border-pink-300">
          {/* Header */}
          <div className="mb-6">
            <div className="text-6xl mb-4 animate-bounce-slow">🎡💕</div>
            <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">
              Love Wheel Challenge
            </h1>
            <p className="text-gray-600 text-lg">
              Spin the wheel and complete the romantic challenge! 🌟
            </p>
          </div>

          {/* Wheel Container */}
          <div className="relative mb-8">
            {/* Arrow pointer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20 text-4xl">
              👇
            </div>

            {/* The Wheel */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 mx-auto">
              <div
                className="w-full h-full rounded-full border-8 border-pink-400 shadow-2xl overflow-hidden relative transition-transform duration-3000 ease-out"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transitionTimingFunction: spinning ? 'cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'ease-out',
                }}
              >
                {wheelItems.map((item, index) => {
                  const angle = (360 / wheelItems.length) * index;
                  return (
                    <div
                      key={index}
                      className={`absolute w-full h-full bg-gradient-to-br ${item.color}`}
                      style={{
                        transform: `rotate(${angle}deg)`,
                        clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin((Math.PI * 2) / wheelItems.length)}% ${50 - 50 * Math.cos((Math.PI * 2) / wheelItems.length)}%)`,
                      }}
                    >
                      <div
                        className="absolute top-8 left-1/2 -translate-x-1/2 text-2xl"
                        style={{
                          transform: `rotate(${180 / wheelItems.length}deg)`,
                        }}
                      >
                        {item.emoji}
                      </div>
                    </div>
                  );
                })}
                
                {/* Center circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full border-4 border-pink-400 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">💝</span>
                </div>
              </div>
            </div>
          </div>

          {/* Spin Button */}
          {!result && (
            <button
              onClick={handleSpin}
              disabled={spinning}
              className={`bg-gradient-to-r from-pink-500 to-purple-500 text-white px-12 py-4 rounded-full font-bold text-xl shadow-lg transition-all ${
                spinning
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:shadow-2xl hover:scale-105'
              }`}
            >
              {spinning ? 'Spinning... 🎡' : 'Spin the Wheel! 🎯'}
            </button>
          )}

          {/* Result */}
          {result && !spinning && (
            <div className="mt-8 p-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl border-4 border-pink-300 animate-bounce-in">
              <div className="text-6xl mb-4">{result.emoji}</div>
              <h2 className="text-2xl font-bold text-pink-600 mb-4">
                Your Challenge:
              </h2>
              <p className="text-xl text-gray-800 font-semibold mb-6">
                {result.text}
              </p>
              
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleSpin}
                  className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all"
                >
                  Spin Again! 🔄
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-bold hover:bg-gray-300 transition-all"
                >
                  Home 🏠
                </button>
              </div>
            </div>
          )}

          {/* Cute couple emojis */}
          <div className="mt-8 flex justify-center gap-3 text-3xl opacity-60">
            <span>🐻</span>
            <span>💕</span>
            <span>🐰</span>
            <span>✨</span>
            <span>💖</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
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
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        .duration-3000 {
          transition-duration: 3000ms;
        }
      `}</style>
    </div>
  );
}

