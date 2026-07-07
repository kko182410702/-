/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Play, Heart } from "lucide-react";
import { sound } from "./SoundEffects";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const handleStart = () => {
    sound.playClick();
    sound.playMeow();
    onStart();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8 text-center px-4">
      {/* Animated Greeting Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 flex items-center justify-center gap-2 bg-cat-light-pink text-cat-coral px-4 py-2 rounded-full border border-cat-pastel-pink text-sm font-semibold tracking-wider shadow-sm"
      >
        <Heart size={14} className="fill-current animate-beat text-cat-coral" />
        <span>귀여운 힐링 방탈출 게임</span>
        <Heart size={14} className="fill-current animate-beat text-cat-coral" />
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-display text-4xl sm:text-5xl md:text-6xl text-cat-coral tracking-tight leading-tight drop-shadow-sm mb-6"
      >
        잃어버린 고양이를 찾아라!
      </motion.h1>

      {/* Interactive Cute Cat Vector Drawing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
        whileHover={{ scale: 1.06, rotate: 1 }}
        whileTap={{ scale: 0.96 }}
        className="relative w-64 h-64 mb-6 group cursor-pointer flex items-center justify-center"
        onClick={() => sound.playMeow()}
      >
        {/* Glowing Ambient Pastel Background (Lilac & Lavender & Light Pink) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cat-lilac via-cat-light-pink to-cat-lavender opacity-30 rounded-full blur-2xl group-hover:opacity-40 transition-opacity duration-300"></div>

        <svg viewBox="0 0 200 200" className="w-56 h-56 relative z-10 drop-shadow-md">
          {/* Subtle Lilac/Lavender Background Decorative Circles */}
          <ellipse cx="100" cy="115" rx="72" ry="52" fill="#EBD8FF" opacity="0.35" className="animate-pulse" />
          <circle cx="45" cy="85" r="22" fill="#DCC6FF" opacity="0.3" />
          <circle cx="155" cy="85" r="22" fill="#FFE6F0" opacity="0.5" />

          {/* Sparkles / Magic particles in Lilac & Lavender & Light Pink */}
          <g className="animate-bounce" style={{ animationDuration: '3s' }}>
            {/* Light Pink Sparkle */}
            <path d="M 32,58 L 35,63 L 40,64 L 35,65 L 32,70 L 29,65 L 24,64 L 29,63 Z" fill="#FFC1D6" />
            {/* Lilac Sparkle */}
            <path d="M 168,52 L 170,57 L 175,58 L 170,59 L 168,64 L 166,59 L 161,58 L 166,57 Z" fill="#BCA0FF" />
            {/* Lavender Sparkle */}
            <path d="M 158,154 L 160,157 L 163,158 L 160,159 L 158,162 L 156,159 L 153,158 L 156,157 Z" fill="#DCC6FF" />
          </g>

          {/* White Fluffy Cat Ears */}
          {/* Left Ear - Outer white, Inner soft pastel pink (#FFE6F0) */}
          <path
            d="M 46,88 Q 28,30 66,46 Z"
            fill="white"
            stroke="#4A3E3D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M 49,80 Q 36,42 61,53 Z" fill="#FFE6F0" />

          {/* Right Ear - Outer white, Inner soft pastel pink (#FFE6F0) */}
          <path
            d="M 154,88 Q 172,30 134,46 Z"
            fill="white"
            stroke="#4A3E3D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M 151,80 Q 164,42 139,53 Z" fill="#FFE6F0" />

          {/* Round, Fluffy White Cat Face */}
          <ellipse cx="100" cy="105" rx="66" ry="54" fill="white" stroke="#4A3E3D" strokeWidth="2.5" />

          {/* Big, Bright Sparkling Eyes */}
          {/* Left Eye */}
          <g>
            <circle cx="68" cy="94" r="10" fill="#4A3E3D" />
            {/* Sparkling reflections */}
            <circle cx="65" cy="90" r="3.5" fill="white" />
            <circle cx="71" cy="97" r="1.5" fill="white" />
          </g>

          {/* Right Eye */}
          <g>
            <circle cx="132" cy="94" r="10" fill="#4A3E3D" />
            {/* Sparkling reflections */}
            <circle cx="129" cy="90" r="3.5" fill="white" />
            <circle cx="135" cy="97" r="1.5" fill="white" />
          </g>

          {/* Soft Pastel Pink Cheek Blush (볼터치 - #FFC1D6) */}
          <ellipse cx="54" cy="112" rx="12" ry="7" fill="#FFC1D6" opacity="0.85" />
          <ellipse cx="146" cy="112" rx="12" ry="7" fill="#FFC1D6" opacity="0.85" />

          {/* Smiling Bright Face Details */}
          {/* Nose - Cute tiny pink triangle */}
          <polygon points="98,103 102,103 100,106" fill="#FFB6C1" stroke="#4A3E3D" strokeWidth="1" />

          {/* Brightly Smiling Open Mouth */}
          <path
            d="M 91,108 Q 96,113 100,109 Q 104,113 109,108"
            fill="none"
            stroke="#4A3E3D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Cute red/pink tongue peeking out */}
          <path
            d="M 96,110 Q 100,116 104,110 Z"
            fill="#FFB6C1"
            stroke="#4A3E3D"
            strokeWidth="1.2"
          />

          {/* Whiskers */}
          <line x1="36" y1="106" x2="20" y2="103" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="112" x2="18" y2="112" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="118" x2="20" y2="121" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />

          <line x1="164" y1="106" x2="180" y2="103" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />
          <line x1="164" y1="112" x2="182" y2="112" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />
          <line x1="164" y1="118" x2="180" y2="121" stroke="#4A3E3D" strokeWidth="2" strokeLinecap="round" />

          {/* Fluffy White Paws */}
          <circle cx="82" cy="148" r="10.5" fill="white" stroke="#4A3E3D" strokeWidth="2" />
          <circle cx="118" cy="148" r="10.5" fill="white" stroke="#4A3E3D" strokeWidth="2" />
          <path d="M 78,146 Q 82,141 86,146" fill="none" stroke="#4A3E3D" strokeWidth="1" />
          <path d="M 114,146 Q 118,141 122,146" fill="none" stroke="#4A3E3D" strokeWidth="1" />
        </svg>

        {/* Floating Speech Bubble - "야옹~" (Lilac themed) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="absolute -top-3 right-6 bg-cat-lavender text-slate-800 px-3.5 py-1.5 rounded-full text-xs font-bold border-2 border-white shadow-md font-display flex items-center gap-1 select-none"
        >
          <span>야옹~💖</span>
        </motion.div>
      </motion.div>

      {/* Description Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-md bg-white p-6 rounded-2xl border-2 border-cat-light-pink shadow-md text-slate-600 mb-8 leading-relaxed"
      >
        <p className="mb-3 text-base font-medium">
          "외출하고 돌아왔더니 우리 집 귀염둥이 아기 고양이{" "}
          <span className="text-cat-coral font-bold font-display">코코</span>가
          감쪽같이 사라졌어요!"
        </p>
        <p className="text-sm">
          굳게 닫힌 거실, 주방, 침실, 창고 곳곳에 숨겨진 힌트와 퀴즈를 풀고
          무사히 코코를 품에 안아 주세요. 문 너머에서 코코의 가느다란 울음소리가
          들립니다!
        </p>
      </motion.div>

      {/* Play Button */}
      <motion.button
        id="start-game-btn"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, delay: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStart}
        className="px-8 py-4 bg-cat-coral hover:bg-cat-pastel-pink text-white font-display text-xl rounded-full border-3 border-white shadow-lg cursor-pointer flex items-center justify-center gap-2 group transition-colors duration-200"
      >
        <Play size={20} className="fill-current group-hover:translate-x-0.5 transition-transform" />
        <span>방탈출 시작하기!</span>
      </motion.button>
    </div>
  );
}
