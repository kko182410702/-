/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getMuted, setMuted, sound } from "./SoundEffects";

export default function SoundToggle() {
  const [muted, setMutedState] = useState(getMuted());

  useEffect(() => {
    setMutedState(getMuted());
  }, []);

  const handleToggle = () => {
    const nextState = !muted;
    setMuted(nextState);
    setMutedState(nextState);
    if (!nextState) {
      sound.playClick();
      // Try playing a quick meow to confirm unmute
      setTimeout(() => sound.playMeow(), 150);
    }
  };

  return (
    <button
      id="sound-toggle-btn"
      onClick={handleToggle}
      className="p-3 rounded-full bg-white border-2 border-cat-pastel-pink text-cat-coral shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center gap-1.5 font-sans text-sm font-semibold"
      title={muted ? "소리 켜기" : "소리 끄기"}
    >
      {muted ? (
        <>
          <VolumeX size={18} className="animate-pulse" />
          <span className="hidden sm:inline text-xs text-slate-400">무음</span>
        </>
      ) : (
        <>
          <Volume2 size={18} />
          <span className="hidden sm:inline text-xs text-cat-coral">효과음</span>
        </>
      )}
    </button>
  );
}
