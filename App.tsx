import React, { useState, useCallback, useEffect } from 'react';
import GameCanvas from './components/GameCanvas';
import GeminiCopilot from './components/GeminiCopilot';
import QuizOverlay from './components/QuizOverlay';
import { GameStatus, PowerUpTimers, Accessory, Question } from './types';
import { OBSTACLE_VARIATIONS, COLLECTIBLE_VARIATIONS, QUIZ_CHECKPOINT_INTERVAL, ACCESSORIES, THEME } from './constants';

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [totalCoins, setTotalCoins] = useState(0);
  const [unlockedAccessories, setUnlockedAccessories] = useState<string[]>(['hat_none', 'shirt_white']);
  const [equippedHat, setEquippedHat] = useState<Accessory>(ACCESSORIES.find(a => a.id === 'hat_none')!);
  const [equippedClothes, setEquippedClothes] = useState<Accessory>(ACCESSORIES.find(a => a.id === 'shirt_white')!);
  const [timers, setTimers] = useState<PowerUpTimers>({ boost: 0, magnet: 0, shield: false });
  const [lastQuizScore, setLastQuizScore] = useState(0);
  const [quizPurpose, setQuizPurpose] = useState<'checkpoint' | 'revive'>('checkpoint');
  const [isInvincible, setIsInvincible] = useState(false);
  
  // New: Track incorrect answers for the summary table
  const [incorrectLog, setIncorrectLog] = useState<Question[]>([]);

  // --- 1. LOAD SAVED DATA ---
  useEffect(() => {
    const savedHighScore = localStorage.getItem('puff_highscore');
    if (savedHighScore) setHighScore(parseInt(savedHighScore));

    const savedCoins = localStorage.getItem('puff_total_coins');
    if (savedCoins) setTotalCoins(parseInt(savedCoins));

    const savedUnlocked = localStorage.getItem('puff_unlocked_acc');
    if (savedUnlocked) setUnlockedAccessories(JSON.parse(savedUnlocked));

    const savedHat = localStorage.getItem('puff_equipped_hat');
    if (savedHat) {
      const found = ACCESSORIES.find(a => a.id === savedHat);
      if (found) setEquippedHat(found);
    }

    const savedClothes = localStorage.getItem('puff_equipped_clothes');
    if (savedClothes) {
      const found = ACCESSORIES.find(a => a.id === savedClothes);
      if (found) setEquippedClothes(found);
    }
  }, []);

  // --- 2. CHECKPOINT TRIGGER ---
  useEffect(() => {
    if (status === GameStatus.PLAYING && score >= lastQuizScore + QUIZ_CHECKPOINT_INTERVAL) {
      setStatus(GameStatus.QUIZ);
      setQuizPurpose('checkpoint');
      setLastQuizScore(score);
    }
  }, [score, status, lastQuizScore]);

  // --- 3. GAME LOGIC ---

  // Called when Car Crashes
  const handleGameOver = useCallback((finalScore: number) => {
    // ALWAYS trigger a revive quiz first (Unlimited Revives)
    // The user can only reach "True Game Over" (Shop) by clicking "Exit" in the overlay
    setStatus(GameStatus.QUIZ);
    setQuizPurpose('revive');
    
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('puff_highscore', finalScore.toString());
    }
  }, [highScore]);

  const handleStart = () => {
    setScore(0);
    setLastQuizScore(0);
    setIsInvincible(false);
    setTimers({ boost: 0, magnet: 0, shield: false });
    setIncorrectLog([]); // Clear mistakes for new run
    setStatus(GameStatus.PLAYING);
  };

  // Called when a Quiz (Checkpoint OR Revive) is passed
  const handleQuizComplete = () => {
    // A. REWARD: Give 50 Coins for passing!
    const REWARD = 50; 
    setTotalCoins(prev => {
      const next = prev + REWARD;
      localStorage.setItem('puff_total_coins', next.toString());
      return next;
    });

    // B. RESUME: Continue game with brief ghost mode
    setStatus(GameStatus.PLAYING);
    setIsInvincible(true);
    setTimeout(() => setIsInvincible(false), 2000);
  };

  // Called when user clicks "Exit to Shop" in the Revive Overlay
  const handleQuizFail = () => {
    setStatus(GameStatus.GAME_OVER);
  };

  // Called when QuizManager runs out of questions
  const handleVictory = () => {
    setStatus(GameStatus.VICTORY);
  };

  // Called by QuizOverlay when a user gets a wrong answer
  const handleWrongAnswer = (question: Question) => {
    setIncorrectLog(prev => {
      // Prevent duplicates in the log
      if (prev.some(q => q.id === question.id)) return prev;
      return [...prev, question];
    });
  };

  const onScoreUpdate = useCallback((newScore: number, coinsEarned: number) => {
    setScore(newScore);
    // Note: coinsEarned here is from ROAD pickups. Quiz coins are handled in handleQuizComplete.
    if (coinsEarned > 0) {
      setTotalCoins(prev => {
        const next = prev + coinsEarned;
        localStorage.setItem('puff_total_coins', next.toString());
        return next;
      });
    }
  }, []);

  const handleAccessoryClick = (item: Accessory) => {
    // Equip if owned
    if (unlockedAccessories.includes(item.id)) {
      if (item.category === 'hat') {
        setEquippedHat(item);
        localStorage.setItem('puff_equipped_hat', item.id);
      } else {
        setEquippedClothes(item);
        localStorage.setItem('puff_equipped_clothes', item.id);
      }
      return;
    }

    // Buy if affordable
    if (totalCoins >= item.cost) {
      const newTotal = totalCoins - item.cost;
      const newUnlocked = [...unlockedAccessories, item.id];
      setTotalCoins(newTotal);
      setUnlockedAccessories(newUnlocked);
      
      if (item.category === 'hat') {
        setEquippedHat(item);
        localStorage.setItem('puff_equipped_hat', item.id);
      } else {
        setEquippedClothes(item);
        localStorage.setItem('puff_equipped_clothes', item.id);
      }
      
      localStorage.setItem('puff_total_coins', newTotal.toString());
      localStorage.setItem('puff_unlocked_acc', JSON.stringify(newUnlocked));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-1000 bg-[#FCE4EC]">
      
      {/* Parallax Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="cloud-layer animate-cloud-scroll">
          <div className="cloud opacity-40 text-8xl absolute top-[10%] left-[15%]">☁️</div>
          <div className="cloud opacity-40 text-9xl absolute top-[40%] left-[60%]">☁️</div>
          <div className="cloud opacity-40 text-7xl absolute top-[70%] left-[10%]">☁️</div>
          <div className="cloud opacity-40 text-8xl absolute top-[25%] left-[80%]">☁️</div>
          <div className="cloud opacity-40 text-8xl absolute top-[110%] left-[15%]">☁️</div>
          <div className="cloud opacity-40 text-9xl absolute top-[140%] left-[60%]">☁️</div>
          <div className="cloud opacity-40 text-7xl absolute top-[170%] left-[10%]">☁️</div>
          <div className="cloud opacity-40 text-8xl absolute top-[125%] left-[80%]">☁️</div>
        </div>
      </div>

      <div className="relative w-full max-w-[400px] aspect-[400/600] z-10">
        
        {/* Game Canvas - Paused during Victory */}
        <GameCanvas 
          status={status === GameStatus.VICTORY ? GameStatus.GAME_OVER : status} 
          onGameOver={handleGameOver} 
          onScoreUpdate={onScoreUpdate} 
          onPowerUpUpdate={setTimers}
          isInvincible={isInvincible}
          equippedHat={equippedHat}
          equippedClothes={equippedClothes}
        />

        <GeminiCopilot status={status} score={score} />

        {/* HUD */}
        {status === GameStatus.PLAYING && (
          <>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-lg border-2 border-pink-50 z-20 flex flex-col items-end">
              <span className="text-[10px] text-pink-400 font-black tracking-widest uppercase">Score</span>
              <span className="text-3xl font-black text-pink-600 tabular-nums">{score}</span>
            </div>

            <div className="absolute top-24 right-4 flex flex-col gap-2 items-end z-20">
              {timers.shield && <div className="bg-blue-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md animate-bounce border-2 border-white">🛡️ SHIELD</div>}
              {timers.boost > 0 && <div className="bg-yellow-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md border-2 border-white">⚡ ZOOM</div>}
              {isInvincible && <div className="bg-white/80 text-pink-500 px-3 py-1 rounded-full text-xs font-black shadow-md border-2 border-pink-200 animate-pulse">👻 GHOST</div>}
            </div>
          </>
        )}

        {/* Quiz Overlay */}
        {status === GameStatus.QUIZ && (
          <QuizOverlay 
            purpose={quizPurpose} 
            onComplete={handleQuizComplete} 
            onFail={handleQuizFail}
            onVictory={handleVictory}       // Passes the win signal
            onWrongAnswer={handleWrongAnswer} // Passes mistakes
          />
        )}

        {/* --- VICTORY SCREEN --- */}
        {status === GameStatus.VICTORY && (
          <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-md flex flex-col items-center p-6 rounded-3xl overflow-y-auto custom-scrollbar animate-in zoom-in duration-500">
            {/* Confetti */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="confetti-piece" style={{left: '10%', animationDelay: '0s', backgroundColor: '#FFD700'}}></div>
              <div className="confetti-piece" style={{left: '30%', animationDelay: '0.5s', backgroundColor: '#FF69B4'}}></div>
              <div className="confetti-piece" style={{left: '50%', animationDelay: '1.0s', backgroundColor: '#87CEEB'}}></div>
              <div className="confetti-piece" style={{left: '70%', animationDelay: '1.5s', backgroundColor: '#90EE90'}}></div>
              <div className="confetti-piece" style={{left: '90%', animationDelay: '2.0s', backgroundColor: '#FF80AB'}}></div>
            </div>

            <div className="text-center w-full space-y-6 pt-8 z-10">
              <div className="text-6xl mb-2 animate-bounce">🎓✨</div>
              <h1 className="text-3xl font-black text-pink-500 mb-1">COURSE COMPLETE!</h1>
              <p className="text-gray-500 text-sm font-bold">You are a grammar master!</p>

              {/* Stats Table */}
              <div className="bg-pink-50 rounded-2xl p-4 w-full shadow-inner">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-pink-400 border-b border-pink-200">
                      <th className="pb-2 text-left">Metric</th>
                      <th className="pb-2 text-right">Result</th>
                    </tr>
                  </thead>
                  <tbody className="font-bold text-gray-600">
                    <tr>
                      <td className="py-2">Final Score</td>
                      <td className="text-right text-pink-500">{score}</td> 
                    </tr>
                    <tr>
                      <td className="py-2">Mistakes to Review</td>
                      <td className="text-right text-red-500">{incorrectLog.length}</td>
                    </tr>
                    <tr>
                      <td className="py-2">Total Wallet</td>
                      <td className="text-right text-yellow-500">🪙 {totalCoins}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mistakes Dropdown */}
              {incorrectLog.length > 0 && (
                <details className="w-full group">
                  <summary className="cursor-pointer list-none bg-white border-2 border-red-100 rounded-xl p-4 font-black text-red-400 flex justify-between items-center shadow-sm group-open:rounded-b-none transition-all">
                    <span>Review Mistakes ({incorrectLog.length})</span>
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="bg-red-50 border-2 border-t-0 border-red-100 rounded-b-xl p-4 max-h-[200px] overflow-y-auto text-left space-y-3">
                    {incorrectLog.map((q, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg shadow-sm">
                        <p className="text-[10px] font-bold text-gray-400 uppercase">{q.zone}</p>
                        <p className="text-sm font-bold text-gray-700">{q.prompt || q.displayPrompt}</p>
                        <p className="text-xs text-green-500 font-bold mt-1">Correct: {q.answer}</p>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              <button 
                onClick={handleStart}
                className="w-full px-8 py-4 bg-pink-500 text-white rounded-[2rem] font-black text-xl shadow-[0_8px_0_0_#db2777] active:translate-y-[8px] active:shadow-none transition-all"
              >
                PLAY AGAIN 🔄
              </button>
            </div>
          </div>
        )}

        {/* Start Screen (Shop) */}
        {status === GameStatus.START && (
          <div className="absolute inset-0 z-40 bg-white/70 backdrop-blur-md flex flex-col items-center justify-start p-6 rounded-3xl overflow-y-auto custom-scrollbar">
            <div className="text-center w-full space-y-6 pt-4">
              <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-b-8 border-pink-200 transform -rotate-1">
                <div className="text-5xl mb-2">🐭👗</div>
                <h1 className="text-4xl font-black text-pink-500 mb-1 leading-tight tracking-tight">PUFF'S PATH</h1>
                <p className="text-pink-300 font-bold text-sm uppercase tracking-widest text-[10px]">Dress Up & Learn!</p>
              </div>

              <div className="flex justify-around w-full">
                <div className="bg-yellow-400 text-white px-4 py-2 rounded-2xl text-xs font-black shadow-sm">🏆 {highScore}</div>
                <div className="bg-blue-400 text-white px-4 py-2 rounded-2xl text-xs font-black shadow-sm">🪙 {totalCoins}</div>
              </div>

              {/* Shop Area */}
              <div className="space-y-6 w-full text-left">
                {/* Hats */}
                <div className="bg-white/90 rounded-3xl p-4 shadow-inner border border-pink-50">
                  <h2 className="text-pink-400 font-black text-[10px] uppercase tracking-tighter text-center mb-3">Choose Hat</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {ACCESSORIES.filter(a => a.category === 'hat').map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleAccessoryClick(item)}
                        className={`p-2 rounded-xl border-2 transition-all flex flex-col items-center relative ${
                          equippedHat.id === item.id ? 'border-pink-500 bg-pink-50' : 'border-transparent bg-gray-50'
                        }`}
                      >
                        <span className="text-2xl">{item.emoji}</span>
                        <span className="text-[8px] font-bold text-gray-500 truncate w-full text-center">{item.name}</span>
                        {!unlockedAccessories.includes(item.id) && <span className="text-[8px] font-black text-blue-500">🪙 {item.cost}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clothes */}
                <div className="bg-white/90 rounded-3xl p-4 shadow-inner border border-pink-50">
                  <h2 className="text-pink-400 font-black text-[10px] uppercase tracking-tighter text-center mb-3">Choose Clothes</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {ACCESSORIES.filter(a => a.category === 'clothes').map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleAccessoryClick(item)}
                        className={`p-2 rounded-xl border-2 transition-all flex flex-col items-center relative ${
                          equippedClothes.id === item.id ? 'border-pink-500 bg-pink-50' : 'border-transparent bg-gray-50'
                        }`}
                      >
                        <div className="w-6 h-6 rounded-full border border-gray-200 mb-1" style={{ backgroundColor: item.color }}></div>
                        <span className="text-[8px] font-bold text-gray-500 truncate w-full text-center">{item.name}</span>
                        {!unlockedAccessories.includes(item.id) && <span className="text-[8px] font-black text-blue-500">🪙 {item.cost}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={handleStart}
                className="w-full px-8 py-5 bg-pink-500 hover:bg-pink-600 text-white rounded-[2rem] font-black text-2xl shadow-[0_10px_0_0_#db2777] active:shadow-none active:translate-y-[10px] transition-all cursor-pointer relative z-50 mb-8"
              >
                START TRIP! 🚀
              </button>
            </div>
          </div>
        )}

        {/* Standard Game Over (Reachable via "Exit to Shop") */}
        {status === GameStatus.GAME_OVER && (
          <div className="absolute inset-0 z-40 bg-pink-500/90 backdrop-blur-xl flex flex-col items-center justify-center p-8 rounded-3xl">
            <div className="bg-white p-8 rounded-[3rem] shadow-2xl text-center space-y-6 w-full max-w-[320px]">
              <span className="text-7xl">🐭💥</span>
              <h3 className="text-3xl font-black text-pink-600">TRIP ENDED!</h3>
              <div className="bg-pink-50 p-6 rounded-3xl space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-pink-100">
                  <span className="text-xs text-pink-400 font-black uppercase">Score</span>
                  <span className="text-2xl font-black text-pink-600">{score}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs text-yellow-500 font-black uppercase">Coins</span>
                  <span className="text-xl font-black text-yellow-500">🪙 {totalCoins}</span>
                </div>
              </div>
              <button 
                onClick={handleStart}
                className="w-full px-8 py-5 bg-pink-500 text-white rounded-[2rem] font-black text-2xl shadow-[0_10px_0_0_#db2777] active:shadow-none active:translate-y-[10px] transition-all"
              >
                RETRY 🍭
              </button>
              <button onClick={() => setStatus(GameStatus.START)} className="text-pink-300 font-bold text-sm">Return Home 🏠</button>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @keyframes cloud-scroll {
          from { transform: translateY(0); }
          to { transform: translateY(-100%); }
        }
        .animate-cloud-scroll {
          animation: cloud-scroll 20s linear infinite;
          height: 200%; width: 100%; position: absolute;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #fbcfe8; border-radius: 10px; }
        
        /* Confetti Animation */
        .confetti-piece {
          position: absolute;
          width: 10px; height: 10px;
          top: -10px;
          animation: fall 3s linear infinite;
        }
        @keyframes fall {
          to { transform: translateY(800px) rotate(720deg); }
        }
      `}</style>
    </div>
  );
};

export default App;