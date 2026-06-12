import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Settings, 
  Activity, 
  Layers, 
  Compass, 
  Target, 
  Database, 
  Cpu, 
  Terminal,
  Focus,
  Maximize2
} from 'lucide-react';

export default function PromptIllustration() {
  return (
    <div className="relative w-full h-[370px] lg:h-[430px] flex items-center justify-center select-none overflow-hidden rounded-[2.3rem] p-1 shadow-sm">
      {/* 1. Camera Viewfinder & Calibration Background Grid (Edge-to-edge container to eliminate whitespace) */}
      <div className="absolute inset-0 border border-slate-200/30 rounded-[2.2rem] overflow-hidden bg-white/75 shadow-[0_8px_32px_rgba(15,23,42,0.03)]">
        
        {/* Dense camera calibration grid system */}
        <div className="absolute inset-0 opacity-[0.28] pointer-events-none" 
          style={{ 
            backgroundImage: 'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
          }} 
        />
        
        {/* Rich background calibration paths and circles to fill space */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.18] pointer-events-none">
          <div className="w-[130%] h-px border-t border-dashed border-slate-400 transform rotate-[16deg]" />
          <div className="w-[130%] h-px border-t border-dashed border-slate-400 transform rotate-[-16deg]" />
          <div className="w-[130%] h-px border-t border-dashed border-slate-400 transform rotate-[90deg]" />
          {/* Concentric radar calibration circles */}
          <div className="absolute w-[160px] h-[160px] rounded-full border border-dashed border-slate-400/80" />
          <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-slate-400/50" />
          <div className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-slate-400/30" />
        </div>

        {/* Viewfinder corner brackets at absolute container boundaries */}
        <div className="absolute top-4 left-4 w-5 h-5 border-l-2 border-t-2 border-slate-400 rounded-tl" />
        <div className="absolute top-4 right-4 w-5 h-5 border-r-2 border-t-2 border-slate-400 rounded-tr" />
        <div className="absolute bottom-4 left-4 w-5 h-5 border-l-2 border-b-2 border-slate-400 rounded-bl" />
        <div className="absolute bottom-4 right-4 w-5 h-5 border-r-2 border-b-2 border-slate-400 rounded-br" />

        {/* Dynamic coordinate ticks on coordinates border */}
        <div className="absolute top-3.5 left-1/2 transform -translate-x-1/2 flex gap-8 text-[7px] font-mono text-slate-400/70 font-extrabold select-none whitespace-nowrap">
          <span>X_AXIS: 1920PX</span>
          <span>•</span>
          <span>ROI_CALIBRATION_STANDARD</span>
          <span>•</span>
          <span>Y_AXIS: 1080PX</span>
        </div>

        {/* Height dials left side */}
        <div className="absolute left-4 top-1/5 bottom-1/5 w-1 flex flex-col justify-between items-center opacity-50">
          {[...Array(8)].map((_, i) => (
            <span key={i} className={`w-1.5 h-px bg-slate-500 ${i % 2 === 0 ? 'w-3 h-[1.5px] bg-slate-650' : ''}`} />
          ))}
        </div>

        {/* Exposure slider right side */}
        <div className="absolute right-4 top-1/5 bottom-1/5 w-1.5 bg-slate-100 rounded-full flex flex-col justify-end items-center py-1 opacity-70">
          <motion.div 
            animate={{ y: [-25, 25, -25] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-xs"
          />
        </div>

        {/* Dynamic Connection Stream Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M 64 68 Q 110 68 180 130"
            fill="none"
            stroke="url(#blueGrad)"
            strokeWidth="1.5"
            strokeDasharray="4, 4"
            animate={{ strokeDashoffset: [-20, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
          <motion.path
            d="M 180 130 Q 240 180 290 230"
            fill="none"
            stroke="url(#emeraldGrad)"
            strokeWidth="1.5"
            strokeDasharray="4, 4"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <defs>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main Floating Contents Layer */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">

          {/* FIRST DECK OF FLOATING PANELS */}
          <div className="flex justify-between items-start w-full gap-2">
            
            {/* FLOATING ITEM 1: Template Selection Node (Left) */}
            <motion.div
              initial={{ x: -10, y: -5, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-slate-200/60 shadow-[0_4px_24px_rgba(15,23,42,0.05)] flex flex-col gap-1 w-32 text-[9px] text-slate-500 z-10"
            >
              <div className="flex items-center justify-between text-[7.5px] font-black text-slate-400 uppercase tracking-widest px-0.5 border-b border-slate-100 pb-1.5 mb-1.5">
                <span>识别微件库</span>
                <Compass className="w-3.5 h-3.5 text-blue-500 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div className="flex items-center gap-1.5 bg-blue-50/70 text-blue-600 rounded px-2 py-1.5 border border-blue-100/30 font-bold text-[8.5px]">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                指针温度计_PV
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 text-slate-450 text-[8px]">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200 animate-pulse" />
                数字电流屏_D
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 text-slate-450 text-[8px]">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                阀门开关状态_S
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 text-slate-400 text-[8px] opacity-70">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-150" />
                液位标尺管_LV
              </div>
            </motion.div>

          </div>

          {/* SECOND DECK: THE CENTRAL DIAL CALIBRATION MODULE (Larger, more visible) */}
          <div className="relative flex items-center justify-center py-2">
            
            {/* Background glowing halo beneath the gauge */}
            <div className="absolute w-32 h-32 bg-blue-500/8 rounded-full blur-2xl pointer-events-none" />

            {/* Central Round Meter Panel (Scaled UP from 112px to 132px) */}
            <div className="relative w-[132px] h-[132px] bg-white rounded-full border border-slate-200 shadow-[0_12px_36px_rgba(15,23,42,0.08)] flex flex-col items-center justify-center p-3 overflow-hidden z-10">
              
              {/* Inside dotted border and title */}
              <div className="absolute inset-1.5 border border-dashed border-slate-200 rounded-full" />
              <span className="text-[5.5px] font-extrabold text-slate-400 absolute top-2.5 font-mono tracking-widest select-none">
                METER CALIBRATION
              </span>

              {/* Central gauge meter and dial marks */}
              <div className="relative flex flex-col items-center justify-center w-full h-full gap-1.5 mt-2">
                
                {/* Pointer Instrument dial face (Scaled UP from 12 to 15) */}
                <div className="relative w-15 h-15 rounded-full border border-slate-200 bg-gradient-to-b from-slate-50 to-white flex items-center justify-center shadow-3xs">
                  {/* Outer scale lines */}
                  <div className="absolute top-0.5 w-0.5 h-1 bg-slate-400" />
                  <div className="absolute bottom-0.5 w-0.5 h-1 bg-slate-400" />
                  <div className="absolute left-0.5 h-0.5 w-1 bg-slate-400" />
                  <div className="absolute right-0.5 h-0.5 w-1 bg-slate-400" />

                  {/* Pointer Red Needle spinning */}
                  <motion.div 
                    animate={{ rotate: [-20, 50, -5, 75, -20] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="absolute w-[28px] h-[1.5px] bg-red-500 origin-left left-[25px] rounded-full shadow-3xs"
                    style={{ transformOrigin: "0% 50%" }}
                  />
                  {/* Center spindle cap */}
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800 border border-white shadow-3xs z-10" />
                </div>

                {/* Digital fractional counter display panel */}
                <div className="bg-slate-50 border border-slate-200/90 rounded px-1.5 py-0.5 flex items-center gap-[1.5px] shadow-3xs text-[8px] font-mono font-bold text-slate-800">
                  <span className="bg-slate-800 text-white rounded-[2px] w-2.5 h-3.5 flex items-center justify-center text-[7.5px]" style={{ lineHeight: 1 }}>0</span>
                  <span className="bg-slate-800 text-white rounded-[2px] w-2.5 h-3.5 flex items-center justify-center text-[7.5px]" style={{ lineHeight: 1 }}>1</span>
                  <span className="bg-slate-800 text-white rounded-[2px] w-2.5 h-3.5 flex items-center justify-center text-[7.5px]" style={{ lineHeight: 1 }}>2</span>
                  <span className="bg-slate-800 text-white rounded-[2px] w-2.5 h-3.5 flex items-center justify-center text-[7.5px]" style={{ lineHeight: 1 }}>9</span>
                  <span className="bg-red-650 text-white rounded-[2px] w-2.5 h-3.5 flex items-center justify-center text-[7.5px] border border-red-500 overflow-hidden relative" style={{ lineHeight: 1 }}>
                    <motion.div
                      animate={{ y: [0, -14, 0] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="flex flex-col h-7"
                    >
                      <span>7</span>
                      <span>8</span>
                    </motion.div>
                  </span>
                </div>

              </div>

              {/* Overlay Interactive Dynamic Calibration Bounding Box Crop Zone */}
              <motion.div
                animate={{
                  x: [-2, 2, -2],
                  y: [14, -14, 14],
                  width: [62, 44, 62],
                  height: [18, 20, 18]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut"
                }}
                className="absolute border border-blue-500 bg-blue-500/10 rounded flex items-center justify-center shadow-[0_0_8px_rgba(59,130,246,0.25)] z-20 pointer-events-none"
              >
                {/* Laser scan line flashing */}
                <motion.div
                  animate={{ y: ["-10%", "110%", "-10%"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                />
                
                {/* Micro corner crop circles */}
                <div className="absolute -top-0.5 -left-0.5 w-1 h-1 rounded-full border border-blue-600 bg-white" />
                <div className="absolute -top-0.5 -right-0.5 w-1 h-1 rounded-full border border-blue-600 bg-white" />
                <div className="absolute -bottom-0.5 -left-0.5 w-1 h-1 rounded-full border border-blue-600 bg-white" />
                <div className="absolute -bottom-0.5 -right-0.5 w-1 h-1 rounded-full border border-blue-600 bg-white" />

                {/* Target tiny calibration label */}
                <span className="text-[4.5px] font-mono font-black text-white bg-blue-600 px-0.5 rounded scale-90 whitespace-nowrap">
                  区域标定
                </span>
              </motion.div>

            </div>
          </div>

          {/* THIRD DECK: STRUCTURED PARAMETERS & OUTPUT CODE (Reduces whitespace at bottom perfectly) */}
          <div className="flex justify-between items-end w-full gap-3 mt-1">
            
            {/* FLOATING ITEM 2: Highly intuitive, clean human-readable Calibration Stats, no jargon */}
            <motion.div
              initial={{ x: -10, y: 10, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="bg-white/95 backdrop-blur-md border border-slate-200/50 rounded-2xl p-3 w-[8.2rem] flex flex-col gap-1 select-none shadow-sm z-10"
            >
              <div className="flex items-center gap-1 text-[7.5px] text-slate-400 font-extrabold pb-1 border-b border-slate-100">
                <Target className="w-3 h-3 text-blue-500" />
                <span>实时标定参数</span>
              </div>
              <div className="space-y-0.5 text-[8px] leading-relaxed">
                <div className="flex justify-between">
                  <span className="text-slate-400">类目:</span>
                  <span className="text-slate-800 font-bold">指针仪表</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">量程:</span>
                  <span className="text-slate-800 font-mono">0 - 100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">单位:</span>
                  <span className="text-slate-800">℃ (摄氏度)</span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING ITEM 3: Synthesized Output Prompt Code Window (Bottom Right - Scaled to fit beautifully) */}
            <motion.div
              initial={{ x: 10, y: 10, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-slate-900/95 backdrop-blur-md rounded-2xl p-3 border border-slate-800 shadow-[0_10px_25px_rgba(0,0,0,0.12)] flex flex-col gap-1 w-[13.5rem] text-[8.5px] text-slate-350 z-10"
            >
              <div className="flex items-center justify-between text-[7px] text-slate-400 font-extrabold uppercase tracking-wider mb-0.5">
                <span>提示词智能合成</span>
                <span className="text-blue-400 font-mono font-bold">100% MATCH</span>
              </div>
              <div className="font-mono text-[8.2px] text-slate-300 leading-normal border-l-2 border-emerald-500 pl-2 py-1 bg-[#0e1013] rounded-r shadow-inner">
                <span className="text-sky-400">ai_read</span>(<span className="text-orange-400">"meter"</span>, <span className="text-indigo-400">zone</span>=<span className="text-teal-400">[x, y]</span>, <span className="text-emerald-400">format</span>=<span className="text-purple-400">"counter"</span>)
              </div>
              <div className="text-[6.5px] text-slate-500 font-sans border-t border-slate-800 pt-1 flex justify-between select-none">
                <span>COMPILED SUCCESSFUL</span>
                <span>v1.2R</span>
              </div>
            </motion.div>

          </div>

        </div>
        
      </div>
    </div>
  );
}
