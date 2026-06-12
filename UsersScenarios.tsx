import React from 'react';
import { motion } from 'motion/react';

export default function UsersScenarios() {
  return (
    <div className="w-full relative pt-12 pb-24 md:pb-36 border-t border-slate-100/80">
      {/* Title Segment */}
      <div className="flex flex-col mb-4 relative">
        <span className="font-mono text-xs md:text-sm font-extrabold text-[#cbd5e1] tracking-widest uppercase select-none mb-1">
          USERS & SCENARIOS
        </span>
        <div className="flex items-center space-x-3">
          <h2 className="text-lg md:text-xl font-bold text-slate-700 flex items-center select-none leading-tight">
            用户与场景
            <span className="text-gray-400 ml-0.5">。</span>
          </h2>
          
          {/* Subtle loop line SVG */}
          <div className="hidden sm:block translate-y-0.5">
            <svg className="w-16 h-5" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M5 15C25 8, 45 4, 52 14C58 22, 48 26, 42 20C34 12, 55 10, 85 15" 
                stroke="#cbd5e1" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                fill="none" 
                className="opacity-60"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Intro Description spanning full content width nicely without wrap */}
      <p className="text-gray-500 text-xs md:text-sm leading-relaxed text-justify font-light mb-8 w-full">
        德沃克的用户主要覆盖制造现场的三类角色：一线工人、车间主管、后台配置员。我们对多家制造工厂的实地走访和对行业通用流程的理解，构成了后续设计的基础认知。
      </p>

      {/* Grid of the 3 User persona cards: compact and refined */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: 一线工人 */}
        <motion.div 
          whileHover={{ y: -3, boxShadow: '0 8px 20px -5px rgba(59, 130, 246, 0.08)' }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className="bg-slate-50/50 hover:bg-blue-50/10 rounded-2xl border border-slate-200/50 p-5 flex flex-col items-center text-center transition-all duration-150 relative overflow-hidden"
        >
          {/* Avatar frame */}
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center border border-slate-100 shadow-xs mb-3.5 relative overflow-hidden">
            {/* Worker Avatar with a scanning PDA / Safety helmet context */}
            <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="28" fill="#EFF6FF" />
              {/* Worker Shirt */}
              <path d="M12 56c0-7 6-12 18-12h4c12 0 18 5 18 12" fill="#3B82F6" />
              {/* Neck */}
              <rect x="28" y="38" width="8" height="6" fill="#fed7aa" />
              {/* Face */}
              <rect x="22" y="24" width="20" height="15" rx="5" fill="#fed7aa" />
              {/* Hair under helmet */}
              <path d="M22 25c2-2 4-2 6-2h8c2 0 4 0 6 2v3H22v-3z" fill="#1e293b" />
              {/* Safety Helmet */}
              <path d="M19 23c0-6 4-10 13-10s13 4 13 10H19z" fill="#FBBF24" />
              {/* Helmet visor */}
              <path d="M16 23c0-.5 1-1.5 4-1.5h24c3 0 4 1 4 1.5s-1 1.5-4 1.5H20c-3 0-4-1-4-1.5z" fill="#F59E0B" />
              {/* Eyes & Smile */}
              <circle cx="28" cy="30" r="1.2" fill="#1e293b" />
              <circle cx="36" cy="30" r="1.2" fill="#1e293b" />
              <path d="M29 34c1 0.8 3 0.8 4 0" stroke="#1e293b" strokeWidth="1" strokeLinecap="round" />
              
              {/* Safety helmet dynamic helper blink */}
              <motion.circle 
                cx="32" cy="18" r="1.5"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                fill="#FBBF24" 
              />

              {/* Raised Hands & PDA with dynamic scan animation */}
              <motion.g
                animate={{ y: [0, -1.5, 0], rotate: [0, 1.5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                {/* Smart PDA device held in hand */}
                <rect x="42" y="32" width="10" height="18" rx="2" fill="#1e293b" stroke="#60A5FA" strokeWidth="1" />
                <rect x="44" y="34" width="6" height="10" fill="#60A5FA" />
                
                {/* Screen status blink */}
                <motion.rect 
                  x="45" y="35" width="4" height="2"
                  animate={{ fill: ["#60A5FA", "#34D399", "#60A5FA"] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />

                {/* Hand grip */}
                <path d="M38 41c1.5-1 3 0 3 2s-1 3-3 3" fill="#fed7aa" stroke="#d97706" strokeWidth="0.8" />

                {/* Active sweeping laser projection fan */}
                <motion.polygon
                  points="47,34 25,12 37,12"
                  fill="rgba(239, 68, 68, 0.16)"
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                />

                {/* Laser scan line sweep */}
                <motion.line 
                  x1="47" y1="34" x2="31" y2="12" 
                  stroke="#EF4444" strokeWidth="1"
                  animate={{ x2: [22, 40, 22] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                />
              </motion.g>
            </svg>
          </div>

          {/* Role pill and description */}
          <span className="px-3 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-3xs mb-2.5">
            一线工人
          </span>

          <div className="flex-1 flex flex-col justify-between">
            <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed font-light mb-3 max-w-[220px] mx-auto text-center">
              产线上，双手常被占用，需频繁切换任务；嘈杂、光线不均、戴手套并高频使用 PDA 设备操作。
            </p>

            {/* Bottom Target box */}
            <div className="text-left border-t border-slate-100 pt-2.5 w-full">
              <span className="text-blue-600 text-[10px] font-bold tracking-wider block mb-0.5">
                核心目标：
              </span>
              <p className="text-gray-900 text-[11px] font-bold leading-normal">
                快速、准确完成报工、任务查看等现场操作
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 2: 车间主管 */}
        <motion.div 
          whileHover={{ y: -3, boxShadow: '0 8px 20px -5px rgba(16, 185, 129, 0.08)' }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className="bg-slate-50/50 hover:bg-emerald-50/10 rounded-2xl border border-slate-200/50 p-5 flex flex-col items-center text-center transition-all duration-150 relative overflow-hidden"
        >
          {/* Avatar frame */}
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center border border-slate-100 shadow-xs mb-3.5 relative overflow-hidden">
            {/* Supervisor directing and coordinating on field */}
            <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="28" fill="#ECFDF5" />
              {/* Body */}
              <path d="M14 56c0-6 6-10 18-10h0c12 0 18 4 18 10" fill="#047857" />
              {/* Shirt Collar */}
              <path d="M26 46l6 6 6-6" fill="#fff" />
              <rect x="28" y="39" width="8" height="7" fill="#fed7aa" />
              <rect x="22" y="24" width="20" height="17" rx="6" fill="#fed7aa" />
              {/* Hair */}
              <path d="M21 25c0-6 5-8 11-8s11 2 11 8" fill="#334155" />
              
              {/* Eyes & smile */}
              <circle cx="28" cy="30" r="1.2" fill="#1e293b" />
              <circle cx="36" cy="30" r="1.2" fill="#1e293b" />
              <path d="M29 34c1 0.8 3 0.8 4 0" stroke="#1e293b" strokeWidth="1" strokeLinecap="round" fill="none" />

              {/* Headset Mic sound signal pulsing */}
              <motion.circle
                cx="29" cy="35" r="3"
                stroke="#10B981"
                strokeWidth="0.8"
                fill="none"
                animate={{ scale: [1, 2.5, 1], opacity: [0.8, 0, 0.8] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              />
              <circle cx="29" cy="35" r="1.2" fill="#10B981" />

              {/* Earpiece headset & Mic for calling / coordination */}
              <rect x="40" y="28" width="3" height="6" rx="1.5" fill="#1e293b" />
              <path d="M41 33c-3 4-8 4-11 2" stroke="#1e293b" strokeWidth="1" strokeLinecap="round" fill="none" />
              
              {/* Hand holding a Walkie Talkie of the plant supervisor */}
              <motion.g
                animate={{ y: [0, -1.5, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              >
                <rect x="10" y="38" width="8" height="14" rx="1.5" fill="#065f46" />
                <line x1="14" y1="38" x2="14" y2="28" stroke="#065f46" strokeWidth="2" />
                {/* Led signal on Walkie talkie */}
                <motion.circle 
                  cx="14" cy="27" r="1.2" 
                  fill="#EF4444"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
              </motion.g>
              
              {/* Calling broadcast audio waves from earpiece to outside */}
              <motion.path 
                d="M44 20c2 1 3 3 3 5s-1 4-3 5" 
                stroke="#059669" strokeWidth="1.2" strokeLinecap="round" fill="none"
                animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              />
              <motion.path 
                d="M48 17c3 2 5 5 5 8s-2 6-5 8" 
                stroke="#059669" strokeWidth="1" strokeLinecap="round" fill="none"
                animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.2, 0.8, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}
              />
            </svg>
          </div>

          {/* Role pill and description */}
          <span className="px-3 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-3xs mb-2.5">
            车间主管
          </span>

          <div className="flex-1 flex flex-col justify-between">
            <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed font-light mb-3 max-w-[220px] mx-auto text-center">
              办公室或现场移动巡检，高频指挥协调，需实时掌握多源现场并快速调度。
            </p>

            {/* Bottom Target box */}
            <div className="text-left border-t border-slate-100 pt-2.5 w-full">
              <span className="text-emerald-700 text-[10px] font-bold tracking-wider block mb-0.5">
                核心目标：
              </span>
              <p className="text-gray-900 text-[11px] font-bold leading-normal">
                实时掌握生产进度，及时高效处理巡检与异常指挥
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 3: 后台配置员 */}
        <motion.div 
          whileHover={{ y: -3, boxShadow: '0 8px 20px -5px rgba(79, 70, 229, 0.08)' }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className="bg-slate-50/50 hover:bg-indigo-50/10 rounded-2xl border border-slate-200/50 p-5 flex flex-col items-center text-center transition-all duration-150 relative overflow-hidden"
        >
          {/* Avatar frame */}
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center border border-slate-100 shadow-xs mb-3.5 relative overflow-hidden">
            {/* Configurator facing PC monitor with visible flow canvas layout */}
            <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="28" fill="#EEF2F6" />
              
              {/* Keyboard fingers / config sparks around computer frame */}
              <motion.circle cx="11" cy="22" r="1.2" fill="#818CF8" animate={{ y: [0, -3, 0], opacity: [0.2, 0.8, 0.2] }} transition={{ repeat: Infinity, duration: 2 }} />
              <motion.circle cx="53" cy="25" r="1" fill="#34D399" animate={{ y: [0, -4, 0], opacity: [0.2, 0.9, 0.2] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }} />

              {/* Designer head bobbing for real workflow/contemplation look */}
              <motion.g animate={{ y: [0, 0.6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                {/* Designer in background */}
                <path d="M16 56c0-7 6-12 16-12h0c10 0 16 5 16 12" fill="#4F46E5" />
                <rect x="29" y="37" width="6" height="7" fill="#fed7aa" />
                <rect x="23" y="22" width="18" height="15" rx="5" fill="#fed7aa" />
                {/* Hair */}
                <path d="M22 24c0-7 4-9 10-9s10 2 10 9" fill="#312E81" />
                
                {/* Eyes & Glasses */}
                <rect x="25" y="27" width="5" height="4" rx="1" stroke="#312E81" strokeWidth="1" />
                <rect x="34" y="27" width="5" height="4" rx="1" stroke="#312E81" strokeWidth="1" />
                <line x1="30" y1="29" x2="34" y2="29" stroke="#312E81" strokeWidth="1" />
                <circle cx="28" cy="30" r="1" fill="#1e293b" />
                <circle cx="36" cy="30" r="1" fill="#1e293b" />
              </motion.g>
              
              {/* Computer monitor in foreground displaying a drag-and-drop Low-Code Interface flow-chart */}
              <rect x="16" y="38" width="32" height="20" rx="3" fill="#1e293b" stroke="#818CF8" strokeWidth="1.5" />
              
              {/* Low-code flowchart nodes list - flashing sequentially in loop */}
              <motion.rect x="20" y="42" width="6" height="4" rx="1" 
                animate={{ fill: ["#818CF8", "#a5b4fc", "#818CF8"] }}
                transition={{ repeat: Infinity, duration: 2, times: [0, 0.5, 1] }}
              />
              <motion.rect x="38" y="42" width="6" height="4" rx="1" 
                animate={{ fill: ["#10B981", "#34D399", "#10B981"] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
              />
              <motion.rect x="29" y="50" width="6" height="4" rx="1" 
                animate={{ fill: ["#F59E0B", "#fcd34d", "#F59E0B"] }}
                transition={{ repeat: Infinity, duration: 2, delay: 1.2 }}
              />

              {/* Background pipeline paths */}
              <path d="M26 44h12" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
              <path d="M23 46v4h6" stroke="#475569" strokeWidth="1" strokeLinecap="round" fill="none" />

              {/* Dynamic logic flow pulse dots / marching dashes */}
              <motion.path 
                d="M26 44h12" 
                stroke="#c7d2fe" strokeWidth="1" strokeLinecap="round" strokeDasharray="3, 9"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
              <motion.path 
                d="M23 46v4h6" 
                stroke="#c7d2fe" strokeWidth="1" strokeLinecap="round" strokeDasharray="3, 9" fill="none"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </svg>
          </div>

          {/* Role pill and description */}
          <span className="px-3 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-3xs mb-2.5">
            后台配置员
          </span>

          <div className="flex-1 flex flex-col justify-between">
            <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed font-light mb-3 max-w-[220px] mx-auto text-center">
              长期待在办公室面对电脑 PC 端高频配置，需极高的流程灵活性与低代码建模工具。
            </p>

            {/* Bottom Target box */}
            <div className="text-left border-t border-slate-100 pt-2.5 w-full">
              <span className="text-indigo-600 text-[10px] font-bold tracking-wider block mb-0.5">
                核心目标：
              </span>
              <p className="text-gray-900 text-[11px] font-bold leading-normal">
                零代码灵活调整配置、快速绘制和运行生产流程
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
