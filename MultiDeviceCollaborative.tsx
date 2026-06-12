import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  X, 
  Maximize2 
} from 'lucide-react';

export default function MultiDeviceCollaborative() {
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null);

  // Source paths with fallbacks
  const [padSrc, setPadSrc] = useState('/multi-dev-pad.png');
  const [pcSrc, setPcSrc] = useState('/multi-dev-pc.png');
  const [pdaSrc, setPdaSrc] = useState('/multi-dev-pda.png');

  // Track if we have given up on loading a real image for a device to show high-quality original placeholder underlays
  const [padFailed, setPadFailed] = useState(false);
  const [pcFailed, setPcFailed] = useState(false);
  const [pdaFailed, setPdaFailed] = useState(false);

  const devices = [
    {
      id: 'pad',
      title: 'PAD（横版执行端）',
      subtitle: '现场执行 · 聚焦当前',
      desc: '现场作业聚焦当前工序；设计宽大触控按钮，支持防误触和快捷扫码，打造极致的现场单设备闭环。',
      icon: <Tablet className="w-5 h-5 text-indigo-500 rotate-90" />,
      frameClass: 'w-full bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden',
      imageSrc: padSrc,
      setImageSrc: setPadSrc,
      failed: padFailed,
      setFailed: setPadFailed,
      placeholder: (
        <div className="w-full aspect-[16/10] bg-slate-50/50 flex flex-col p-3 border border-slate-100 rounded-2xl relative overflow-hidden select-none">
          {/* Mock status bar */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100/80 mb-2 shrink-0">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-250 rounded-full animate-pulse" />
              <span className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
            </div>
            <span className="text-[8px] text-slate-350 font-mono">09:00 AM • PAD_OPERATOR</span>
          </div>
          {/* Mock columns layout */}
          <div className="flex flex-1 gap-2 overflow-hidden">
            {/* Sidebar Skeleton */}
            <div className="w-12 bg-slate-150/40 rounded-lg p-1.5 flex flex-col gap-1.5 shrink-0">
              <div className="w-full h-3 bg-indigo-150/80 rounded-md shrink-0" />
              <div className="w-full h-3 bg-slate-200/50 rounded-md shrink-0" />
              <div className="w-full h-3 bg-slate-200/50 rounded-md shrink-0" />
              <div className="w-full h-3 bg-slate-200/50 rounded-md shrink-0" />
            </div>
            {/* Main Area Skeleton */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-6 bg-slate-100 rounded-lg p-1.5 flex items-center justify-between">
                <div className="w-1/3 h-2.5 bg-slate-250 rounded" />
                <div className="w-8 h-2.5 bg-indigo-150/50 rounded" />
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2">
                <div className="bg-white/80 border border-slate-100 rounded-lg p-2 flex flex-col justify-between shadow-3xs">
                  <div className="space-y-1.5">
                    <div className="w-3/4 h-2 bg-slate-200 rounded" />
                    <div className="w-1/2 h-1.5 bg-slate-100 rounded" />
                  </div>
                  <div className="w-full h-6 bg-indigo-50/50 rounded-lg border border-indigo-100/30 flex items-center justify-center">
                    <Tablet className="w-3.5 h-3.5 text-indigo-400 rotate-90" />
                  </div>
                </div>
                <div className="bg-white/80 border border-slate-100 rounded-lg p-2 flex flex-col justify-between shadow-3xs">
                  <div className="space-y-1.5">
                    <div className="w-5/6 h-2 bg-slate-200 rounded" />
                    <div className="w-2/3 h-1.5 bg-slate-100 rounded" />
                  </div>
                  <div className="w-10 h-3.5 bg-slate-150 rounded self-end" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'pc',
      title: 'PC（网页统计管理端）',
      subtitle: '后台批量 · 效率优先',
      desc: '基于表格 and 看板的大数据流式管理；支持快速过滤、批量状态质检确认与多维度报表展示，侧重极高管理效率。',
      icon: <Monitor className="w-5 h-5 text-blue-500" />,
      frameClass: 'w-full bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden',
      imageSrc: pcSrc,
      setImageSrc: setPcSrc,
      failed: pcFailed,
      setFailed: setPcFailed,
      placeholder: (
        <div className="w-full aspect-[16/10] bg-slate-50/50 flex flex-col p-3 border border-slate-100 rounded-2xl relative overflow-hidden select-none">
          {/* Mock Top bar */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100/80 mb-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-red-300 rounded-full" />
              <div className="w-1.5 h-1.5 bg-amber-300 rounded-full" />
              <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />
            </div>
            <span className="text-[7.5px] text-slate-350 font-mono">https://dwk-industrial.com/dashboard</span>
          </div>
          {/* Mock screen layout */}
          <div className="flex flex-1 gap-2 overflow-hidden">
            {/* PC Left navigation list */}
            <div className="w-14 bg-slate-100/70 border-r border-slate-100/50 p-1 rounded-lg flex flex-col gap-1.5 shrink-0">
              <div className="w-full h-2.5 bg-blue-100 rounded" />
              <div className="w-full h-1.5 bg-slate-200 rounded" />
              <div className="w-full h-1.5 bg-slate-200 rounded" />
              <div className="w-full h-1.5 bg-slate-200 rounded" />
            </div>
            {/* PC Main dashboard */}
            <div className="flex-1 flex flex-col gap-2">
              {/* Cards row */}
              <div className="grid grid-cols-3 gap-1.5">
                <div className="bg-white border border-slate-100 rounded p-1 shadow-3xs">
                  <div className="w-6 h-1 bg-slate-200 rounded mb-1" />
                  <div className="w-8 h-2 bg-blue-50/70 rounded" />
                </div>
                <div className="bg-white border border-slate-100 rounded p-1 shadow-3xs">
                  <div className="w-6 h-1 bg-slate-250 rounded mb-1" />
                  <div className="w-8 h-2 bg-slate-100 rounded" />
                </div>
                <div className="bg-white border border-slate-100 rounded p-1 shadow-3xs">
                  <div className="w-6 h-1 bg-slate-250 rounded mb-1" />
                  <div className="w-8 h-2 bg-slate-100 rounded" />
                </div>
              </div>
              {/* Table structure */}
              <div className="flex-1 bg-white border border-slate-100 rounded-lg p-1.5 shadow-4xs overflow-hidden flex flex-col gap-1">
                <div className="w-full h-3.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between px-1 shrink-0">
                  <div className="w-6 h-1.5 bg-slate-250 rounded-xs" />
                  <div className="w-10 h-1.5 bg-slate-250 rounded-xs" />
                </div>
                <div className="flex-1 flex flex-col gap-1 overflow-hidden">
                  <div className="flex justify-between items-center py-0.5 px-1 shrink-0">
                    <div className="w-8 h-1 bg-slate-100 rounded" />
                    <div className="w-10 h-1 bg-slate-100 rounded" />
                  </div>
                  <div className="flex justify-between items-center py-0.5 px-1 shrink-0">
                    <div className="w-6 h-1 bg-slate-100 rounded" />
                    <div className="w-12 h-1 bg-slate-100 rounded" />
                  </div>
                  <div className="flex justify-between items-center py-0.5 px-1 shrink-0">
                    <div className="w-10 h-1 bg-slate-100 rounded" />
                    <div className="w-8 h-1 bg-slate-100 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'pda',
      title: 'PDA（手持作业端）',
      subtitle: '移动作业 · 灵活随行',
      desc: '专为移动巡检与轻量确认打造；高容错单列式数据布局，轻量化卡片视效，支持复杂工业手持设备的握持手单手扫码和操作。',
      icon: <Smartphone className="w-5 h-5 text-emerald-500" />,
      frameClass: 'w-full max-w-[320px] mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden',
      imageSrc: pdaSrc,
      setImageSrc: setPdaSrc,
      failed: pdaFailed,
      setFailed: setPdaFailed,
      placeholder: (
        <div className="w-full aspect-[9/16] bg-slate-50/50 flex flex-col p-4 border border-slate-100 rounded-2xl relative overflow-hidden select-none">
          {/* Stat bar */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100 mb-3.5 shrink-0">
            <span className="text-[8px] text-slate-350 font-mono">PDA TERMINAL</span>
            <div className="flex gap-0.5 items-center">
              <span className="w-1 h-2 bg-slate-200 rounded-xs" />
              <span className="w-1.5 h-2 bg-slate-200 rounded-xs" />
              <span className="w-2 h-2.5 bg-slate-300 rounded-xs animate-pulse" />
            </div>
          </div>
          {/* Mock screen elements */}
          <div className="flex-1 flex flex-col gap-3 overflow-hidden">
            {/* Header circular detail */}
            <div className="bg-white border border-slate-100 rounded-xl p-2 flex items-center justify-between shadow-3xs animate-pulse">
              <div className="flex items-center gap-2">
                <div className="p-1 px-1.5 bg-emerald-50 rounded-md text-emerald-500 flex items-center justify-center">
                  <Smartphone className="w-3 h-3" />
                </div>
                <div className="space-y-1">
                  <div className="w-12 h-2 bg-slate-250 rounded" />
                  <div className="w-8 h-1 bg-slate-150 rounded" />
                </div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            {/* Simulated interactive items */}
            <div className="flex-1 bg-white border border-slate-100 rounded-xl p-2 flex flex-col justify-between shadow-4xs overflow-hidden">
              <div className="flex flex-col gap-1.5">
                <div className="p-1.5 bg-slate-50 rounded-md flex items-center justify-between border border-slate-100">
                  <div className="w-12 h-1.5 bg-slate-250 rounded" />
                  <div className="w-5 h-2 bg-slate-200 rounded-xs" />
                </div>
                <div className="p-1.5 bg-slate-50 rounded-md flex items-center justify-between border border-slate-100">
                  <div className="w-10 h-1.5 bg-slate-250 rounded" />
                  <div className="w-5 h-2 bg-slate-200 rounded-xs" />
                </div>
                <div className="p-1.5 bg-slate-50/60 rounded-md flex items-center justify-between border border-slate-50">
                  <div className="w-14 h-1 bg-slate-200 rounded" />
                  <div className="w-4 h-1.5 bg-slate-100 rounded-xs" />
                </div>
              </div>

              {/* Action Button Skeleton */}
              <div className="w-full h-7 bg-slate-150 rounded-md flex items-center justify-center border border-slate-200/20 shadow-3xs">
                <div className="w-12 h-1.5 bg-slate-300 rounded" />
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const padDevice = devices.find(d => d.id === 'pad');
  const pcDevice = devices.find(d => d.id === 'pc');
  const pdaDevice = devices.find(d => d.id === 'pda');

  return (
    <div className="w-full">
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
                  (e.target as HTMLImageElement).src = "https://placehold.co/1200x800/f8fafc/475569?text=" + encodeURIComponent(zoomImage.alt);
                }}
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center text-white font-sans">
                <p className="text-sm font-semibold">{zoomImage.alt}</p>
                <p className="text-gray-400 text-xs mt-1">点击背景或右上角按钮返回</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid displaying PC & PAD stacked vertically on the left column, PDA standing tall on the right column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column (PC + PAD stacked) - takes 7 parts of width */}
        <div className="lg:col-span-8 flex flex-col gap-6 h-full justify-between">
          
          {/* PC Section Block */}
          {pcDevice && (
            <div className="flex flex-col md:flex-row gap-6 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex-1 items-center">
              
              {/* Graphic Display Area - PC (wide aspect ratio 16:10 or natural content-based) */}
              <div className="flex-1 w-full flex items-center justify-center">
                <div className={pcDevice.frameClass}>
                  {pcDevice.failed ? (
                    pcDevice.placeholder
                  ) : (
                    <div 
                      onClick={() => setZoomImage({ src: pcDevice.imageSrc, alt: `${pcDevice.title} 界面设计图` })}
                      className="w-full h-auto cursor-zoom-in group/terminal bg-white overflow-hidden relative"
                    >
                      <img
                        src={pcDevice.imageSrc}
                        alt={`${pcDevice.title} Screen Preview`}
                        className="w-full h-auto block object-contain transition-transform duration-500 group-hover/terminal:scale-[1.02]"
                        onError={() => {
                          if (pcDevice.imageSrc === `/multi-dev-${pcDevice.id}.png`) {
                            pcDevice.setImageSrc(`/${pcDevice.id}.png`);
                          } else {
                            pcDevice.setFailed(true);
                          }
                        }}
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/terminal:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center z-20">
                        <Maximize2 className="w-5 h-5 text-white mb-1.5" />
                        <span className="text-[11px] text-white font-medium">点击查看高清后台批量大图</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Label & Description Details - Stacked to save vertical height */}
              <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-gray-100/80 pt-4 md:pt-0 md:pl-6 flex flex-col justify-center flex-shrink-0">
                <div className="flex items-center space-x-2.5 mb-2.5">
                  <div className="p-2 bg-blue-50 text-blue-500 rounded-xl">
                    {pcDevice.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{pcDevice.title}</h4>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed font-light">
                  {pcDevice.desc}
                </p>
                <div className="mt-4 flex items-center space-x-2 text-[10px] text-blue-500 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                  <span>管理效率最优，适配宽幅屏幕</span>
                </div>
              </div>
            </div>
          )}

          {/* PAD Section Block */}
          {padDevice && (
            <div className="flex flex-col md:flex-row gap-6 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex-1 items-center">
              
              {/* Graphic Display Area - PAD */}
              <div className="flex-1 w-full flex items-center justify-center">
                <div className={padDevice.frameClass}>
                  {padDevice.failed ? (
                    padDevice.placeholder
                  ) : (
                    <div 
                      onClick={() => setZoomImage({ src: padDevice.imageSrc, alt: `${padDevice.title} 界面设计图` })}
                      className="w-full h-auto cursor-zoom-in group/terminal bg-white overflow-hidden relative"
                    >
                      <img
                        src={padDevice.imageSrc}
                        alt={`${padDevice.title} Screen Preview`}
                        className="w-full h-auto block object-contain transition-transform duration-500 group-hover/terminal:scale-[1.02]"
                        onError={() => {
                          if (padDevice.imageSrc === `/multi-dev-${padDevice.id}.png`) {
                            padDevice.setImageSrc(`/${padDevice.id}.png`);
                          } else {
                            padDevice.setFailed(true);
                          }
                        }}
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/terminal:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center z-20">
                        <Maximize2 className="w-5 h-5 text-white mb-1.5" />
                        <span className="text-[11px] text-white font-medium">点击查看高清执行大图</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Label & Description Details */}
              <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-gray-100/80 pt-4 md:pt-0 md:pl-6 flex flex-col justify-center flex-shrink-0">
                <div className="flex items-center space-x-2.5 mb-2.5">
                  <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl">
                    {padDevice.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{padDevice.title}</h4>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed font-light">
                  {padDevice.desc}
                </p>
                <div className="mt-4 flex items-center space-x-2 text-[10px] text-indigo-500 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                  <span>触控优化，高对比度现场适配</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column (PDA tall display) - takes 5 parts of width to create a solid boundary quadrilateral */}
        <div className="lg:col-span-4 h-full">
          {pdaDevice && (
            <div className="flex flex-col h-full bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 justify-between">
              
              {/* PDA Vertical Preview Container */}
              <div className="flex-1 flex items-center justify-center mb-6 w-full">
                <div className={pdaDevice.frameClass}>
                  {pdaDevice.failed ? (
                    pdaDevice.placeholder
                  ) : (
                    <div 
                      onClick={() => setZoomImage({ src: pdaDevice.imageSrc, alt: `${pdaDevice.title} 界面设计图` })}
                      className="w-full h-auto cursor-zoom-in group/terminal bg-white overflow-hidden relative"
                    >
                      <img
                        src={pdaDevice.imageSrc}
                        alt={`${pdaDevice.title} Screen Preview`}
                        className="w-full h-auto block object-contain transition-transform duration-500 group-hover/terminal:scale-[1.02]"
                        onError={() => {
                          if (pdaDevice.imageSrc === `/multi-dev-${pdaDevice.id}.png`) {
                            pdaDevice.setImageSrc(`/${pdaDevice.id}.png`);
                          } else if (pdaDevice.imageSrc === `/${pdaDevice.id}.png`) {
                            pdaDevice.setImageSrc('/pda-terminal.png');
                          } else {
                            pdaDevice.setFailed(true);
                          }
                        }}
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/terminal:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center z-20">
                        <Maximize2 className="w-5 h-5 text-white mb-1.5" />
                        <span className="text-[11px] text-white font-medium">点击查看高清移动工作流</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom label + description matching the solid quadrilateral footer */}
              <div className="border-t border-gray-100/80 pt-5 flex-shrink-0">
                <div className="flex items-center space-x-2.5 mb-2.5">
                  <div className="p-2 bg-emerald-50 text-emerald-500 rounded-xl">
                    {pdaDevice.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{pdaDevice.title}</h4>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed font-light">
                  {pdaDevice.desc}
                </p>
                <div className="mt-4 flex items-center space-x-2 text-[10px] text-emerald-600 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>随身灵活，完美单手握持扫码</span>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
