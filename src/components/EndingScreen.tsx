/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { motion } from "motion/react";
import { RotateCcw, Heart, AlertTriangle, Sparkles, Moon, HelpCircle } from "lucide-react";
import { sound } from "./SoundEffects";

interface EndingScreenProps {
  isGoodEnding: boolean;
  badEndingType?: "fridge" | "bathroom" | "default";
  onRestart: () => void;
}

export default function EndingScreen({ isGoodEnding, badEndingType = "default", onRestart }: EndingScreenProps) {
  useEffect(() => {
    if (isGoodEnding) {
      sound.playVictory();
    } else {
      sound.playWrong();
    }
  }, [isGoodEnding]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8 text-center px-4 max-w-2xl mx-auto">
      {isGoodEnding ? (
        /* ================= GOOD ENDING ================= */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-3xl border-3 border-cat-pastel-pink shadow-xl w-full relative overflow-hidden"
        >
          {/* Confetti decoration circles */}
          <div className="absolute top-4 left-4 w-12 h-12 bg-cat-light-pink rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-6 right-8 w-16 h-16 bg-cat-lavender rounded-full opacity-20 animate-pulse"></div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-1.5 bg-cat-light-pink text-cat-coral px-4 py-1.5 rounded-full text-sm font-bold border border-cat-pastel-pink"
          >
            <Sparkles size={14} className="animate-spin" />
            <span>탈출 성공! 해피 엔딩</span>
            <Sparkles size={14} className="animate-spin" />
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl text-cat-coral mb-6">
            찾았다, 내 동생 코코! 🎉
          </h2>

          {/* Happy Cat Vector Drawing */}
          <div className="relative w-44 h-44 mx-auto mb-6 group cursor-pointer" onClick={() => sound.playMeow()}>
            {/* Wiggling Ears */}
            <motion.div
              animate={{ rotate: [-12, -8, -12] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute top-2 left-5 w-10 h-10 bg-cat-pastel-pink rounded-tl-full border-2 border-slate-700 origin-bottom-right"
            >
              <div className="absolute top-2 left-2 w-5 h-5 bg-cat-light-pink rounded-tl-full"></div>
            </motion.div>
            <motion.div
              animate={{ rotate: [12, 8, 12] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
              className="absolute top-2 right-5 w-10 h-10 bg-cat-pastel-pink rounded-tr-full border-2 border-slate-700 origin-bottom-left"
            >
              <div className="absolute top-2 right-2 w-5 h-5 bg-cat-light-pink rounded-tr-full"></div>
            </motion.div>

            {/* Cat Body */}
            <div className="absolute top-8 left-3 w-38 h-30 bg-white rounded-full border-2 border-slate-700 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
              {/* Smiling Eyes */}
              <div className="flex justify-around w-20 mb-3 z-10">
                <span className="text-xl font-bold font-mono text-slate-700">^</span>
                <span className="text-xl font-bold font-mono text-slate-700">^</span>
              </div>
              {/* Heart nose */}
              <Heart size={10} className="fill-cat-coral text-cat-coral -mt-1 mb-1 z-10 animate-pulse" />
              {/* Cute W mouth */}
              <div className="w-6 h-2 flex justify-center items-center z-10">
                <span className="text-slate-600 text-sm font-bold font-mono">ω</span>
              </div>

              {/* Rosy blush */}
              <div className="absolute left-6 top-16 w-4 h-2 bg-red-300 rounded-full blur-[0.5px]"></div>
              <div className="absolute right-6 top-16 w-4 h-2 bg-red-300 rounded-full blur-[0.5px]"></div>
            </div>

            {/* Cat Paws holding a fish */}
            <div className="absolute bottom-2 left-12 w-20 h-8 bg-cat-light-pink rounded-full border-2 border-slate-700 z-15 flex items-center justify-center gap-1">
              <span className="text-[10px] font-bold text-cat-coral">🐟 맛난 물고기</span>
            </div>

            {/* Hearts floating */}
            <motion.div
              animate={{ y: [0, -15, 0], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
              className="absolute top-0 right-1 text-red-400"
            >
              ❤️
            </motion.div>
            <motion.div
              animate={{ y: [0, -20, 0], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.8, ease: "easeOut" }}
              className="absolute top-4 left-0 text-pink-400"
            >
              💖
            </motion.div>
          </div>

          <div className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 bg-cat-cream p-5 rounded-2xl border border-cat-pastel-pink">
            <p className="mb-3 font-medium">
              "침대 밑을 살그머니 들여다보니, 먼지투성이가 된 코코가 동그란 눈으로 쳐다보고 있었어요!"
            </p>
            <p className="text-slate-500 text-xs sm:text-sm">
              우리를 보자마자 코코는 <span className="text-cat-coral font-bold">"야옹~"</span> 하고 반갑게 울며 품 안으로 쏙 날아들었습니다. 
              거실 수식 수수께끼부터 침실 일기장 자물쇠까지, 여러분이 지혜롭게 해결해 준 덕분에 코코와 다시 따뜻하고 평화로운 하루를 보낼 수 있게 되었답니다. 
              코코를 무사히 찾아주셔서 진심으로 고마워요!
            </p>
          </div>

          <button
            id="restart-game-success"
            onClick={() => {
              sound.playClick();
              onRestart();
            }}
            className="px-8 py-3.5 bg-cat-coral hover:bg-cat-pastel-pink text-white font-display text-lg rounded-full border-2 border-white shadow-md hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2 mx-auto cursor-pointer"
          >
            <RotateCcw size={18} />
            <span>처음부터 다시 하기</span>
          </button>
        </motion.div>
      ) : (
        /* ================= BAD ENDING ================= */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-3xl border-3 border-cat-pale-gray shadow-xl w-full relative overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-1.5 bg-slate-100 text-slate-500 px-4 py-1.5 rounded-full text-sm font-bold border border-slate-200"
          >
            <AlertTriangle size={14} className="text-amber-500" />
            <span>탈출 실패... 아쉬운 엔딩</span>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl text-slate-700 mb-6">
            어라? 고양이가 없어요! 😢
          </h2>

          {/* Sad/Shivering Cat Drawing */}
          <div className="relative w-44 h-44 mx-auto mb-6">
            {/* Drooping Ears */}
            <div className="absolute top-4 left-6 w-10 h-10 bg-slate-300 rounded-tl-full border-2 border-slate-700 rotate-12">
              <div className="absolute top-2 left-2 w-5 h-5 bg-slate-200 rounded-tl-full"></div>
            </div>
            <div className="absolute top-4 right-6 w-10 h-10 bg-slate-300 rounded-tr-full border-2 border-slate-700 -rotate-12">
              <div className="absolute top-2 right-2 w-5 h-5 bg-slate-200 rounded-tr-full"></div>
            </div>

            {/* Cat Body */}
            <motion.div
              animate={{ x: [-1, 1, -1, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.15 }}
              className="absolute top-10 left-3 w-38 h-30 bg-slate-100 rounded-full border-2 border-slate-700 shadow-sm flex flex-col items-center justify-center relative overflow-hidden"
            >
              {/* Crying eyes */}
              <div className="flex justify-around w-20 mb-3 z-10">
                <span className="text-xl font-bold font-mono text-slate-500">T</span>
                <span className="text-xl font-bold font-mono text-slate-500">T</span>
              </div>
              <div className="w-3 h-2 bg-slate-500 rounded-full mb-1 z-10"></div>
              <div className="w-6 h-2 flex justify-center items-center z-10">
                <span className="text-slate-500 text-sm font-bold font-mono">⁔</span>
              </div>

              {/* Pale cheeks */}
              <div className="absolute left-6 top-16 w-4 h-2 bg-blue-100 rounded-full"></div>
              <div className="absolute right-6 top-16 w-4 h-2 bg-blue-100 rounded-full"></div>
            </motion.div>

            {/* Raindrops / Question Marks */}
            <div className="absolute top-0 right-2 text-blue-300 animate-bounce">💧</div>
            <div className="absolute top-4 left-1 text-blue-300 animate-bounce delay-300">💧</div>
          </div>

          <div className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            {badEndingType === "fridge" ? (
              <>
                <p className="mb-3 font-semibold text-slate-700">
                  "차가운 냉장고 문을 활짝 열어보았습니다..."
                </p>
                <p className="text-slate-500 text-xs sm:text-sm">
                  하지만 차갑고 투명한 냉장고 안에는 어제 먹다 남은 꽁꽁 얼어붙은 초코 푸딩뿐이었습니다. 
                  우리가 추운 공기를 들이마시며 훌쩍이는 사이, 고양이 코코는 갑작스러운 냉장고 문 열리는 소리와 
                  찬바람에 깜짝 놀라 아예 창문 틈새로 집을 나가 버린 모양입니다... 감기에 걸린 우리는 눈물을 흘렸습니다.
                </p>
              </>
            ) : badEndingType === "bathroom" ? (
              <>
                <p className="mb-3 font-semibold text-slate-700">
                  "습기가 찬 어두운 욕실 문을 밀고 들어가 보았습니다..."
                </p>
                <p className="text-slate-500 text-xs sm:text-sm">
                  아뿔사! 문을 열자마자 벽 선반 위에 위태롭게 얹혀있던 소나기식 샤워기가 툭 떨어지며 시원한 물줄기가 뿜어졌습니다! 
                  온몸이 흠뻑 젖어버렸고, 물을 끔찍하게 싫어하는 겁쟁이 코코는 욕실에서 쏟아지는 물소리에 
                  심장이 철렁 내려앉아 멀리 멀리 도망가 버렸습니다... 욕망의 샴푸 냄새만 가득한 채 고양이를 잃어버렸습니다.
                </p>
              </>
            ) : (
              <>
                <p className="mb-3 font-semibold text-slate-700">
                  "그곳에는 먼지만 가득할 뿐 코코의 흔적은 없었습니다..."
                </p>
                <p className="text-slate-500 text-xs sm:text-sm">
                  잘못된 곳을 한참 동안 두드리며 해매는 바람에, 지쳐버린 아기 고양이 코코는 결국 슬퍼하며 숨어버렸거나 
                  열린 문틈으로 어디론가 떠난 것 같습니다. 다시 찬찬히 단서를 모아 고양이를 찾아봅시다!
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              id="restart-game-fail"
              onClick={() => {
                sound.playClick();
                onRestart();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white font-display text-base rounded-full shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <RotateCcw size={16} />
              <span>처음부터 다시 시도</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
