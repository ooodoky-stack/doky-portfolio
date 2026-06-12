import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles,
  SearchCode,
  Maximize2,
  X,
  Smartphone,
  Layers,
  Settings,
  RefreshCw,
  Plus,
  ChevronDown,
  Play,
  CheckCircle2,
  Eye
} from 'lucide-react';

export default function ProductionCoreManagement() {
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'interactive' | 'design'>('design');
  const [scanMode, setScanMode] = useState<'barcode' | 'rfid'>('barcode');
  const [isStationDrawerOpen, setIsStationDrawerOpen] = useState(false);

  // Resilient Image Path States that auto-correct spacing typos and fallback beautifully
  const [prototypeSrc, setPrototypeSrc] = useState('/pda-prototype.png');
  const [configSrc, setConfigSrc] = useState('/pda-config.png');
  const [terminalSrc, setTerminalSrc] = useState('/pda-terminal.png');
  
  // Interactive PDA States
  const [activeStation, setActiveStation] = useState('冲压连续工位');
  const [activeTask, setActiveTask] = useState<number>(0);
  const [materials, setMaterials] = useState([
    { id: 'mat-1', code: 'M-100293', name: '冷轧钢卷板 (SPCC)', qty: 500, unit: 'pcs' },
    { id: 'mat-2', code: 'M-300481', name: '预混防锈冲压油', qty: 2, unit: 'L' }
  ]);

  return (
    <div className="w-full mt-10">
      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 30, stiffness: 350 }}
              className="relative max-w-7xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setZoomImage(null)}
                className="absolute -top-12 right-0 p-2 text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <img
                src={zoomImage.src}
                alt={zoomImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl shadow-2xl border border-gray-800"
                onError={(e) => {
                  // Fallback fallback representation if all assets failed
                  (e.target as HTMLImageElement).src = "https://placehold.co/1200x800/e2e8f0/475569?text=" + encodeURIComponent(zoomImage.alt);
                }}
                referrerPolicy="no-referrer"
              />
              
              <div className="mt-4 text-center">
                <p className="text-white text-sm font-semibold">{zoomImage.alt}</p>
                <p className="text-gray-400 text-xs mt-1">您可将自己的设计稿放入 /public 对应的路径下以替换本占位图</p>
                <p className="text-gray-500 text-[11px] mt-0.5">点击背景或右上角按钮关闭</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Structural Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Big Panel: Configuration Desk Refactoring */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            
            {/* Header section with Before vs After of configuration */}
            <div className="block md:flex md:items-center md:justify-between mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">
                  重塑后台配置
                </span>
                <h4 className="text-sm font-bold text-gray-900">固定框架下的配置结构重组</h4>
              </div>
              <span className="text-[10px] text-gray-400 mt-2 md:mt-0 block font-mono">
                从“无序拖拽”回归“高确定性框架”
              </span>
            </div>

            {/* Images: Original layout and new structured configuration layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              {/* Product Manager prototype (Left) */}
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2.5 py-0.5 rounded-full inline-block">
                    PROTOTYPE
                  </span>
                  <span className="text-[11px] text-gray-400 font-light">初期拖拽式原型</span>
                </div>
                <div 
                  onClick={() => setZoomImage({ src: prototypeSrc, alt: '生产执行核心区域：初期拖拽式原型 (PM)' })}
                  className="aspect-[4/3] w-full relative overflow-hidden rounded-xl border border-gray-100 bg-gray-50 cursor-zoom-in group/img shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {/* Styled Mock placeholder shown while image has 0 bytes or is loading */}
                  <div className="absolute inset-0 bg-slate-50 flex flex-col p-4 justify-between animate-pulse select-none">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-150 shrink-0">
                      <span className="text-[9px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-md">INITIAL PROTOTYPE</span>
                      <span className="text-[8px] font-mono text-slate-350">PM_DRAFT_V1.0</span>
                    </div>
                    <div className="flex-1 flex gap-2.5 pt-3">
                      <div className="w-16 bg-slate-100/80 rounded-lg p-1.5 flex flex-col gap-1.5 shrink-0">
                        <div className="w-full h-1.5 bg-slate-200 rounded" />
                        <div className="w-2/3 h-1.5 bg-slate-150 rounded" />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="h-5 bg-slate-100/70 rounded-md p-1.5 flex flex-col gap-1">
                          <div className="w-1/2 h-1 bg-slate-250 rounded" />
                          <div className="w-1/3 h-0.5 bg-slate-150 rounded" />
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-2">
                          <div className="border border-dashed border-red-200 rounded-lg p-2 flex flex-col justify-between">
                            <span className="text-[7.5px] font-semibold text-red-400 block">拖拽功能点 A</span>
                            <div className="w-full h-2 bg-red-100/40 rounded" />
                          </div>
                          <div className="border border-dashed border-slate-200 rounded-lg p-2 flex flex-col justify-between">
                            <span className="text-[7.5px] font-semibold text-slate-400 block">拖拽功能点 B</span>
                            <div className="w-full h-2 bg-slate-100 rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <img
                    src={prototypeSrc}
                    alt="PM's Original PDA Config Prototype"
                    className="absolute inset-0 w-full h-full object-cover group-hover/img:scale-[1.03] transition-transform duration-500 z-10"
                    onError={() => {
                      if (prototypeSrc === '/pda-prototype.png') {
                        // Check for space-typo file which was uploaded by the user
                        setPrototypeSrc('/pda-prototype.png .png');
                      } else if (prototypeSrc === '/pda-prototype.png .png') {
                        // Check if fallback exists
                        setPrototypeSrc('/pm-prototype-1.png');
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-2 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-between z-20">
                    <span className="text-[10px] text-white font-medium">查看原型大图</span>
                    <Maximize2 className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>

              {/* Designer optimized configuration (Right) */}
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full inline-block">
                    DESIGN SOLUTION
                  </span>
                  <span className="text-[11px] text-gray-400 font-light">模块式交互架构</span>
                </div>
                <div 
                  onClick={() => setZoomImage({ src: configSrc, alt: '生产执行核心区域：设计师重构的后台配置设计 (After)' })}
                  className="aspect-[4/3] w-full relative overflow-hidden rounded-xl border border-blue-100 bg-slate-50 cursor-zoom-in group/img shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {/* Styled Mock placeholder shown while image has 0 bytes or is loading */}
                  <div className="absolute inset-0 bg-slate-50 flex flex-col p-4 justify-between animate-pulse select-none">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-150 shrink-0">
                      <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">UX SOLUTION</span>
                      <span className="text-[8px] font-mono text-slate-350">OPTIMIZED_STRUCTURE</span>
                    </div>
                    <div className="flex-1 flex gap-2.5 pt-3">
                      <div className="w-16 bg-emerald-50/50 border border-emerald-100/30 rounded-lg p-1.5 flex flex-col gap-1.5 shrink-0">
                        <div className="w-full h-1.5 bg-emerald-200/40 rounded" />
                        <div className="w-2/3 h-1.5 bg-emerald-150/40 rounded" />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="h-5 bg-white border border-slate-100 rounded-md p-1.5 flex flex-col gap-1">
                          <div className="w-2/3 h-1 bg-slate-250 rounded" />
                          <div className="w-1/2 h-1 bg-slate-150 rounded" />
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-2">
                          <div className="bg-white border border-slate-100 rounded-lg p-2 flex flex-col justify-between shadow-3xs">
                            <span className="text-[7.5px] font-semibold text-emerald-600 block">高内聚模块 C</span>
                            <div className="w-full h-2.5 bg-emerald-50/50 border border-emerald-100/20 rounded" />
                          </div>
                          <div className="bg-white border border-slate-100 rounded-lg p-2 flex flex-col justify-between shadow-3xs">
                            <span className="text-[7.5px] font-semibold text-slate-500 block">高内聚模块 D</span>
                            <div className="w-full h-2.5 bg-slate-150 rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <img
                    src={configSrc}
                    alt="Redesigned Core Backend Layout"
                    className="absolute inset-0 w-full h-full object-cover group-hover/img:scale-[1.03] transition-transform duration-500 z-10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-2 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-between z-20">
                    <span className="text-[10px] text-white font-medium">查看设计大图</span>
                    <Maximize2 className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting transition flow indicator */}
            <div className="flex items-center justify-center py-2.5 text-gray-300">
              <span className="text-xs text-gray-400 font-light tracking-wider bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                原型到交互重组流程 ➔
              </span>
            </div>

            {/* Bottom Section Card with Details & Tags */}
            <div className="border-t border-gray-100 pt-5 mt-3">
              <h5 className="text-xs font-bold text-gray-900 mb-2">配置逻辑拆解：</h5>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                我的设计重新划分了配置结构：将内容拆分为“<span className="text-black font-semibold">工位模块</span>”“<span className="text-black font-semibold">作业模块</span>”“<span className="text-black font-semibold">任务模块</span>”等独立区块，每个区块只包含其职责范围内的配置项。
              </p>
              <p className="text-xs text-gray-500 leading-relaxed font-light mt-1.5">
                同时规范命名，例如将原先“作业模块”下的离散配置统一抽象为“<span className="text-black font-semibold">作业功能</span>”，使其与生产一线业务术语契合对齐，确保交互逻辑成立、业务逻辑无缝走通。
              </p>

              <div className="flex flex-row flex-wrap items-center gap-1.5 pt-4 mt-5 border-t border-gray-50">
                {['容错逻辑', '作业路径优化', '业务语言对齐', '区块高内聚', '减少动态拼装'].map(item => (
                  <span key={item} className="text-[10px] text-gray-500 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    #{item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Panel: Smartphone / Operation PDA terminal */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-b from-gray-50/70 to-white text-gray-900 rounded-[2rem] border border-gray-100 p-6 shadow-sm relative overflow-hidden group">
          {/* Subtle Ambient background rays */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col h-full justify-between">
            {/* Action Bar Toggle */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <div className="flex items-center space-x-1.5">
                <Smartphone className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-xs font-bold text-gray-900 tracking-wide">移动端作业终端 (PDA)</span>
              </div>
              
              {/* Toggle tabs to view raw uploaded screenshot or interactive simulation block */}
              <div className="flex bg-gray-50 p-0.5 rounded-lg border border-slate-200/60 text-[10px]">
                <button
                  onClick={() => setActiveTab('interactive')}
                  className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center space-x-1 cursor-pointer ${
                    activeTab === 'interactive' 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <RefreshCw className="w-2.5 h-2.5" />
                  <span>交互模型</span>
                </button>
                <button
                  onClick={() => setActiveTab('design')}
                  className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center space-x-1 cursor-pointer ${
                    activeTab === 'design' 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Eye className="w-2.5 h-2.5" />
                  <span>原图设计</span>
                </button>
              </div>
            </div>

            {/* Main view frame area - Light Mode Silicon Titanium Bezel */}
            <div className="relative w-full aspect-[9/16] max-w-[285px] mx-auto bg-white rounded-[2.2rem] border-[8px] border-slate-200 shadow-xl p-2.5 flex flex-col overflow-hidden ring-4 ring-slate-100/30">
              
              {/* PDA Top Speaker & Camera lens Mockup (Only show in interactive tab so it doesn't overlap/obscure design screenshot) */}
              {activeTab === 'interactive' && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-100 rounded-b-xl z-20 flex items-center justify-around px-2 border-b border-x border-slate-200">
                  <div className="w-8 h-0.5 bg-slate-200 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-slate-300/85 rounded-full border border-slate-300" />
                </div>
              )}

              {activeTab === 'design' ? (
                /* RAW GRAPHIC UPLOAD CONTAINER with Placeholder Layer underneath */
                <div 
                  onClick={() => setZoomImage({ src: terminalSrc, alt: '移动端作业终端界面 (Full)' })}
                  className="w-full h-full relative z-10 rounded-xl overflow-hidden cursor-zoom-in group/terminal bg-white"
                >
                  {/* Underlay Styled Mock placeholder shown while image has 0 bytes or is loading */}
                  <div className="absolute inset-0 bg-slate-50 flex flex-col p-4 select-none">
                    {/* Status bar */}
                    <div className="flex justify-between items-center py-1 border-b border-slate-150 mb-3 shrink-0">
                      <span className="text-[8px] font-bold text-slate-450 tracking-wider">PDA_SYS_LOADING</span>
                      <div className="flex gap-0.5 items-center">
                        <span className="w-1 h-1.5 bg-slate-300 rounded-xs" />
                        <span className="w-1 h-2.5 bg-slate-400 rounded-xs animate-pulse" />
                      </div>
                    </div>
                    {/* Simulated Content */}
                    <div className="flex-1 flex flex-col gap-2.5 overflow-hidden justify-between">
                      <div className="flex flex-col gap-2">
                        {/* Barcode scanner mockup */}
                        <div className="bg-white border border-slate-100 rounded-xl p-2 flex items-center justify-between shadow-3xs animate-pulse">
                          <div className="flex items-center gap-1.5">
                            <div className="w-4 h-4 bg-blue-50 rounded-md flex items-center justify-center">
                              <Smartphone className="w-2.5 h-2.5 text-blue-500" />
                            </div>
                            <div className="w-14 h-1.5 bg-slate-200 rounded animate-pulse" />
                          </div>
                          <div className="w-8 h-2.5 bg-blue-100/50 rounded-full" />
                        </div>

                        {/* List items */}
                        <div className="p-2.5 bg-white border border-slate-100 rounded-xl flex flex-col gap-1.5 shadow-4xs">
                          <div className="flex justify-between items-center">
                            <div className="w-10 h-1.5 bg-slate-250 rounded animate-pulse" />
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          </div>
                          <div className="w-20 h-1 bg-slate-150 rounded" />
                        </div>

                        <div className="p-2.5 bg-white border border-slate-100 rounded-xl flex flex-col gap-1.5 shadow-4xs">
                          <div className="flex justify-between items-center">
                            <div className="w-14 h-1.5 bg-slate-250 rounded animate-pulse" />
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          </div>
                          <div className="w-10 h-1 bg-slate-150 rounded" />
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="w-full h-8 bg-blue-50/80 rounded-xl flex items-center justify-center border border-blue-100/30 shrink-0">
                        <span className="text-[10px] font-bold text-blue-500">主工位智能带教载入中...</span>
                      </div>
                    </div>
                  </div>

                  <img
                    src={terminalSrc}
                    alt="PDA Terminal Application Screenshot"
                    className="absolute inset-0 w-full h-auto min-h-full object-cover object-top origin-top group-hover/terminal:scale-[1.02] transition-transform duration-500 z-10"
                    onError={() => {
                      if (terminalSrc === '/pda-terminal.png') {
                        setTerminalSrc('/pda.png');
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/terminal:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center z-20">
                    <Maximize2 className="w-6 h-6 text-white mb-2" />
                    <span className="text-xs text-white">点击查看高清设计图</span>
                  </div>
                </div>
              ) : (
                /* INTERACTIVE SIMULATOR (HIGHLY AUTHENTIC HTML RENDER) */
                <div className="w-full h-full bg-slate-50 text-gray-800 select-none flex flex-col justify-between text-[11px] relative pt-1 rounded-xl overflow-hidden border border-slate-200/70">
                  
                  {/* Internal Bar Header */}
                  <div className="bg-white px-3 py-1.5 flex items-center justify-between border-b border-gray-100 shadow-sm shrink-0">
                    <div className="flex items-center space-x-1">
                      <span className="text-[10px] font-bold text-gray-400">←</span>
                      <span className="font-bold text-gray-800 tracking-tight text-xs">生产端核心 (PDA)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button 
                        onClick={() => setScanMode(scanMode === 'barcode' ? 'rfid' : 'barcode')}
                        className={`px-2 py-0.5 rounded border font-mono text-[9px] font-bold transition-all flex items-center space-x-0.5 cursor-pointer active:scale-95 ${
                          scanMode === 'barcode' 
                            ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100/50' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100/50'
                        }`}
                      >
                        <span className="uppercase">{scanMode === 'barcode' ? '条码' : 'RFID'}</span>
                        <span className="text-[7px] text-gray-400 font-bold">▼</span>
                      </button>
                    </div>
                  </div>

                  {/* Operational Content Stage */}
                  <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5 scrollbar-none">
                    
                    {/* Block A: Station Selector Card */}
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-xl p-3 shadow-md relative overflow-hidden shrink-0">
                      <div className="absolute -right-3 -bottom-3 opacity-15">
                        <Layers className="w-16 h-16 text-white" />
                      </div>
                      
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded text-white font-medium uppercase tracking-wider">
                          冲压工位
                        </span>
                        <button 
                          onClick={() => setIsStationDrawerOpen(true)}
                          className="text-[9px] text-blue-300 hover:text-blue-100 flex items-center cursor-pointer font-bold bg-white/10 px-2 py-0.5 rounded transition-all active:scale-95"
                        >
                          切换工位 ⇆
                        </button>
                      </div>
                      <h6 className="text-xs font-bold font-mono tracking-wide">{activeStation}</h6>
                      
                      {/* Interactive Visual 3D Cylinder / Object represent */}
                      <div className="mt-2.5 flex items-center space-x-2.5 bg-white/5 p-2 rounded-lg border border-white/5">
                        <div className="w-7 h-7 rounded-md bg-blue-500/20 border border-blue-400/30 flex items-center justify-center animate-pulse">
                          <span className="text-blue-400 font-mono text-[10px]">⚙️</span>
                        </div>
                        <div className="leading-tight">
                          <p className="text-[10px] text-gray-300">工位状态: <span className="text-emerald-400 font-semibold">● 生产中</span></p>
                          <p className="text-[9px] text-gray-400">班次: 1甲 标配作业模式</p>
                        </div>
                      </div>
                    </div>

                    {/* Block B: Four core physical command triggers */}
                    <div className="grid grid-cols-4 gap-1 shrink-0">
                      {[
                        { icon: '📝', label: '生产报工', col: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
                        { icon: '🔄', label: '生产退料', col: 'bg-amber-50 text-amber-700 border-amber-100' },
                        { icon: '🔍', label: '发起检验', col: 'bg-sky-50 text-sky-700 border-sky-100' },
                        { icon: '🖨️', label: '包装打印', col: 'bg-emerald-50 text-emerald-700 border-emerald-100' }
                      ].map((btn, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => alert(`模拟触发作业功能 [${btn.label}]`)}
                          className={`p-1.5 rounded-lg border ${btn.col} flex flex-col items-center justify-center text-center cursor-pointer hover:opacity-85 active:scale-95 transition-all shadow-subtle`}
                        >
                          <span className="text-xs">{btn.icon}</span>
                          <span className="text-[8px] font-bold mt-1 tracking-tighter shrink-0">{btn.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Block C: Tasks List */}
                    <div className="space-y-1.5 shrink-0">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-bold text-gray-800">生产任务 (2)</span>
                        <button className="text-[9px] text-blue-600 flex items-center gap-0.5 font-bold cursor-pointer hover:underline">
                          <Plus className="w-2.5 h-2.5" />
                          <span>添加任务</span>
                        </button>
                      </div>

                      {/* Task Item A */}
                      <div 
                        onClick={() => setActiveTask(0)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          activeTask === 0 
                            ? 'bg-emerald-50/70 border-emerald-200/90 shadow-sm' 
                            : 'bg-white border-gray-100 hover:bg-gray-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-bold text-gray-900 text-xs text-left">PL12455677</span>
                          <span className="text-[8px] text-emerald-600 bg-emerald-50 font-bold px-1.5 py-0.2 rounded-full flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                            工序连续
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-500">工序: 10-包装-QB124678</p>
                        <p className="text-[9px] text-gray-900 font-semibold mt-0.5">计划数量: <span className="font-mono text-gray-600">1000pcs</span></p>
                      </div>

                      {/* Task Item B */}
                      <div 
                        onClick={() => setActiveTask(1)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          activeTask === 1 
                            ? 'bg-emerald-50/70 border-emerald-200/90 shadow-sm' 
                            : 'bg-white border-gray-100 hover:bg-gray-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-bold text-gray-900 text-xs">PL12455678</span>
                          <span className="text-[8px] text-gray-500 bg-slate-100 border border-slate-200/60 font-bold px-1.5 py-0.5 rounded-full">
                            排队中
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-500">工序: 10-包装-QB124678</p>
                        <p className="text-[9px] text-gray-900 font-semibold mt-0.5">计划数量: <span className="font-mono text-gray-500">1000pcs</span></p>
                      </div>
                    </div>

                    {/* Block D: Material Area List */}
                    <div className="bg-white rounded-xl border border-gray-100 p-2.5 shadow-subtle shrink-0">
                      <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-gray-50">
                        <div className="flex items-center space-x-1">
                          <span className="text-[9px] text-gray-400">▼</span>
                          <span className="text-[9px] font-bold text-gray-800">上料区 ({materials.length})</span>
                        </div>
                        <span className="text-[8px] text-blue-600 hover:underline cursor-pointer font-semibold">查看详情 ➔</span>
                      </div>
                      <div className="space-y-1">
                        {materials.map(m => (
                          <div key={m.id} className="flex items-center justify-between bg-gray-50 p-1.5 rounded-lg border border-gray-100/60">
                            <div className="leading-tight">
                              <p className="text-[9px] font-bold text-gray-700">{m.name}</p>
                              <p className="text-[8px] text-gray-400 font-mono">{m.code}</p>
                            </div>
                            <span className="font-mono text-[9px] font-bold text-gray-900">{m.qty} {m.unit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Block E: Downstream Output Area */}
                    <div className="bg-white rounded-xl border border-gray-100 p-2.5 shadow-subtle shrink-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <span className="text-[9px] text-gray-400">▼</span>
                          <span className="text-[9px] font-bold text-gray-800">下料区</span>
                        </div>
                        <span className="text-[8px] text-blue-600 hover:underline cursor-pointer font-semibold">查看详情 ➔</span>
                      </div>
                    </div>

                  </div>

                   {/* Operational Bottom Static Status line */}
                  <div className="bg-slate-50/80 px-3 py-1.5 text-center text-[8px] text-gray-500 font-mono tracking-tight shrink-0 border-t border-slate-200/75 relative z-10">
                    操作工: SP042 | 生产节拍: 1.2s/pcs
                  </div>

                  {/* BOTTOM DRAWER MODAL */}
                  <AnimatePresence>
                    {isStationDrawerOpen && (
                      <>
                        {/* Overlay */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.5 }}
                          exit={{ opacity: 0 }}
                          onClick={() => setIsStationDrawerOpen(false)}
                          className="absolute inset-0 bg-black/60 z-30 cursor-pointer"
                        />
                        {/* Content */}
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "100%" }}
                          transition={{ type: "spring", damping: 25, stiffness: 280 }}
                          className="absolute bottom-0 inset-x-0 bg-white rounded-t-2xl z-40 p-4 shadow-2xl border-t border-gray-200 flex flex-col text-left font-sans"
                        >
                          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-3 shrink-0" />
                          <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-100 shrink-0">
                            <span className="font-bold text-gray-800 text-[11px] tracking-wider">选择生产工位</span>
                            <button 
                              onClick={() => setIsStationDrawerOpen(false)}
                              className="p-1 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <div className="space-y-1.5 overflow-y-auto max-h-[160px] pb-3 text-left">
                            {[
                              '冲压连续工位',
                              '装箱入库工位',
                              '组装检测工位',
                              '包装称重工位'
                            ].map((station) => (
                              <div
                                key={station}
                                onClick={() => {
                                  setActiveStation(station);
                                  setIsStationDrawerOpen(false);
                                }}
                                className={`p-2.5 rounded-lg border text-[11px] font-medium transition-all cursor-pointer flex items-center justify-between ${
                                  activeStation === station
                                    ? 'bg-blue-50 border-blue-200 text-blue-700 font-semibold shadow-subtle'
                                    : 'bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100/70'
                                }`}
                              >
                                <span>{station}</span>
                                {activeStation === station && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 animate-scaleIn" />
                                )}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

             {/* Micro details or captions of PDA design */}
            <div className="mt-4 text-center">
              <span className="bg-gray-100 text-gray-500 text-[10px] px-3 py-1 rounded-full border border-gray-200/50 font-mono inline-block">
                {activeTab === 'interactive' ? '⚡️ 支持在线动态数据联动' : '配置后呈现的执行端页面'}
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
