/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, Key, ArrowRight, CheckCircle2, XCircle, RefreshCw, Calendar, BookOpen, AlertCircle } from "lucide-react";
import { GameState, StageInfo, STAGES_FLOW } from "../types";
import { sound } from "./SoundEffects";

interface GameStageProps {
  stage: StageInfo;
  onNextStage: (nextState: GameState, badType?: "fridge" | "bathroom" | "default") => void;
  onRestart: () => void;
}

export default function GameStage({ stage, onNextStage, onRestart }: GameStageProps) {
  // Input states
  const [numInput, setNumInput] = useState("");
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [wordInput, setWordInput] = useState("");
  
  // Sequencing states for Stage 3 (Bedroom 1)
  const initialCards = ["세수하기", "아침 먹기", "일어나기"];
  const [availableCards, setAvailableCards] = useState<string[]>(initialCards);
  const [selectedSequence, setSelectedSequence] = useState<string[]>([]);

  // UI state
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [shakeTrigger, setShakeTrigger] = useState(false);

  // Reset states when stage changes
  useEffect(() => {
    setNumInput("");
    setSelectedChoice(null);
    setWordInput("");
    setAvailableCards(["세수하기", "아침 먹기", "일어나기"]);
    setSelectedSequence([]);
    setShowHint(false);
    setIsCorrect(null);
    setErrorMessage("");
  }, [stage.id]);

  // Handle Sequencing card clicks
  const handleCardClick = (card: string) => {
    sound.playClick();
    if (selectedSequence.includes(card)) {
      // Remove from sequence, put back in available
      setSelectedSequence(selectedSequence.filter((c) => c !== card));
      setAvailableCards([...availableCards, card]);
    } else {
      // Add to sequence, remove from available
      setSelectedSequence([...selectedSequence, card]);
      setAvailableCards(availableCards.filter((c) => c !== card));
    }
    setIsCorrect(null);
    setErrorMessage("");
  };

  const handleSequenceReset = () => {
    sound.playClick();
    setAvailableCards(["세수하기", "아침 먹기", "일어나기"]);
    setSelectedSequence([]);
    setIsCorrect(null);
    setErrorMessage("");
  };

  // Puzzle submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    let correct = false;

    if (stage.id === GameState.LIVING_ROOM) {
      // Problem 1: 2 + 3 * 2 = 8
      if (numInput.trim() === "8") {
        correct = true;
      } else {
        setErrorMessage("금고가 꿈쩍도 하지 않습니다. 숫자가 틀린 것 같아요!");
      }
    } else if (stage.id === GameState.KITCHEN) {
      // Problem 2: Cat likes Fish (Choice 1)
      if (selectedChoice === 1) {
        correct = true;
      } else if (selectedChoice === null) {
        setErrorMessage("음식을 선택해 주세요!");
        return;
      } else {
        setErrorMessage("고양이가 발길을 돌려버렸어요. 다른 걸 줘 볼까요?");
      }
    } else if (stage.id === GameState.BEDROOM_1) {
      // Problem 3: Routine sequencing (일어나기 -> 세수하기 -> 아침 먹기)
      if (selectedSequence.length < 3) {
        setErrorMessage("모든 일과 카드를 순서대로 채워 넣어야 합니다!");
        return;
      }
      const correctSequence = ["일어나기", "세수하기", "아침 먹기"];
      const isSequenceCorrect = selectedSequence.every((val, idx) => val === correctSequence[idx]);
      
      if (isSequenceCorrect) {
        correct = true;
      } else {
        setErrorMessage("시계의 태엽이 맞지 않아 알람이 울리지 않습니다. 순서를 바꾸어 보세요!");
      }
    } else if (stage.id === GameState.BEDROOM_2) {
      // Problem 4: Word puzzle "고양이의 울음소리는?" -> "야옹"
      const cleanInput = wordInput.replace(/[^가-힣]/g, "").trim(); // Only Korean characters
      if (cleanInput === "야옹") {
        correct = true;
      } else {
        setErrorMessage("일기장의 자물쇠가 열리지 않습니다. 비밀 암호가 다른 것 같아요!");
      }
    }

    if (correct) {
      setIsCorrect(true);
      sound.playCorrect();
      sound.playMeow();
    } else {
      setIsCorrect(false);
      sound.playWrong();
      setShakeTrigger(true);
      setTimeout(() => setShakeTrigger(false), 500);
    }
  };

  // Stage 5 Warehouse Choice (Directly leads to Ending)
  const handleWarehouseChoice = (choiceIdx: number) => {
    sound.playClick();
    if (choiceIdx === 1) {
      // Under Bed -> Good Ending
      onNextStage(GameState.ENDING_GOOD);
    } else if (choiceIdx === 2) {
      // Fridge -> Bad Ending (fridge)
      onNextStage(GameState.ENDING_BAD, "fridge");
    } else if (choiceIdx === 3) {
      // Bathroom -> Bad Ending (bathroom)
      onNextStage(GameState.ENDING_BAD, "bathroom");
    }
  };

  // Next Stage navigation
  const handleProceed = () => {
    sound.playClick();
    if (stage.id === GameState.LIVING_ROOM) {
      onNextStage(GameState.KITCHEN);
    } else if (stage.id === GameState.KITCHEN) {
      onNextStage(GameState.BEDROOM_1);
    } else if (stage.id === GameState.BEDROOM_1) {
      onNextStage(GameState.BEDROOM_2);
    } else if (stage.id === GameState.BEDROOM_2) {
      onNextStage(GameState.WAREHOUSE);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white border-2 border-cat-pastel-pink rounded-3xl shadow-lg overflow-hidden flex flex-col md:flex-row">
      
      {/* LEFT: Room Visual Canvas & Description */}
      <div className="w-full md:w-[45%] bg-cat-ivory-pink p-6 border-b-2 md:border-b-0 md:border-r-2 border-cat-light-pink flex flex-col justify-between">
        <div>
          {/* Header Badge */}
          <div className="inline-flex items-center gap-1.5 bg-white text-cat-coral border border-cat-pastel-pink px-3 py-1 rounded-full text-xs font-bold shadow-sm mb-3">
            <span className="w-1.5 h-1.5 bg-cat-coral rounded-full animate-ping"></span>
            <span>{stage.name} 방 탐색 중</span>
          </div>

          <h3 className="font-display text-2xl text-slate-800 mb-3">{stage.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{stage.description}</p>
        </div>

        {/* Dynamic Graphic Stage Illustration */}
        <div className="h-44 w-full bg-white rounded-2xl border-2 border-cat-light-pink shadow-inner flex items-center justify-center overflow-hidden relative p-3">
          {stage.id === GameState.LIVING_ROOM && (
            /* Living Room SVG Visual */
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-36">
              {/* Wallpaper pattern */}
              <rect x="0" y="0" width="100" height="75" fill="#FFE6F0" opacity="0.4" />
              <rect x="0" y="75" width="100" height="25" fill="#CBD4DB" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#4A3E3D" strokeWidth="2" />
              
              {/* Cozy Table */}
              <rect x="25" y="65" width="50" height="15" rx="2" fill="#FFC1D6" stroke="#4A3E3D" strokeWidth="1.5" />
              <line x1="32" y1="80" x2="30" y2="95" stroke="#4A3E3D" strokeWidth="2" />
              <line x1="68" y1="80" x2="70" y2="95" stroke="#4A3E3D" strokeWidth="2" />

              {/* Locked safe box */}
              <rect x="35" y="45" width="30" height="20" rx="3" fill="#DCC6FF" stroke="#4A3E3D" strokeWidth="1.5" />
              {/* Safe Lock dial */}
              <circle cx="50" cy="55" r="5" fill="white" stroke="#4A3E3D" strokeWidth="1.5" />
              <line x1="50" y1="50" x2="50" y2="55" stroke="#4A3E3D" strokeWidth="1.5" />
              {/* Keyhole */}
              <circle cx="60" cy="55" r="1.5" fill="#4A3E3D" />

              {/* Paper Sticky Note */}
              <polygon points="12,30 24,28 26,48 10,46" fill="#FFF7F0" stroke="#4A3E3D" strokeWidth="1" />
              <text x="18" y="40" fontSize="5" fontFamily="var(--font-sans)" fontWeight="bold" textAnchor="middle" fill="#4A3E3D">
                2 + 3 × 2 = ?
              </text>
              <line x1="13" y1="43" x2="23" y2="42" stroke="#FFC1D6" strokeWidth="1.5" />
            </svg>
          )}

          {stage.id === GameState.KITCHEN && (
            /* Kitchen SVG Visual */
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-36">
              <rect x="0" y="0" width="100" height="75" fill="#EBD8FF" opacity="0.3" />
              <rect x="0" y="75" width="100" height="25" fill="#CBD4DB" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#4A3E3D" strokeWidth="2" />

              {/* Cute Robot Rice Cooker */}
              <rect x="15" y="45" width="22" height="30" rx="6" fill="white" stroke="#4A3E3D" strokeWidth="1.5" />
              <circle cx="26" cy="58" r="4" fill="#FFC1D6" />
              <text x="26" y="60" fontSize="6" fontWeight="bold" fill="white" textAnchor="middle">?</text>
              {/* Steam waves */}
              <path d="M 23 38 Q 26 34 23 30" fill="none" stroke="#BCA0FF" strokeWidth="1" />
              <path d="M 29 38 Q 32 34 29 30" fill="none" stroke="#BCA0FF" strokeWidth="1" />

              {/* Hungry Cat Shadow Waiting */}
              <path d="M 75 75 Q 73 55 83 55 C 85 55 87 58 88 62 L 91 75 Z" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="1" />
              <polygon points="74,58 78,51 81,56" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="1" />
              <polygon points="80,56 84,50 86,57" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="1" />
              <circle cx="91" cy="73" r="2" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="1" />
              {/* Tail */}
              <path d="M 88 73 Q 95 68 94 60" fill="none" stroke="#4A3E3D" strokeWidth="1.5" />

              {/* Feed Bowl on floor */}
              <ellipse cx="60" cy="75" rx="10" ry="4" fill="#FFB6C1" stroke="#4A3E3D" strokeWidth="1.5" />
              {isCorrect ? (
                /* Delicious fish inside bowl if correct! */
                <path d="M 55 74 Q 60 70 65 74 Z" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="1" />
              ) : (
                <text x="60" y="75" fontSize="3.5" fontWeight="bold" fill="#4A3E3D" textAnchor="middle">배고파요</text>
              )}
            </svg>
          )}

          {stage.id === GameState.BEDROOM_1 && (
            /* Bedroom Part 1 (Routine Calendar) */
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-36">
              <rect x="0" y="0" width="100" height="100" fill="#FFE6F0" opacity="0.3" />
              
              {/* Calendar Planner board */}
              <rect x="10" y="10" width="80" height="80" rx="6" fill="white" stroke="#4A3E3D" strokeWidth="2" />
              <rect x="10" y="10" width="80" height="18" fill="#FFC1D6" />
              <line x1="10" y1="28" x2="90" y2="28" stroke="#4A3E3D" strokeWidth="2" />
              
              {/* Grid Lines */}
              <line x1="36" y1="28" x2="36" y2="90" stroke="#4A3E3D" strokeWidth="1.5" strokeDasharray="3,3" />
              <line x1="63" y1="28" x2="63" y2="90" stroke="#4A3E3D" strokeWidth="1.5" strokeDasharray="3,3" />

              <text x="50" y="22" fontSize="9" fontFamily="var(--font-sans)" fontWeight="bold" fill="white" textAnchor="middle">
                아침 플래너 📅
              </text>

              {/* Numbers */}
              <circle cx="23" cy="38" r="4" fill="#FFE6F0" />
              <text x="23" y="41" fontSize="6.5" fontWeight="bold" fill="#FFB6C1" textAnchor="middle">1</text>

              <circle cx="50" cy="38" r="4" fill="#FFE6F0" />
              <text x="50" y="41" fontSize="6.5" fontWeight="bold" fill="#FFB6C1" textAnchor="middle">2</text>

              <circle cx="76" cy="38" r="4" fill="#FFE6F0" />
              <text x="76" y="41" fontSize="6.5" fontWeight="bold" fill="#FFB6C1" textAnchor="middle">3</text>

              {/* Checkmarks if correct */}
              {isCorrect && (
                <>
                  <path d="M 20 60 L 23 65 L 28 55" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 47 60 L 50 65 L 55 55" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 73 60 L 76 65 L 81 55" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
                </>
              )}
            </svg>
          )}

          {stage.id === GameState.BEDROOM_2 && (
            /* Bedroom Part 2 (Locked Diary) */
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-36">
              <rect x="0" y="0" width="100" height="75" fill="#FFF7F0" opacity="0.6" />
              <rect x="0" y="75" width="100" height="25" fill="#CBD4DB" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#4A3E3D" strokeWidth="1.5" />

              {/* Gorgeous cute Book / Diary */}
              <g transform="translate(15, 20)">
                {/* Book depth */}
                <rect x="4" y="4" width="66" height="50" rx="5" fill="#DCC6FF" />
                <rect x="2" y="2" width="66" height="50" rx="5" fill="#FADDF0" />
                <rect x="0" y="0" width="66" height="50" rx="5" fill="#FFE6F0" stroke="#4A3E3D" strokeWidth="1.5" />

                {/* Spine */}
                <rect x="0" y="0" width="8" height="50" rx="2" fill="#FFC1D6" stroke="#4A3E3D" strokeWidth="1.5" />
                <line x1="4" y1="5" x2="4" y2="45" stroke="white" strokeWidth="1.5" strokeDasharray="2,2" />

                {/* Cute paw sticker on book cover */}
                <ellipse cx="36" cy="22" rx="4.5" ry="3.5" fill="#FFB6C1" />
                <circle cx="31" cy="17" r="1.5" fill="#FFB6C1" />
                <circle cx="34" cy="15" r="1.5" fill="#FFB6C1" />
                <circle cx="38" cy="15" r="1.5" fill="#FFB6C1" />
                <circle cx="41" cy="17" r="1.5" fill="#FFB6C1" />

                {/* Book latch Lock */}
                <rect x="60" y="18" width="10" height="14" rx="2" fill="#BCA0FF" stroke="#4A3E3D" strokeWidth="1" />
                <circle cx="65" cy="25" r="2.5" fill="white" stroke="#4A3E3D" strokeWidth="1" />
                {isCorrect ? (
                  <path d="M 64 25 L 66 27 L 69 22" fill="none" stroke="#4A3E3D" strokeWidth="1" />
                ) : (
                  <line x1="65" y1="25" x2="65" y2="28" stroke="#4A3E3D" strokeWidth="1" />
                )}
              </g>
            </svg>
          )}

          {stage.id === GameState.WAREHOUSE && (
            /* Warehouse (Three spots / choices) */
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-36">
              {/* Dusty warehouse backdrop */}
              <rect x="0" y="0" width="100" height="75" fill="#CBD4DB" opacity="0.3" />
              <rect x="0" y="75" width="100" height="25" fill="#8A9CA8" opacity="0.4" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#4A3E3D" strokeWidth="2" />

              {/* Spiderweb in top-right */}
              <path d="M 100 0 L 80 0 M 100 0 L 100 20 M 100 0 L 85 15 M 100 0 Q 90 5 95 15 Q 90 10 85 10" fill="none" stroke="#A5B4FC" strokeWidth="0.5" />

              {/* Option 1: Cozy Bed representation (Left) */}
              <g transform="translate(5, 25)">
                <rect x="0" y="25" width="26" height="25" rx="3" fill="#FFE6F0" stroke="#4A3E3D" strokeWidth="1.5" />
                <rect x="0" y="18" width="8" height="8" rx="1.5" fill="white" stroke="#4A3E3D" strokeWidth="1" />
                <rect x="8" y="20" width="18" height="8" fill="#FFC1D6" stroke="#4A3E3D" strokeWidth="1" />
                {/* Arrow pointing under the bed */}
                <path d="M 13 40 L 13 47 M 13 47 L 10 44 M 13 47 L 16 44" fill="none" stroke="#FFB6C1" strokeWidth="1.5" strokeLinecap="round" />
                <text x="13" y="14" fontSize="5" fontWeight="bold" fill="#4A3E3D" textAnchor="middle">① 침대 밑</text>
              </g>

              {/* Option 2: Refrigerator representation (Middle) */}
              <g transform="translate(37, 10)">
                <rect x="0" y="0" width="24" height="65" rx="4" fill="white" stroke="#4A3E3D" strokeWidth="1.5" />
                {/* Divider */}
                <line x1="0" y1="28" x2="24" y2="28" stroke="#4A3E3D" strokeWidth="1.5" />
                {/* Handles */}
                <rect x="3" y="20" width="2" height="6" rx="0.5" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="0.5" />
                <rect x="3" y="32" width="2" height="10" rx="0.5" fill="#CBD4DB" stroke="#4A3E3D" strokeWidth="0.5" />
                <text x="12" y="-2" fontSize="5" fontWeight="bold" fill="#4A3E3D" textAnchor="middle">② 냉장고 안</text>
              </g>

              {/* Option 3: Bathroom representation (Right) */}
              <g transform="translate(68, 15)">
                <rect x="0" y="0" width="26" height="60" rx="3" fill="#EBD8FF" stroke="#4A3E3D" strokeWidth="1.5" />
                {/* Door handle */}
                <circle cx="6" cy="30" r="2" fill="#FFC1D6" stroke="#4A3E3D" strokeWidth="1" />
                {/* Bubbles / drops indicator */}
                <circle cx="20" cy="15" r="2.5" fill="white" opacity="0.8" />
                <circle cx="16" cy="22" r="1.5" fill="white" opacity="0.8" />
                <text x="13" y="-6" fontSize="5" fontWeight="bold" fill="#4A3E3D" textAnchor="middle">③ 욕실</text>
              </g>
            </svg>
          )}
        </div>

        {/* Global Control Button: Restart */}
        <button
          onClick={() => {
            sound.playClick();
            if (window.confirm("정말로 처음부터 다시 시작하시겠습니까? 현재까지의 진행 상황이 지워집니다.")) {
              onRestart();
            }
          }}
          className="mt-4 text-xs font-semibold text-slate-400 hover:text-cat-coral flex items-center gap-1 hover:underline mx-auto md:mx-0 cursor-pointer self-start"
        >
          <RefreshCw size={12} />
          <span>게임 다시 시작</span>
        </button>
      </div>

      {/* RIGHT: Active Question Container */}
      <div className="w-full md:w-[55%] p-6 flex flex-col justify-between">
        <div className="flex-1">
          {/* Question Title */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-cat-pastel-purple bg-cat-lilac/30 px-3 py-1 rounded-full border border-cat-lilac">
              {stage.id === GameState.BEDROOM_1 || stage.id === GameState.BEDROOM_2 ? "침실 퀴즈" : `${stage.name} 퀴즈`}
            </span>
            
            {/* Hint Trigger Button */}
            <button
              id="hint-btn"
              onClick={() => {
                sound.playClick();
                setShowHint(!showHint);
              }}
              className="text-xs font-bold text-cat-coral bg-cat-light-pink hover:bg-cat-pastel-pink/30 px-3 py-1 rounded-full border border-cat-pastel-pink flex items-center gap-1 cursor-pointer transition-colors"
            >
              <HelpCircle size={13} />
              <span>힌트 보기</span>
            </button>
          </div>

          {/* Animated Hint Speech bubble */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mb-4"
              >
                <div className="bg-cat-cream border border-cat-coral/40 p-4 rounded-2xl text-xs sm:text-sm text-slate-600 leading-relaxed relative">
                  {/* Speech bubble pointer */}
                  <div className="absolute right-6 -top-2 w-4 h-4 bg-cat-cream border-t border-l border-cat-coral/40 transform rotate-45"></div>
                  <p className="font-semibold text-cat-coral mb-1">💡 힌트 요정의 도움:</p>
                  <p>{stage.hint}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Core Interactive Puzzle Forms */}
          <motion.div
            animate={shakeTrigger ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            {/* Stage 1: Math Equation (Number Password) */}
            {stage.id === GameState.LIVING_ROOM && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  💡 금고 옆 종이에 적힌 비밀 숫자는 무엇일까요?
                </label>
                <div className="bg-cat-cream border-2 border-dashed border-cat-pastel-pink p-5 rounded-2xl text-center mb-3">
                  <span className="font-mono text-3xl font-bold tracking-widest text-slate-800">
                    2 + 3 × 2 = ?
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    id="stage1-input"
                    type="number"
                    value={numInput}
                    onChange={(e) => {
                      setNumInput(e.target.value);
                      setIsCorrect(null);
                      setErrorMessage("");
                    }}
                    disabled={isCorrect === true}
                    placeholder="정답 숫자를 입력해 주세요"
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-cat-coral outline-none font-mono text-lg font-bold text-center"
                    required
                  />
                  <button
                    id="stage1-submit"
                    type="submit"
                    disabled={isCorrect === true}
                    className="px-6 py-3 bg-cat-coral hover:bg-cat-pastel-pink text-white rounded-xl font-display font-bold shadow-md cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                  >
                    확인
                  </button>
                </div>
              </form>
            )}

            {/* Stage 2: Multiple Choice (What does the cat like?) */}
            {stage.id === GameState.KITCHEN && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  🍲 고양이가 가장 좋아하는 촉촉한 보양식은 무엇일까요?
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { id: 1, text: "① 맛있는 물고기 (생선) 🐟", color: "hover:bg-cat-light-pink border-cat-pastel-pink" },
                    { id: 2, text: "② 아삭아삭 나무 연필 ✏️", color: "hover:bg-slate-100 border-slate-200" },
                    { id: 3, text: "③ 단단하고 가죽 냄새 나는 신발 👞", color: "hover:bg-slate-100 border-slate-200" }
                  ].map((choice) => (
                    <button
                      key={choice.id}
                      id={`stage2-choice-${choice.id}`}
                      type="button"
                      disabled={isCorrect === true}
                      onClick={() => {
                        sound.playClick();
                        setSelectedChoice(choice.id);
                        setIsCorrect(null);
                        setErrorMessage("");
                      }}
                      className={`w-full p-3.5 text-left rounded-2xl border-2 font-medium text-sm sm:text-base cursor-pointer transition-all flex items-center justify-between ${
                        selectedChoice === choice.id
                          ? "bg-cat-light-pink border-cat-coral text-cat-coral ring-2 ring-cat-pastel-pink font-bold"
                          : "bg-white text-slate-700"
                      } ${choice.color}`}
                    >
                      <span>{choice.text}</span>
                      {selectedChoice === choice.id && (
                        <span className="w-2.5 h-2.5 bg-cat-coral rounded-full animate-pulse"></span>
                      )}
                    </button>
                  ))}
                </div>
                <button
                  id="stage2-submit"
                  type="submit"
                  disabled={isCorrect === true || selectedChoice === null}
                  className="w-full mt-4 py-3 bg-cat-coral hover:bg-cat-pastel-pink text-white rounded-2xl font-display font-bold shadow-md cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
                >
                  맛있는 식사 대접하기
                </button>
              </form>
            )}

            {/* Stage 3: Morning Routine Sequencing */}
            {stage.id === GameState.BEDROOM_1 && (
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  ☀️ 알람시계를 끄려면 아침 일과의 올바른 순서를 조립하세요!
                </label>
                <p className="text-xs text-slate-400 mb-2">
                  * 아래의 일과 카드를 알맞은 아침의 시간 순서대로 클릭하여 배열하세요.
                </p>

                {/* Slots Area */}
                <div className="bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl min-h-[90px] flex items-center justify-center gap-2 flex-wrap">
                  {selectedSequence.length === 0 ? (
                    <span className="text-xs text-slate-400 font-medium">카드를 클릭해 시간표를 채우세요!</span>
                  ) : (
                    selectedSequence.map((card, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        {idx > 0 && <span className="text-cat-coral font-bold text-sm">➡️</span>}
                        <motion.button
                          layoutId={`card-${card}`}
                          id={`selected-card-${idx}`}
                          disabled={isCorrect === true}
                          onClick={() => handleCardClick(card)}
                          className="px-4 py-2.5 bg-cat-light-pink border-2 border-cat-coral text-cat-coral rounded-xl font-bold text-sm shadow-sm cursor-pointer hover:bg-white transition-colors"
                        >
                          {card}
                        </motion.button>
                      </div>
                    ))
                  )}
                </div>

                {/* Available Cards Row */}
                <div className="flex justify-center gap-2 pt-2">
                  {availableCards.map((card) => (
                    <motion.button
                      layoutId={`card-${card}`}
                      key={card}
                      id={`avail-card-${card}`}
                      disabled={isCorrect === true}
                      onClick={() => handleCardClick(card)}
                      className="px-4 py-2.5 bg-white border-2 border-slate-200 text-slate-700 hover:border-cat-pastel-pink rounded-xl font-medium text-sm shadow-sm cursor-pointer hover:-translate-y-0.5 transition-all"
                    >
                      {card}
                    </motion.button>
                  ))}
                </div>

                {/* Confirm/Reset buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    id="stage3-reset"
                    type="button"
                    disabled={isCorrect === true || selectedSequence.length === 0}
                    onClick={handleSequenceReset}
                    className="flex-1 py-3 border-2 border-slate-200 text-slate-500 hover:bg-slate-50 rounded-2xl text-sm font-semibold cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    초기화
                  </button>
                  <button
                    id="stage3-submit"
                    type="button"
                    disabled={isCorrect === true || selectedSequence.length < 3}
                    onClick={handleSubmit}
                    className="flex-[2] py-3 bg-cat-coral hover:bg-cat-pastel-pink text-white rounded-2xl font-display font-bold shadow-md cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
                  >
                    일과 시계 태엽 돌리기
                  </button>
                </div>
              </div>
            )}

            {/* Stage 4: Word Puzzle ("고양이 울음소리는?") */}
            {stage.id === GameState.BEDROOM_2 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  📖 귀여운 글씨로 적혀있네요: "고양이의 울음소리는?"
                </label>
                <div className="flex gap-2">
                  <input
                    id="stage4-input"
                    type="text"
                    value={wordInput}
                    onChange={(e) => {
                      setWordInput(e.target.value);
                      setIsCorrect(null);
                      setErrorMessage("");
                    }}
                    disabled={isCorrect === true}
                    placeholder="암호(한글 두 글자)를 적으세요"
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-cat-coral outline-none text-base font-bold text-center"
                    required
                    maxLength={10}
                  />
                  <button
                    id="stage4-submit"
                    type="submit"
                    disabled={isCorrect === true}
                    className="px-6 py-3 bg-cat-coral hover:bg-cat-pastel-pink text-white rounded-xl font-display font-bold shadow-md cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                  >
                    일기장 열기
                  </button>
                </div>
              </form>
            )}

            {/* Stage 5: Warehouse Location Choices (Direct Ending trigger) */}
            {stage.id === GameState.WAREHOUSE && (
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  🔍 먼지 쌓인 가구들 중, 고양이 코코가 숨어있을 만한 한 곳을 클릭해 보세요!
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    id="stage5-choice-1"
                    onClick={() => handleWarehouseChoice(1)}
                    className="w-full p-4 text-left rounded-2xl border-2 border-cat-pastel-pink bg-cat-light-pink hover:bg-cat-pastel-pink/40 text-slate-800 font-bold text-sm sm:text-base cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-white text-cat-coral flex items-center justify-center text-xs font-bold shadow-sm">1</span>
                      <span>① 따뜻하고 구석진 침대 밑 살펴보기</span>
                    </span>
                    <ArrowRight size={16} className="text-cat-coral group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id="stage5-choice-2"
                    onClick={() => handleWarehouseChoice(2)}
                    className="w-full p-4 text-left rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm sm:text-base cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold shadow-sm">2</span>
                      <span>② 음식 냄새가 솔솔 풍기는 냉장고 안 들여다보기</span>
                    </span>
                    <ArrowRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id="stage5-choice-3"
                    onClick={() => handleWarehouseChoice(3)}
                    className="w-full p-4 text-left rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm sm:text-base cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold shadow-sm">3</span>
                      <span>③ 촉촉하고 물 소리가 들리는 욕실 안 살펴보기</span>
                    </span>
                    <ArrowRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* FEEDBACK STATUS PANEL (Except Stage 5 which navigates directly) */}
        {stage.id !== GameState.WAREHOUSE && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            {isCorrect === true ? (
              /* Success Frame */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={32} className="text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-green-800 text-sm">정답을 맞혔습니다! 🎉</h4>
                    <p className="text-green-600 text-xs mt-0.5">딸깍! 방의 비밀 기계가 소리를 내며 잠금장치가 풀렸습니다!</p>
                  </div>
                </div>
                <button
                  id="proceed-next-stage-btn"
                  onClick={handleProceed}
                  className="w-full sm:w-auto px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-display rounded-xl text-sm font-bold shadow-sm cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <span>다음 방으로</span>
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            ) : isCorrect === false ? (
              /* Error Frame */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3"
              >
                <XCircle size={24} className="text-red-500 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-bold text-red-800 text-sm">아차! 정답이 아닙니다.</h4>
                  <p className="text-red-600 text-xs mt-0.5">{errorMessage || "단서를 바탕으로 다시 차분히 입력해보세요!"}</p>
                </div>
              </motion.div>
            ) : (
              /* Unsubmitted Prompt state */
              <div className="bg-slate-50 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-slate-500 border border-slate-100">
                <AlertCircle size={14} className="text-slate-400 shrink-0" />
                <span>방에 숨겨진 단서를 조합하여 문제를 해결하면 다음 방문을 열 수 있는 열쇠가 생깁니다.</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
