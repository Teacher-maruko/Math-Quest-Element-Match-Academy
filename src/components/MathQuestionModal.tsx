/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MathQuestion } from '../types';
import { HelpCircle, CheckCircle, XCircle, Sparkles, BookOpen } from 'lucide-react';

interface MathQuestionModalProps {
  question: MathQuestion;
  onAnswerSubmit: (isCorrect: boolean) => void;
  onClose: () => void;
  earnedManaBonus?: number;
}

export default function MathQuestionModal({
  question,
  onAnswerSubmit,
  onClose,
  earnedManaBonus = 25
}: MathQuestionModalProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === question.answer;
    setIsCorrect(correct);
    setIsSubmitted(true);
    
    // Notify upper controller to award Mana/State
    onAnswerSubmit(correct);
  };

  return (
    <div id="math-question-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      {/* Parchment container style */}
      <div className="bg-[#FDF9F0] border-4 border-[#8E6E53] rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-lg relative overflow-hidden transition-all duration-300">
        
        {/* Torn Paper effect corners */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#D4C3A3] rounded-tl-xl"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#D4C3A3] rounded-tr-xl"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#D4C3A3] rounded-bl-xl"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#D4C3A3] rounded-br-xl"></div>

        {/* Notebook header decoration */}
        <div className="flex items-center justify-between border-b-2 border-dashed border-[#D4C3A3] pb-4 mb-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#8E6E53]" />
            <span className="text-xs uppercase tracking-wider text-[#5D4037] font-bold">
              數學奧義 ‧ {question.category} 訓練書
            </span>
          </div>
          <div className="bg-[#8E6E53] text-white text-[11px] px-2.5 py-1 rounded-full font-bold">
            難度：{question.difficulty === 'easy' ? '初階易' : question.difficulty === 'medium' ? '中階中' : '終極難'}
          </div>
        </div>

        {/* The Quest Question bubble */}
        <div className="bg-white border border-[#D4C3A3] rounded-2xl p-5 mb-6 text-[#5D4037] font-sans shadow-xs">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-6 h-6 text-[#8E6E53] shrink-0 mt-0.5" />
            <div>
              <p className="text-lg font-bold leading-relaxed text-[#5D4037]">
                {question.question}
              </p>
            </div>
          </div>
        </div>

        {/* Multiple choices */}
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === index;
            let btnStyle = 'bg-white border-[#D4C3A3] text-[#5D4037] hover:bg-[#FAF3E0] hover:border-[#8E6E53]';
            
            if (isSubmitted) {
              if (index === question.answer) {
                // Correct answer selection (always highlight green)
                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-850';
              } else if (isSelected && !isCorrect) {
                // Wrong user selection (highlight red)
                btnStyle = 'bg-rose-50 border-rose-550 text-rose-850';
              } else {
                btnStyle = 'bg-white/30 border-dashed border-[#D4C3A3] text-gray-400 cursor-not-allowed';
              }
            } else if (isSelected) {
              btnStyle = 'bg-[#FAF3E0] border-[#8E6E53] text-[#5D4037] ring-2 ring-[#8E6E53] scale-[1.01]';
            }

            return (
              <button
                key={index}
                id={`option-${index}`}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(index)}
                className={`w-full text-left p-4 rounded-xl border-2 font-bold text-md flex items-center justify-between transition-all duration-150 ${btnStyle}`}
              >
                <span>{option}</span>
                <span className="text-xs text-[#8E6E53]/60 font-bold">選項 {index + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Footers for prompt actions */}
        <div className="flex items-center justify-between gap-4 border-t-2 border-dashed border-[#D4C3A3] pt-5">
          <div className="text-xs text-[#8E6E53] font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            答對可加：{earnedManaBonus} 魔力值 | 攻擊加倍！
          </div>

          <div className="flex gap-2">
            {!isSubmitted ? (
              <button
                id="submit-answer-btn"
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className={`py-2.5 px-6 rounded-xl font-bold text-sm shadow-xs transition ${
                  selectedOption !== null
                    ? 'bg-[#8E6E53] hover:bg-[#5D4037] text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                解答釋放魔法
              </button>
            ) : (
              <button
                id="question-modal-continue"
                onClick={onClose}
                className="py-2.5 px-6 rounded-xl bg-[#8E6E53] hover:bg-[#5D4037] text-white font-bold text-sm shadow-xs transition animate-pulse"
              >
                繼 續 修 行 ➔
              </button>
            )}
          </div>
        </div>

        {/* Dynamic feedback overlay for results */}
        {isSubmitted && (
          <div className="mt-4 p-4 bg-white rounded-xl border-2 border-[#D4C3A3] flex items-center gap-3">
            {isCorrect ? (
              <>
                <CheckCircle className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-emerald-800">吟唱正確！完美釋放魔法功力！</h4>
                  <p className="text-xs text-emerald-700">充能 +{earnedManaBonus} 魔法精魄 (魔力印值已注滿)，準備在三消棋盤中重創史萊姆！</p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-8 h-8 text-rose-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-rose-800">吟唱偏離。發射失敗！</h4>
                  <p className="text-xs text-rose-700">魔法不夠集中！這回合沒有獲得任何額外魔力或技能加成，魔物正蠢蠢欲動！</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
