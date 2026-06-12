import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles,
  SearchCode,
  Maximize2,
  X
} from 'lucide-react';

export default function MobileAppManagement() {
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null);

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
                referrerPolicy="no-referrer"
              />
              
              <div className="mt-4 text-center">
                <p className="text-white text-sm font-semibold">{zoomImage.alt}</p>
                <p className="text-gray-400 text-xs mt-1">点击背景或右上角按钮关闭</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Workspace comparison wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* PM's Prototype slide container */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-white rounded-[2rem] border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-2.5 py-1 rounded-full">
                Before
              </span>
              <h4 className="text-sm font-bold text-gray-900">PM的原型图</h4>
            </div>
            
            {/* Visual image block with click-to-zoom */}
            <div 
              onClick={() => setZoomImage({ src: '/pm-prototype-1.png', alt: '产品经理的原型规划 (Before)' })}
              className="aspect-[4/3] w-full mb-6 relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-55/30 cursor-zoom-in group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src="/pm-prototype-1.png"
                alt="PM's Prototype"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with zoom instructions */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2 text-xs text-gray-900 font-medium shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>点击查看高清大图</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100/80 pt-4">
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              产品经理提供的原型，字段被扁平地罗列在右侧抽屉，页面缺乏逻辑层级：
            </p>
            <ul className="text-xs text-red-500 font-mono mt-3 space-y-1 bg-red-50/50 p-3 rounded-xl border border-red-50">
              <li>字段被直接平铺，未按真正业务作业流程重组</li>
              <li>套件、位置、对象各表单逻辑割裂，无法闭环</li>
              <li>体验逻辑不通，导致业务专家难以独立上手配置</li>
            </ul>
          </div>
        </div>

        {/* Designer's Interactive Design solution container */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-gradient-to-br from-blue-50/20 via-white to-sky-50/10 rounded-[2.5rem] border border-blue-100/40 p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-500 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors pointer-events-none" />
          
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">
                  After
                </span>
                <h4 className="text-sm font-bold text-gray-900">我的交互重塑设计</h4>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 font-bold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                实现业务闭环
              </span>
            </div>

            {/* Split Grid for image and descriptions side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start h-full">
              {/* Left Column: Image with full alignment height */}
              <div className="md:col-span-7 flex flex-col justify-start">
                {/* Visual image block with click-to-zoom */}
                <div 
                  onClick={() => setZoomImage({ src: '/my-design-1.png', alt: '我重构后的交互配置工具设计 (After)' })}
                  className="aspect-[4/3] w-full relative overflow-hidden rounded-2xl border border-blue-100/50 bg-gray-55 cursor-zoom-in group shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <img
                    src="/my-design-1.png"
                    alt="My Interactive Design"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay with zoom instructions */}
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-blue-600/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2 text-xs text-white font-medium shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>点击查看高清设计图</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Descriptions & Lists */}
              <div className="md:col-span-5 flex flex-col justify-between md:aspect-[20/21] space-y-6 md:space-y-0 self-start">
                {/* Top Part: Aligned to the top of the design image */}
                <div className="text-xs md:text-sm text-gray-600 leading-relaxed font-light space-y-1.5">
                  <p className="text-black font-semibold">将离散的数据结构转化为直观、可操作的工作流。</p>
                  <p>我通过对业务流程的深度拆解重组，提供全套精细的可配置套件：</p>
                </div>
                
                {/* Bottom Part: Aligned to the bottom of the design image */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-50 p-1.5 rounded-lg text-blue-500 mt-0.5 shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 leading-none mb-1">按任务流程重组 (WYSIWYG)</h5>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">首创“业务套件”概念，提供即见即所得的极简组装，配置门槛大幅降级成组装业务。</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-emerald-50 p-1.5 rounded-lg text-emerald-500 mt-0.5 shrink-0">
                      <SearchCode className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 leading-none mb-1">精细化业务属性拆解</h5>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">精细覆盖称重、装箱、多周转箱等个性业务开关，全方位满足多车间的动态流程闭环。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-row flex-wrap items-center gap-1.5 pt-4 mt-6 border-t border-blue-100/30">
              {['任务流程重组', '数据结构闭环', '实时渲染', '自主配置', '交互提效'].map(tag => (
                <span key={tag} className="text-[10px] text-blue-600 bg-blue-50/70 border border-blue-100 flex-shrink-0 px-2.5 py-0.5 rounded-md font-medium">
                  #{tag}
                </span>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
