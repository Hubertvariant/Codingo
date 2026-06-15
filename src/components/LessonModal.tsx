/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Gem, CheckCircle, AlertTriangle, ArrowRight, Brain, RotateCcw, AlertOctagon } from 'lucide-react';
import { Lesson, Exercise, ExerciseType, PairMatch } from '../types';

interface LessonModalProps {
  lesson: Lesson;
  hearts: number;
  gems: number;
  onLoseHeart: () => void;
  onComplete: (xp: number, gems: number) => void;
  onClose: () => void;
  onBuyHearts: () => void;
}

export function LessonModal({
  lesson,
  hearts,
  gems,
  onLoseHeart,
  onComplete,
  onClose,
  onBuyHearts
}: LessonModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // States for interactive exercises
  const [orderedBlocks, setOrderedBlocks] = useState<string[]>([]);
  const [orderingPool, setOrderingPool] = useState<string[]>([]);
  
  // States for pair matching
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // holds matched left IDs & right IDs
  const [pairError, setPairError] = useState<boolean>(false);

  // General check outcome states
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Active exercise helper
  const exercise: Exercise = lesson.exercises[currentIndex];

  // Initialize specific exercises
  useEffect(() => {
    if (!exercise) return;
    
    // Reset answers
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowExplanation(false);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedPairs([]);
    setPairError(false);

    if (exercise.type === ExerciseType.CODE_ORDER && exercise.options) {
      setOrderedBlocks([]);
      // Shuffle options to prevent pre-arranged matches
      setOrderingPool([...exercise.options].sort(() => Math.random() - 0.5));
    }
  }, [currentIndex, exercise]);

  if (!exercise) {
    return (
      <div className="fixed inset-0 bg-slate-950 text-slate-100 z-50 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-black mb-4 text-white">Lição Concluída! 🎉</h2>
        <button onClick={onClose} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-550 text-white rounded-xl font-bold transition shadow-lg shadow-indigo-600/30 cursor-pointer">
          Voltar ao Início
        </button>
      </div>
    );
  }

  // Code Order block handlers
  const handleMoveToOrder = (block: string) => {
    if (isAnswered) return;
    setOrderedBlocks([...orderedBlocks, block]);
    setOrderingPool(orderingPool.filter(b => b !== block));
  };

  const handleRemoveFromOrder = (block: string) => {
    if (isAnswered) return;
    setOrderingPool([...orderingPool, block]);
    setOrderedBlocks(orderedBlocks.filter(b => b !== block));
  };

  // Pair matching check
  const handleLeftSelect = (leftText: string) => {
    if (isAnswered) return;
    setSelectedLeft(leftText);
    if (selectedRight) {
      checkPair(leftText, selectedRight);
    }
  };

  const handleRightSelect = (rightText: string) => {
    if (isAnswered) return;
    setSelectedRight(rightText);
    if (selectedLeft) {
      checkPair(selectedLeft, rightText);
    }
  };

  const checkPair = (left: string, right: string) => {
    const pair = exercise.pairs?.find(p => p.left === left && p.right === right);
    if (pair) {
      // Correct Match!
      setMatchedPairs([...matchedPairs, left, right]);
      setSelectedLeft(null);
      setSelectedRight(null);
      
      // Check if all pairs are matched
      const totalPairs = exercise.pairs?.length || 0;
      if (matchedPairs.length + 2 === totalPairs * 2) {
        setIsCorrect(true);
        setIsAnswered(true);
      }
    } else {
      // Incorreto
      setPairError(true);
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setPairError(false);
      }, 800);
    }
  };

  // Confirm Answers
  const handleCheckAnswer = () => {
    if (isAnswered) return;

    let correct = false;

    if (exercise.type === ExerciseType.MULTIPLE_CHOICE || exercise.type === ExerciseType.TRUE_FALSE) {
      correct = selectedOption === exercise.correctAnswer;
    } 
    else if (exercise.type === ExerciseType.FILL_THE_BLANKS) {
      correct = selectedOption === exercise.correctAnswer;
    } 
    else if (exercise.type === ExerciseType.CODE_ORDER) {
      // Check arrays match exactly
      const expected = exercise.correctAnswer as string[];
      correct = orderedBlocks.length === expected.length && 
                orderedBlocks.every((val, index) => val === expected[index]);
    }

    setIsCorrect(correct);
    setIsAnswered(true);

    if (!correct) {
      onLoseHeart();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < lesson.exercises.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Done with lesson!
      onComplete(lesson.xpReward, lesson.gemReward);
    }
  };

  // Progress percentage
  const progressPercent = Math.round(((currentIndex) / lesson.exercises.length) * 100);

  // Duo phrases
  const motivationText = isCorrect 
    ? [
        "Incrível! Você está se saindo super bem!",
        "Código impecável! Nada de erros de identação aqui.",
        "Excelente raciocínio lógico! Você assimilou o conceito.",
        "Maravilhoso! Duo está radiante!"
      ][Math.floor(Math.random() * 4)]
    : "Não desanime! Erros fazem parte do aprendizado técnico.";

  return (
    <div className="fixed inset-0 bg-slate-950 text-slate-100 z-50 flex flex-col justify-between font-sans overflow-y-auto">
      
      {/* Top Navigation Frame */}
      <div className="max-w-4xl w-full mx-auto p-4 flex items-center justify-between gap-4">
        <button 
          onClick={onClose} 
          className="p-2 hover:bg-slate-900 rounded-full transition-colors text-slate-400 hover:text-slate-100 cursor-pointer"
          id="close_lesson_btn"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Bar with Owl Head */}
        <div className="flex-1 min-w-[120px] bg-slate-900 h-4 rounded-full relative border border-slate-800">
          <div 
            className="bg-indigo-500 h-full rounded-full transition-all duration-500 relative shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            style={{ width: `${progressPercent}%` }}
          >
            <span className="absolute -right-3 -top-2 text-lg">🦉</span>
          </div>
        </div>

        {/* HUD Elements */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 font-bold text-red-500" title="Suas vidas">
            <Heart className="w-5 h-5 fill-current" />
            <span>{hearts}</span>
          </div>
          <div className="flex items-center gap-1 font-bold text-cyan-400" title="Suas gemas">
            <Gem className="w-5 h-5 fill-current" />
            <span>{gems}</span>
          </div>
        </div>
      </div>

      {/* Main Study Arena */}
      <div className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col justify-center">
        
        {/* Out of Hearts View */}
        {hearts <= 0 ? (
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center bg-slate-900/80 backdrop-blur p-8 rounded-3xl shadow-2xl border border-slate-800 flex flex-col items-center"
            id="out_of_hearts_view"
          >
            <span className="text-6xl mb-4">😰</span>
            <h2 className="text-2xl font-black text-slate-100 mb-2">Suas Vidas Acabaram!</h2>
            <p className="text-slate-400 mb-6">
              A coruja Duo entende que programar é desafiador. Você pode recarregar suas vidas na loja ou fazer uma recarga agora usando suas gemas!
            </p>
            
            <div className="flex flex-col gap-3 w-full sm:w-80">
              <button 
                onClick={onBuyHearts}
                className="w-full py-4 bg-red-650 hover:bg-red-550 text-white font-bold rounded-2xl border-b-4 border-red-850 active:border-b-0 hover:translate-y-[2px] active:translate-y-[4px] cursor-pointer transition-all flex items-center justify-center gap-2"
                id="buy_heart_modal_btn"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>Recarregar 5 Vidas (50 Gemas)</span>
              </button>
              
              <button 
                onClick={onClose}
                className="w-full py-3 bg-slate-900 border border-slate-800 text-slate-405 font-bold rounded-2xl hover:bg-slate-805 transition-colors cursor-pointer"
                id="quit_lesson_btn"
              >
                Voltar à Trilha
              </button>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col justify-center"
            >
              {/* Question Heading with Owl tip */}
              <div className="flex items-start gap-3 mb-6 bg-slate-900/60 p-4 rounded-2xl border border-slate-850 backdrop-blur">
                <span className="text-3xl filter drop-shadow-[0_0_8px_rgba(99,102,241,0.4)]">🦉</span>
                <div>
                  <h3 className="font-semibold text-indigo-400 text-sm">Duo explica:</h3>
                  <p className="text-slate-200 text-sm mt-1">{exercise.question}</p>
                </div>
              </div>

              {/* Code Snippet (if available) */}
              {exercise.code && (
                <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl font-mono text-xs sm:text-sm mb-6 shadow-md border border-slate-850 relative group overflow-x-auto leading-relaxed">
                  <div className="absolute right-3 top-3 text-slate-500 text-xs text-right select-none font-sans uppercase">
                    {lesson.levelId.includes('py') ? 'Python' : 'JavaScript'}
                  </div>
                  <pre className="whitespace-pre">
                    {exercise.type === ExerciseType.FILL_THE_BLANKS 
                      ? exercise.code.split('____').map((part, index, arr) => (
                          <React.Fragment key={index}>
                            <span className="text-indigo-300">{part}</span>
                            {index < arr.length - 1 && (
                              <span className="inline-block px-3 py-1 mx-1 bg-indigo-500/10 text-indigo-350 font-bold border-b-2 border-indigo-500 rounded">
                                {selectedOption || '___'}
                              </span>
                            )}
                          </React.Fragment>
                        ))
                      : exercise.code
                    }
                  </pre>
                </div>
              )}

              {/* ANSWER MECHANISM ACCORDING TO TYPE */}
              
              {/* Type: MULTIPLE CHOICE or TRUE_FALSE */}
              {(exercise.type === ExerciseType.MULTIPLE_CHOICE || exercise.type === ExerciseType.TRUE_FALSE) && (
                <div className="grid grid-cols-1 gap-3" id="choices_container">
                  {exercise.options?.map((option, idx) => (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full p-4 rounded-2xl border text-left font-semibold transition-all flex items-center justify-between text-sm sm:text-base ${
                        selectedOption === option
                          ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)] font-bold'
                          : 'border-slate-800 hover:bg-slate-900 bg-slate-900/60 text-slate-350 cursor-pointer'
                      }`}
                      id={`choice_${idx}`}
                    >
                      <span>{option}</span>
                      <span className="text-xs font-mono text-slate-550 bg-slate-950 px-2 py-1 rounded border border-slate-850">
                        Opção {idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Type: FILL THE BLANKS Options Pool */}
              {exercise.type === ExerciseType.FILL_THE_BLANKS && (
                <div className="flex flex-wrap gap-2 justify-center items-center p-4 bg-slate-900/40 rounded-2xl border border-dashed border-slate-850">
                  {exercise.options?.map((option, idx) => (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => setSelectedOption(option)}
                      className={`px-4 py-2 rounded-xl border font-bold font-mono text-sm transition-all shadow-sm cursor-pointer ${
                        selectedOption === option
                          ? 'bg-indigo-600 text-white border-indigo-500 scale-95 shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                          : 'bg-slate-900 border-slate-850 text-slate-300 hover:bg-slate-800 active:scale-95'
                      }`}
                      id={`fill_option_${idx}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {/* Type: CODE ORDER */}
              {exercise.type === ExerciseType.CODE_ORDER && (
                <div className="flex flex-col gap-4">
                  
                  {/* Order Answer Slots */}
                  <div className="min-h-[120px] p-4 bg-slate-950/60 rounded-2xl border border-slate-855 flex flex-col gap-2 shadow-inner">
                    <span className="text-xs text-slate-500 font-semibold mb-1 uppercase">Solução montada (clique para remover):</span>
                    {orderedBlocks.map((block, idx) => (
                      <motion.button
                        layoutId={`block_${block}`}
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleRemoveFromOrder(block)}
                        className="p-3 bg-indigo-950/30 hover:bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 rounded-xl font-mono text-xs sm:text-sm text-left flex items-center justify-between cursor-pointer"
                      >
                        <span>{block}</span>
                        <span className="text-[10px] text-indigo-400">#{idx + 1}</span>
                      </motion.button>
                    ))}
                    {orderedBlocks.length === 0 && (
                      <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
                        Toque nos blocos abaixo para ordenar
                      </div>
                    )}
                  </div>

                  {/* Available Pool of Blocks */}
                  <div className="flex flex-col gap-2 bg-slate-900/60 border border-slate-850 p-4 rounded-2xl">
                    <span className="text-xs text-slate-500 font-semibold">Gabaritos de código disponíveis:</span>
                    <div className="flex flex-col gap-2">
                      {orderingPool.map((block, idx) => (
                        <motion.button
                          layoutId={`block_${block}`}
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleMoveToOrder(block)}
                          className="p-3 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl font-mono text-xs sm:text-sm text-left shadow-sm hover:bg-slate-850 cursor-pointer"
                        >
                          {block}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Type: PAIR MATCHING */}
              {exercise.type === ExerciseType.PAIR_MATCHING && (
                <div className="flex flex-col gap-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Associe os termos corretos:</span>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* Left Column (Code terms) */}
                    <div className="flex flex-col gap-3">
                      {exercise.pairs?.map((pair) => {
                        const isMatched = matchedPairs.includes(pair.left);
                        const isSelected = selectedLeft === pair.left;
                        return (
                          <button
                            key={pair.id + '_l'}
                            disabled={isAnswered || isMatched}
                            onClick={() => handleLeftSelect(pair.left)}
                            className={`p-3 rounded-xl border text-left text-sm font-mono transition-all font-bold cursor-pointer ${
                              isMatched 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 line-through opacity-50' 
                                : isSelected 
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' 
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            {pair.left}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column (Explanations) */}
                    <div className="flex flex-col gap-3">
                      {/* Shuffle target list so they do not align */}
                      {exercise.pairs?.map((pair) => {
                        const isMatched = matchedPairs.includes(pair.right);
                        const isSelected = selectedRight === pair.right;
                        return (
                          <button
                            key={pair.id + '_r'}
                            disabled={isAnswered || isMatched}
                            onClick={() => handleRightSelect(pair.right)}
                            className={`p-3 rounded-xl border text-left text-sm transition-all font-semibold cursor-pointer ${
                              isMatched 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 line-through opacity-50' 
                                : isSelected 
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' 
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            {pair.right}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {pairError && (
                    <span className="text-center text-xs font-bold text-red-500 animate-bounce">
                      Combinação errada! Tente novamente.
                    </span>
                  )}
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Answer Bottom Checking Bar */}
      {hearts > 0 && (
        <div className={`p-4 sm:p-6 border-t mt-auto transition-colors duration-300 ${
          isAnswered 
            ? isCorrect 
              ? 'bg-emerald-950/70 border-t border-emerald-900 text-emerald-100' 
              : 'bg-red-950/70 border-t border-red-900 text-red-100' 
            : 'bg-slate-900/90 border-t border-slate-850'
        }`}>
          <div className="max-w-2xl w-full mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            {!isAnswered ? (
              // Stage 1: Unanswered state
              <>
                <p className="text-xs text-slate-400">
                  Selecione sua resposta acima para verificar se está correta.
                </p>
                <button
                  disabled={
                    (exercise.type === ExerciseType.MULTIPLE_CHOICE || exercise.type === ExerciseType.TRUE_FALSE || exercise.type === ExerciseType.FILL_THE_BLANKS) 
                      ? !selectedOption 
                      : (exercise.type === ExerciseType.CODE_ORDER) 
                      ? orderedBlocks.length === 0 
                      : false
                  }
                  onClick={handleCheckAnswer}
                  className="py-3 px-8 bg-indigo-600 hover:bg-indigo-550 disabled:bg-slate-800 disabled:text-slate-650 cursor-pointer text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-600/20 tracking-wide disabled:border-b-0 border-b-4 border-indigo-850 transition"
                  id="check_answer_btn"
                >
                  Verificar Resposta
                </button>
              </>
            ) : (
              // Stage 2: Feedback and continue state
              <>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">
                    {isCorrect ? '✅' : '❌'}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-base sm:text-lg">
                      {isCorrect ? 'Excelente Trabalho!' : 'Opa, Quase Lá!'}
                    </h4>
                    <p className="text-xs sm:text-sm font-medium mt-1 text-slate-300">
                      {motivationText}
                    </p>
                    {exercise.explanation && (
                      <button 
                        onClick={() => setShowExplanation(!showExplanation)}
                        className="text-xs underline font-bold mt-2 hover:opacity-80 block cursor-pointer text-indigo-400"
                      >
                        {showExplanation ? 'Esconder Explicação' : 'Explicar Conceito 👩‍🏫'}
                      </button>
                    )}
                    {showExplanation && exercise.explanation && (
                      <p className="text-xs bg-slate-950/50 p-3 rounded-lg mt-2 font-mono leading-relaxed max-w-lg border border-slate-850">
                        {exercise.explanation}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className={`py-3 px-8 text-white font-bold rounded-2xl border-b-4 flex items-center justify-center gap-2 transition cursor-pointer ${
                    isCorrect 
                      ? 'bg-emerald-600 hover:bg-emerald-500 border-emerald-800' 
                      : 'bg-red-650 hover:bg-red-550 border-red-800'
                  }`}
                  id="next_exercise_btn"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
