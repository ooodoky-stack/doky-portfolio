import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, FileText, Layers, ArrowDown } from 'lucide-react';

export default function DeworkIntro() {
  const [totalCount, setTotalCount] = useState(123224);
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  
  // Real-time workstation count states
  const [productionCount, setProductionCount] = useState(28);
  const [trialCount, setTrialCount] = useState(12);
  const [readyCount, setReadyCount] = useState(18);
  const [idleCount, setIdleCount] = useState(5);
  const [suspendCount, setSuspendCount] = useState(2);
  const [pulseIdx, setPulseIdx] = useState<number | null>(null);

  // Automated mouse tour states
  const [mousePos, setMousePos] = useState({ x: '15.9%', y: '28.3%' });
  const [clickRipple, setClickRipple] = useState(false);
  const [mouseTipText, setMouseTipText] = useState<string | null>("1楼B区现物：成品 4,923 (36%)");
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(0);

  // Left side filter tabs
  const [selectedMainTab, setSelectedMainTab] = useState<'slow' | 'normal'>('slow');

  useEffect(() => {
    let isMounted = true;
    let currentIdx = 0;

    const tourPoints = [
      { x: '15.9%', y: '28.3%', segmentIdx: 0 },
      { x: '14.1%', y: '36.8%', segmentIdx: 1 },
      { x: '9.8%', y: '37.8%', segmentIdx: 2 },
      { x: '7.8%', y: '34.5%', segmentIdx: 3 },
    ];

    const glideCursor = async () => {
      if (!isMounted) return;

      const currentPoint = tourPoints[currentIdx];
      
      // Reset hover state slightly before moving to keep glide clean
      setHoveredSegment(null);
      
      // Move to the segment coordinates
      setMousePos({ x: currentPoint.x, y: currentPoint.y });
      
      // Wait for the glide transition (1.2s transition time defined in motion.div)
      await new Promise(r => setTimeout(r, 1200));
      if (!isMounted) return;

      // Highlight the segment
      setHoveredSegment(currentPoint.segmentIdx);

      // Remain active on this segment for 4000ms
      await new Promise(r => setTimeout(r, 4000));
      if (!isMounted) return;

      // Move to next segment index
      currentIdx = (currentIdx + 1) % tourPoints.length;
      
      if (isMounted) {
        glideCursor();
      }
    };

    // Begin tour after a brief initial pause
    const initTimeout = setTimeout(() => {
      glideCursor();
    }, 1000);

    return () => {
      isMounted = false;
      clearTimeout(initTimeout);
    };
  }, []);

  return (
    <div className="w-full relative">
      {/* Hero Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Left Side: Editorial Introduction */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              德沃克智造 · 核心系统设计
            </h1>
          </div>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed text-justify font-light">
            覆盖 <span className="text-blue-600 font-semibold underline underline-offset-4 decoration-blue-500/20">生产全流程</span> 的工业软件，面向制造现场的一线工人、车间主管 and 后台配置员，提供从移动端执行到低代码配置的完整工具链。
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {[
              { label: '移动应用', id: 'mobile-app' },
              { label: '生产执行', id: 'production-execution' },
              { label: '检验登记', id: 'inspection-registration' },
            ].map((pill) => (
              <motion.a
                key={pill.id}
                href={`#${pill.id === 'mobile-app' ? 'mobile-management' : pill.id === 'production-execution' ? 'production-pda' : 'inspection-collab'}`}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/30 transition-all text-sm font-semibold cursor-pointer shadow-sm"
              >
                <span>{pill.label}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </motion.a>
            ))}
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-slate-200 bg-slate-50/40 text-slate-400 select-none text-sm font-semibold cursor-default shadow-xs"
            >
              <span>其他...</span>
            </motion.div>
          </div>

          <div className="border-t border-gray-100 pt-6 mt-2">
            <p className="text-gray-600 text-xs md:text-sm leading-relaxed text-justify font-light">
              作为团队 <span className="font-semibold text-gray-900">唯一</span> 交互设计师，我面对的核心挑战是：<span className="text-gray-900 font-semibold">在复杂、多角色、多场景的系统中，建立可用的交互秩序</span>。产品方向由多方协同定义，我的工作是在此基础上，将模糊的需求和离散的功能清单，转化为可执行、可落地、可复用的交互方案。
            </p>
          </div>
        </div>

        {/* Right Side: Ultra-clean Browser Visual Mockup */}
        <div className="lg:col-span-7 relative flex justify-center py-6">
          
          {/* Outer glow background element */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-[2.5rem] blur-3xl opacity-75 pointer-events-none" />

          {/* Browser frame container with automatic lightweight floating animation (no tilt) */}
          <motion.div 
            className="w-full max-w-[620px] bg-white rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden flex flex-col select-none"
            animate={{ 
              y: [-8, 8, -8]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            
            {/* Automatic Cursor Simulation */}
            <motion.div 
              className="absolute z-50 pointer-events-none"
              style={{ originX: 0, originY: 0 }}
              animate={{ left: mousePos.x, top: mousePos.y }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 1.2 }}
            >
              <div className="relative flex items-center">
                {/* Pointer glow halo */}
                <div className="absolute -inset-1 rounded-full bg-orange-500/10 blur-[2px] pointer-events-none" />
                
                {/* Clean, high-fidelity orange cursor */}
                <svg className="w-5.5 h-5.5 drop-shadow-md flex-shrink-0" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    d="M3 2v18l4.8-4.8 5.6 7.6 2.8-2.1-5.6-7.6h7.6L3 2z" 
                    fill="url(#tourPointerGradiant)" 
                    stroke="#FFFFFF" 
                    strokeWidth="1.8" 
                    strokeLinejoin="round" 
                    strokeLinecap="round" 
                  />
                  <defs>
                    <linearGradient id="tourPointerGradiant" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FB923C" />
                      <stop offset="100%" stopColor="#EA580C" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Click pulse effect ring */}
              <AnimatePresence>
                {clickRipple && (
                  <motion.span 
                    initial={{ scale: 0.1, opacity: 0.8 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="absolute top-0 left-0 w-6 h-6 rounded-full border border-orange-600 bg-orange-500/10 pointer-events-none -translate-x-1.5 -translate-y-1.5"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* Browser Header / Tab row */}
            <div className="bg-slate-50 border-b border-gray-100 px-4 pt-3 pb-0 flex items-end justify-between flex-shrink-0 h-11 relative z-10">
              <div className="flex items-center space-x-3.5 flex-grow h-full">
                {/* Window buttons */}
                <div className="flex items-center space-x-1.5 mb-2 flex-shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-300 block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-300 block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-300 block"></span>
                </div>
                
                {/* Primary active tab styling */}
                <div className="flex items-end h-full">
                  <div className="bg-white border-t border-x border-gray-100 rounded-t-xl px-4 py-1.5 text-[9.5px] font-bold text-slate-700 flex items-center space-x-2 h-7 relative z-20">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>德沃克智能系统</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center mb-2.5 text-slate-400 font-mono text-xs tracking-tighter">
                ···
              </div>
            </div>

            {/* Simulated Desktop Workspace */}
            <div className="flex-1 min-h-[350px] bg-slate-50/50 flex font-sans text-gray-800 relative z-10 p-3.5 gap-3.5">
              
              {/* Left Column (Occupancy Donut and Minimalist Table) - takes 60% */}
              <div className="w-[58%] flex flex-col gap-3">
                
                {/* Occupancy Donut Card */}
                <div className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col shadow-xs relative overflow-hidden">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1">
                    <span>现物储位占用分布</span>
                    <span className="text-[8.5px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded scale-90">实时</span>
                  </div>

                  <div className="flex items-center gap-4 relative py-1">
                    {/* Ring Container styled precisely to be eye-catching and minimal */}
                    <div className={`relative w-22 h-22 flex items-center justify-center flex-shrink-0 transition-all duration-700 ease-out ${hoveredSegment !== null ? 'scale-103' : ''}`}>
                      <svg className="w-22 h-22 transform -rotate-90">
                        {/* Track circle */}
                        <circle cx="44" cy="44" r="33" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
                        {/* Occupied Area segment 1 */}
                        <motion.circle 
                          cx="44" cy="44" r="33" 
                          stroke="#3B82F6" strokeWidth={hoveredSegment === 0 ? 10 : 6} 
                          strokeDasharray="64 207" 
                          strokeDashoffset="0"
                          fill="transparent" 
                          animate={{ strokeWidth: hoveredSegment === 0 ? 10 : 6 }}
                          transition={{ duration: 0.3 }}
                        />
                        {/* Occupied Area segment 2 */}
                        <motion.circle 
                          cx="44" cy="44" r="33" 
                          stroke="#10B981" strokeWidth={hoveredSegment === 1 ? 10 : 6} 
                          strokeDasharray="42 207" 
                          strokeDashoffset="-64"
                          fill="transparent" 
                          animate={{ strokeWidth: hoveredSegment === 1 ? 10 : 6 }}
                          transition={{ duration: 0.3 }}
                        />
                        {/* Occupied Area segment 3 */}
                        <motion.circle 
                          cx="44" cy="44" r="33" 
                          stroke="#F59E0B" strokeWidth={hoveredSegment === 2 ? 10 : 6} 
                          strokeDasharray="21 207" 
                          strokeDashoffset="-106"
                          fill="transparent" 
                          animate={{ strokeWidth: hoveredSegment === 2 ? 10 : 6 }}
                          transition={{ duration: 0.3 }}
                        />
                        {/* Occupied Area segment 4 - Hovered Focus Segment */}
                        <motion.circle 
                          cx="44" cy="44" r="33" 
                          stroke="#EC4899" strokeWidth={hoveredSegment === 3 ? 10 : 6} 
                          strokeDasharray="18 207" 
                          strokeDashoffset="-127"
                          fill="transparent" 
                          animate={{ strokeWidth: hoveredSegment === 3 ? 10 : 6 }}
                          transition={{ duration: 0.3 }}
                        />
                      </svg>
                      {/* Center Total Summary */}
                      <div className="absolute text-center flex flex-col items-center">
                        <span className="text-[7.5px] text-gray-400 leading-none">总周转箱</span>
                        <span className="text-[11px] font-extrabold text-slate-850 font-mono mt-0.5">
                          {totalCount.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Donut Legend */}
                    <div className="flex-1 flex flex-col justify-center space-y-1 text-[8px] text-slate-500 font-sans">
                      {[
                        { name: '1楼B区', percentage: '36%', color: 'bg-blue-500' },
                        { name: '1楼C区', percentage: '20%', color: 'bg-emerald-500' },
                        { name: '1楼D区', percentage: '10%', color: 'bg-amber-500' },
                        { name: '2楼C区 (其他)', percentage: '9%', color: 'bg-pink-500' },
                      ].map((leg, idx) => (
                        <div 
                          key={idx} 
                          className={`flex items-center justify-between py-0.5 px-1 rounded transition-colors ${
                            hoveredSegment === idx ? 'bg-slate-100 font-bold text-slate-900' : ''
                          }`}
                        >
                          <span className="flex items-center text-slate-600">
                            <span className={`w-1.5 h-1.5 rounded-full ${leg.color} mr-1.5`}></span>
                            <span>{leg.name}</span>
                          </span>
                          <span className="font-mono text-slate-400">{leg.percentage}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Minimalist Materials Table - Now takes flex-1 to occupy maximum available vertical real estate */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs flex flex-col flex-1 justify-between overflow-hidden">
                  {/* Tab Selector inside card */}
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-50">
                    <span className="text-[10px] font-bold text-gray-800">周转箱一览</span>
                    <div className="flex bg-slate-100 p-0.5 rounded-md gap-0.5 scale-90 origin-right">
                      <button 
                        onClick={() => setSelectedMainTab('slow')}
                        className={`px-1.5 py-0.5 rounded-sm text-[7.5px] font-bold transition-all ${
                          selectedMainTab === 'slow' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400'
                        }`}
                      >
                        全部
                      </button>
                      <button 
                        onClick={() => setSelectedMainTab('normal')}
                        className={`px-1.5 py-0.5 rounded-sm text-[7.5px] font-bold transition-all ${
                          selectedMainTab === 'normal' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400'
                        }`}
                      >
                        空置
                      </button>
                    </div>
                  </div>

                  {/* High Quality Minimal Rows - 5 elements beautifully spaced */}
                  <div className="space-y-1.5 overflow-y-auto flex-1 pr-0.5">
                    {[
                      { name: '高频芯片 U2', spec: '20*20mm', type: '成品', count: '5,000 Pcs', color: 'text-blue-600 bg-blue-50/50 border border-blue-100/40' },
                      { name: '绝缘橡胶圈 V1', spec: '24*12mm', type: '在制品', count: '500 Pcs', color: 'text-amber-600 bg-amber-50/50 border border-amber-100/40' },
                      { name: '不锈钢骨架 S3', spec: '120*80mm', type: '成品', count: '1,500 Pcs', color: 'text-blue-600 bg-blue-50/50 border border-blue-100/40' },
                      { name: '连接电缆线芯 W2', spec: '45*15mm', type: '在制品', count: '720 Pcs', color: 'text-amber-600 bg-amber-50/50 border border-amber-100/40' },
                      { name: '压载陶瓷贴片 A4', spec: '10*10mm', type: '原材料', count: '1,200 Pcs', color: 'text-slate-600 bg-slate-50 border border-slate-200/40' },
                    ].map((row, rIdx) => (
                      <div key={rIdx} className="grid grid-cols-12 items-center text-[8.5px] py-1 border-b border-slate-50/80 last:border-0 gap-1.5">
                        <div className="col-span-5 flex flex-col select-none text-left">
                          <span className="font-bold text-slate-800 leading-none">{row.name}</span>
                          <span className="text-[7.2px] text-slate-400 font-mono mt-0.5">{row.spec}</span>
                        </div>
                        <div className="col-span-4 flex justify-start">
                          <span className={`px-1.5 py-0.5 rounded text-[7.5px] leading-tight font-medium ${row.color}`}>
                            {row.type}
                          </span>
                        </div>
                        <div className="col-span-3 text-right font-bold font-mono text-slate-700">
                          {row.count}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column (Navigation & High Visibility State List) - takes 40% */}
              <div className="w-[42%] flex flex-col gap-3">
                
                {/* Module 1: Safe Navigation with TWO clean operations, arranged side-by-side */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs relative">
                  <div className="text-[10px] font-bold text-slate-400 mb-3 flex items-center justify-between">
                    <span>看板快捷导航</span>
                    <span className="text-[8px] bg-indigo-50 text-indigo-600 px-1 rounded">功能入口</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1 text-center select-none">
                    {/* Operation 1: 生产箱单 */}
                    <motion.div 
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="flex flex-col items-center justify-center p-2.5 rounded-xl hover:bg-slate-50/80 transition-colors cursor-pointer group border border-transparent hover:border-slate-100/50 hover:shadow-xs"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FileText className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[9px] font-bold text-slate-600 mt-2">生产箱单</span>
                    </motion.div>

                    {/* Operation 2: 工序计划 (Guided interactive click target) */}
                    <motion.div 
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      onClick={() => setActiveNavIndex(activeNavIndex === 1 ? 0 : 1)}
                      className="flex flex-col items-center justify-center p-2.5 rounded-xl hover:bg-slate-50/80 transition-colors cursor-pointer group relative border border-transparent hover:border-slate-100/50 hover:shadow-xs"
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        activeNavIndex === 1 
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                          : 'bg-slate-50 text-slate-600 group-hover:bg-slate-100'
                      }`}>
                        <Layers className="w-4.5 h-4.5" />
                      </div>
                      <span className={`text-[9px] mt-2 font-bold transition-colors ${
                        activeNavIndex === 1 ? 'text-blue-600' : 'text-slate-600'
                      }`}>工序计划</span>
                    </motion.div>
                  </div>
                </div>

                {/* Module 2: Workplace Real-time tracking (5 standard human states) */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs flex-1 flex flex-col justify-between">
                  <div className="text-[10px] font-bold text-slate-400 mb-2 flex items-center justify-between">
                    <span>控制中心工位实况</span>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>

                  <div className="space-y-2 flex-grow flex flex-col justify-center">
                    {[
                      { label: '生产中', val: productionCount, dotColor: 'bg-emerald-500', bg: 'bg-emerald-50/50 border border-emerald-100/40 text-emerald-700 hover:bg-emerald-50/80', textCol: 'text-emerald-600', idx: 0 },
                      { label: '试产中', val: trialCount, dotColor: 'bg-purple-500', bg: 'bg-purple-50/50 border border-purple-100/40 text-purple-700 hover:bg-purple-50/80', textCol: 'text-purple-600', idx: 1 },
                      { label: '生产准备', val: readyCount, dotColor: 'bg-blue-500', bg: 'bg-blue-50/50 border border-blue-100/40 text-blue-700 hover:bg-blue-50/80', textCol: 'text-blue-600', idx: 2 },
                      { label: '生产闲置', val: idleCount, dotColor: 'bg-amber-500', bg: 'bg-amber-50/50 border border-amber-100/40 text-amber-700 hover:bg-amber-50/80', textCol: 'text-amber-600', idx: 3 },
                      { label: '生产暂停', val: suspendCount, dotColor: 'bg-slate-500', bg: 'bg-slate-50/50 border border-slate-100/40 text-slate-500 hover:bg-slate-50/80', textCol: 'text-slate-500', idx: 4 },
                    ].map((item, index) => {
                      const isRowPulsing = pulseIdx === index;
                      return (
                        <motion.div 
                          key={index}
                          whileHover={{ scale: 1.025, y: -1 }}
                          animate={isRowPulsing ? { scale: 1.03 } : { scale: 1 }}
                          className={`flex items-center justify-between text-[8px] p-2 rounded-xl transition-all font-medium cursor-pointer ${item.bg}`}
                        >
                          <div className="flex items-center space-x-2 font-bold">
                            <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor} ${isRowPulsing ? 'animate-ping' : ''}`}></span>
                            <span>{item.label}</span>
                          </div>
                          <span className={`font-mono text-[9.5px] font-extrabold ${item.textCol}`}>
                            {item.val}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </div>
  );
}
