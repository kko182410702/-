/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GameState, STAGES_FLOW, StageInfo } from "../types";

interface ProgressBarProps {
  currentStageId: GameState;
}

// Custom Cute SVG Cat Paw Print Component
export function PawPrintIcon({ className = "w-6 h-6", active = false, completed = false }) {
  const padColor = completed
    ? "fill-cat-coral"
    : active
    ? "fill-cat-pastel-pink text-cat-coral"
    : "fill-slate-300 text-slate-400";
  
  const strokeColor = completed ? "stroke-cat-coral" : active ? "stroke-cat-coral" : "stroke-transparent";

  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} transition-all duration-500`}
    >
      {/* Main pad */}
      <ellipse
        cx="12"
        cy="15"
        rx="5.5"
        ry="4.5"
        className={`${padColor} ${strokeColor}`}
        strokeWidth="1"
      />
      {/* Toes */}
      <circle cx="5.5" cy="10" r="2.2" className={`${padColor} ${strokeColor}`} strokeWidth="1" />
      <circle cx="9.8" cy="6.5" r="2.2" className={`${padColor} ${strokeColor}`} strokeWidth="1" />
      <circle cx="14.2" cy="6.5" r="2.2" className={`${padColor} ${strokeColor}`} strokeWidth="1" />
      <circle cx="18.5" cy="10" r="2.2" className={`${padColor} ${strokeColor}`} strokeWidth="1" />
    </svg>
  );
}

export default function ProgressBar({ currentStageId }: ProgressBarProps) {
  // Get current index in the stage list
  const currentIdx = STAGES_FLOW.findIndex((s) => s.id === currentStageId);

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-3 bg-white border-2 border-cat-light-pink rounded-2xl shadow-sm mb-6 relative overflow-hidden">
      {/* Background soft design accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-cat-ivory-pink rounded-full -mr-8 -mt-8 opacity-40"></div>

      {/* Steps Row */}
      <div className="flex items-center justify-between relative z-10">
        {STAGES_FLOW.map((stage, idx) => {
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;
          
          return (
            <div key={stage.id} className="flex-1 flex flex-col items-center relative">
              {/* Connector Line (except first item) */}
              {idx > 0 && (
                <div
                  className="absolute right-[50%] left-[-50%] top-4 h-1 -translate-y-1/2 transition-all duration-700"
                  style={{
                    backgroundColor: idx <= currentIdx ? "#FFB6C1" : "#E2E8F0",
                  }}
                />
              )}

              {/* Paw Icon */}
              <div className="relative z-10 group">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "bg-cat-light-pink ring-4 ring-cat-pastel-pink scale-110"
                      : isCompleted
                      ? "bg-white border-2 border-cat-coral scale-100 shadow-sm"
                      : "bg-slate-50 border-2 border-slate-200"
                  }`}
                >
                  <PawPrintIcon
                    className="w-7 h-7"
                    active={isActive}
                    completed={isCompleted}
                  />
                </div>

                {/* Step tooltip */}
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-cat-coral opacity-0 group-hover:opacity-100 transition-opacity bg-cat-light-pink px-1.5 py-0.5 rounded border border-cat-pastel-pink pointer-events-none">
                  {stage.name}
                </span>
              </div>

              {/* Stage label */}
              <span
                className={`mt-1.5 text-xs font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-cat-coral scale-105"
                    : isCompleted
                    ? "text-slate-500"
                    : "text-slate-400"
                }`}
              >
                {stage.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
