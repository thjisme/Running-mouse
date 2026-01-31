import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';
import { quizManager } from '../services/quizService';
import { QUESTIONS_PER_QUIZ } from '../constants';

interface QuizOverlayProps {
  purpose: 'checkpoint' | 'revive';
  onComplete: () => void;
  onFail: () => void;
  onVictory: () => void;               // <--- New Prop
  onWrongAnswer: (q: Question) => void; // <--- New Prop
}

const QuizOverlay: React.FC<QuizOverlayProps> = ({ purpose, onComplete, onFail, onVictory, onWrongAnswer }) => {
  const [correctCount, setCorrectCount] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userInput, setUserInput] = useState('');
  const [rearrangeItems, setRearrangeItems] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [showNextButton, setShowNextButton] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadNext();
  }, []);

  const loadNext = () => {
    const next = quizManager.getNextQuestion();
    
    // --- 1. CHECK FOR VICTORY ---
    // If quizManager returns null, it means we ran out of questions!
    if (!next) {
      onVictory();
      return;
    }
    // ----------------------------

    setCurrentQuestion(next);
    setUserInput('');
    setFeedback(null);
    setShowNextButton(false);
    if (next?.type === 'REARRANGE') {
      setRearrangeItems(next.options || []);
    }
  };

  const handleAnswer = (providedAnswer: string) => {
    if (!currentQuestion || showNextButton) return;

    const isCorrect = providedAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      setFeedback({ isCorrect: true, message: 'Excellent! ✨' });
    } else {
      setFeedback({ isCorrect: false, message: `Not quite! It was "${currentQuestion.answer}"` });
      
      // --- 2. TRACK MISTAKE ---
      onWrongAnswer(currentQuestion);
      // ------------------------
    }
    setShowNextButton(true);
  };

  const handleTextSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    handleAnswer(userInput);
  };

  const handleRearrangeClick = (word: string, index: number) => {
    if (showNextButton) return;
    const newItems = rearrangeItems.filter((_, i) => i !== index);
    setRearrangeItems(newItems);
    setUserInput(prev => (prev ? `${prev} ${word}` : word));
  };

  const handleOptionClick = (option: string) => {
    handleAnswer(option);
  };

  const onNextClick = () => {
    if (correctCount >= QUESTIONS_PER_QUIZ) {
      onComplete();
    } else {
      loadNext();
    }
  };

  const resetRearrange = () => {
    if (showNextButton) return;
    setUserInput('');
    setRearrangeItems(currentQuestion?.options || []);
  };

  if (!currentQuestion) return null;

  return (
    <div className="absolute inset-0 z-[100] bg-white/40 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-[340px] rounded-[3.5rem] shadow-2xl border-8 border-pink-100 flex flex-col items-center p-6 text-center space-y-4 animate-in zoom-in duration-300">
        
        {/* Header Progress */}
        <div className="w-full space-y-2">
          <div className="flex justify-between items-center px-2">
            <span className="text-xs font-black text-pink-300 uppercase">
              {purpose === 'checkpoint' ? '🧠 BRAIN BREAK' : '💖 REVIVE PUFF'}
            </span>
            
            {/* --- 3. EXIT BUTTON (Only for Revive) --- */}
            {purpose === 'revive' && (
              <button 
                onClick={onFail} // Triggers Game Over -> Shop
                className="text-[10px] font-bold text-red-400 border border-red-200 px-2 py-1 rounded-lg hover:bg-red-50 hover:scale-105 transition-transform"
              >
                EXIT TO SHOP 🛍️
              </button>
            )}
            {/* ---------------------------------------- */}

            <span className="text-xs font-black text-pink-400">
              {correctCount} / {QUESTIONS_PER_QUIZ}
            </span>
          </div>
          <div className="w-full h-3 bg-pink-50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-pink-400 transition-all duration-500 rounded-full"
              style={{ width: `${(correctCount / QUESTIONS_PER_QUIZ) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Area */}
        <div className="w-full bg-pink-50/50 p-6 rounded-[2.5rem] border-2 border-dashed border-pink-200 min-h-[160px] flex flex-col justify-center">
          <p className="text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">
            {currentQuestion.zone} • {currentQuestion.type.replace('_', ' ')}
          </p>
          <div className="text-lg font-black text-pink-600 leading-tight">
            {currentQuestion.displayPrompt || currentQuestion.prompt}
          </div>
          
          {currentQuestion.type === 'REARRANGE' && (
             <div className="mt-4 p-3 bg-white rounded-2xl border-2 border-pink-100 min-h-[50px] text-pink-500 font-bold flex items-center justify-center">
               {userInput || <span className="text-pink-200 italic text-sm">Build the sentence...</span>}
             </div>
          )}
        </div>

        {/* Interaction Area */}
        <div className="w-full">
          {feedback ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className={`p-5 rounded-3xl font-black text-white ${feedback.isCorrect ? 'bg-green-400' : 'bg-red-400 shadow-[0_4px_0_0_#ef4444]'}`}>
                {feedback.message}
              </div>
              <button 
                onClick={onNextClick}
                className="w-full py-5 bg-pink-500 text-white rounded-[2rem] font-black text-2xl shadow-[0_8px_0_0_#db2777] active:shadow-none active:translate-y-[8px] transition-all"
              >
                NEXT ➔
              </button>
            </div>
          ) : (
            <>
              {currentQuestion.type === 'REARRANGE' ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-center gap-2">
                    {rearrangeItems.map((word, i) => (
                      <button
                        key={i}
                        onClick={() => handleRearrangeClick(word, i)}
                        className="px-4 py-2 bg-white border-2 border-pink-100 rounded-full text-sm font-bold text-pink-500 shadow-sm hover:scale-105 active:scale-95 transition-transform"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={resetRearrange} className="flex-1 py-3 bg-gray-100 text-gray-400 rounded-2xl font-black text-xs">RESET</button>
                    <button onClick={() => handleTextSubmit()} className="flex-[2] py-3 bg-pink-400 text-white rounded-2xl font-black shadow-lg shadow-pink-100">CHECK</button>
                  </div>
                </div>
              ) : currentQuestion.type === 'MATCHING' ? (
                <div className="grid grid-cols-2 gap-3">
                  {currentQuestion.options?.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleOptionClick(opt)}
                      className="py-4 bg-white border-4 border-pink-50 rounded-2xl font-bold text-pink-500 hover:border-pink-200 transition-colors shadow-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleTextSubmit} className="space-y-4">
                  <input
                    ref={inputRef}
                    autoFocus
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type here..."
                    className="w-full px-4 py-5 rounded-[2rem] border-4 border-pink-50 focus:border-pink-200 outline-none text-center font-black text-pink-600 placeholder:text-pink-100 text-xl"
                  />
                  <button type="submit" className="w-full py-5 bg-pink-500 text-white rounded-[2rem] font-black text-2xl shadow-[0_8px_0_0_#db2777] active:shadow-none active:translate-y-[8px] transition-all">
                    SUBMIT ✨
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizOverlay;