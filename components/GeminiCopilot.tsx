
import React, { useState, useEffect } from 'react';
import { getCopilotCommentary } from '../services/geminiService';
import { GameStatus } from '../types';

interface GeminiCopilotProps {
  status: GameStatus;
  score: number;
}

const GeminiCopilot: React.FC<GeminiCopilotProps> = ({ status, score }) => {
  const [message, setMessage] = useState("Hi! I'm Mochi! Ready to zoom? 🐭");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let event: 'start' | 'crash' | 'milestone' | null = null;

    if (status === GameStatus.PLAYING && score === 0) event = 'start';
    else if (status === GameStatus.GAME_OVER) event = 'crash';
    else if (score > 0 && score % 1000 === 0) event = 'milestone';

    if (event) {
      const fetchCommentary = async () => {
        const text = await getCopilotCommentary(event!, score);
        setMessage(text);
        setIsVisible(true);
      };
      fetchCommentary();
    }
  }, [status, score]);

  return (
    <div className={`absolute top-6 left-6 transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'} z-50 pointer-events-none`}>
      <div className="flex items-start space-x-3">
        {/* Animated Avatar Circle */}
        <div className="relative">
          <div className="w-16 h-16 bg-white rounded-full border-4 border-pink-300 shadow-xl flex items-center justify-center text-4xl animate-wiggle overflow-hidden bg-gradient-to-b from-white to-pink-50">
            🐭
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center text-[10px] shadow-sm">
            ✨
          </div>
        </div>

        {/* Speech Bubble */}
        <div className="relative mt-2">
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl rounded-tl-none border-2 border-pink-100 shadow-2xl max-w-[180px]">
            <p className="text-pink-600 font-black text-sm leading-tight italic">
              {message}
            </p>
          </div>
          {/* Bubble Tail */}
          <div className="absolute top-0 -left-2 w-4 h-4 bg-white border-l-2 border-t-2 border-pink-100 transform -rotate-45"></div>
        </div>
      </div>

      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(5deg) scale(1.05); }
        }
        .animate-wiggle {
          animation: wiggle 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default GeminiCopilot;
