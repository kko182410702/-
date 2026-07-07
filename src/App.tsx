/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { GameState, STAGES_FLOW, StageInfo } from "./types";
import { sound } from "./components/SoundEffects";
import SoundToggle from "./components/SoundToggle";
import StartScreen from "./components/StartScreen";
import ProgressBar from "./components/ProgressBar";
import GameStage from "./components/GameStage";
import EndingScreen from "./components/EndingScreen";

export default function App() {
  const [currentStage, setCurrentStage] = useState<GameState>(GameState.START);
  const [badEndingType, setBadEndingType] = useState<"fridge" | "bathroom" | "default">("default");

  // Get active stage metadata (if in puzzle mode)
  const activeStageInfo = STAGES_FLOW.find((s) => s.id === currentStage);

  const handleStartGame = () => {
    setCurrentStage(GameState.LIVING_ROOM);
  };

  const handleNextStage = (nextState: GameState, badType?: "fridge" | "bathroom" | "default") => {
    if (badType) {
      setBadEndingType(badType);
    }
    setCurrentStage(nextState);
  };

  const handleRestart = () => {
    setCurrentStage(GameState.START);
    setBadEndingType("default");
  };

  // Determine if we are in one of the active gameplay rooms (stages 1-5)
  const isGameplayActive =
    currentStage !== GameState.START &&
    currentStage !== GameState.ENDING_GOOD &&
    currentStage !== GameState.ENDING_BAD;

  return (
    <div className="min-h-screen cat-pattern-bg flex flex-col justify-between selection:bg-cat-pastel-pink selection:text-white font-sans">
      
      {/* Top Navigation Bar */}
      <header className="bg-white border-b-2 border-cat-light-pink py-4 px-6 sticky top-0 z-50 shadow-sm flex items-center justify-between">
        <div 
          onClick={handleRestart}
          className="flex items-center gap-2.5 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform select-none"
        >
          {/* Cute Cat Mini Logo */}
          <div className="w-10 h-10 rounded-2xl bg-cat-light-pink border-2 border-cat-pastel-pink flex items-center justify-center relative shadow-sm">
            <span className="text-xl animate-bounce">🐱</span>
            {/* Sleeping zZZ */}
            <span className="absolute -top-1 -right-1 text-[8px] font-bold text-cat-coral animate-pulse">zZ</span>
          </div>
          <div>
            <h1 className="font-display text-lg sm:text-xl text-cat-coral tracking-tight">
              잃어버린 고양이를 찾아라!
            </h1>
            <p className="text-[10px] text-slate-400 font-bold tracking-wide">
              힐링 어드벤처 방탈출 게임
            </p>
          </div>
        </div>

        {/* Audio Controls */}
        <SoundToggle />
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col justify-center">
        
        {/* Render Progress tracker during active room gameplay */}
        {isGameplayActive && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ProgressBar currentStageId={currentStage} />
          </motion.div>
        )}

        {/* Transition-wrapped Core Screen Router */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full"
          >
            {currentStage === GameState.START && (
              <StartScreen onStart={handleStartGame} />
            )}

            {isGameplayActive && activeStageInfo && (
              <GameStage
                stage={activeStageInfo}
                onNextStage={handleNextStage}
                onRestart={handleRestart}
              />
            )}

            {currentStage === GameState.ENDING_GOOD && (
              <EndingScreen
                isGoodEnding={true}
                onRestart={handleRestart}
              />
            )}

            {currentStage === GameState.ENDING_BAD && (
              <EndingScreen
                isGoodEnding={false}
                badEndingType={badEndingType}
                onRestart={handleRestart}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Details */}
      <footer className="bg-white border-t border-cat-light-pink py-4 text-center text-xs text-slate-400 font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 select-none">
        <span className="flex items-center gap-1">
          <span>제작:</span>
          <span className="text-cat-coral">귀여운 코코 방탈출 클럽</span>
          <Heart size={10} className="fill-current text-red-400 animate-beat inline" />
        </span>
        <span className="hidden sm:inline">|</span>
        <span>© 잃어버린 고양이를 찾아라! All Rights Reserved.</span>
      </footer>

    </div>
  );
}
