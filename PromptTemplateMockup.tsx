import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Settings, 
  Upload, 
  Play, 
  Check, 
  Sliders, 
  ChevronDown, 
  Eye, 
  RefreshCw, 
  Layout, 
  Compass, 
  Zap, 
  Layers,
  Sparkles,
  Database
} from 'lucide-react';

interface RecognitionType {
  id: 'digital' | 'pointer' | 'liquid' | 'status' | 'text';
  name: string;
  subtitle: string;
  description: string;
}

const RECOGNITION_TYPES: RecognitionType[] = [
  {
    id: 'digital',
    name: '数字仪表盘',
    subtitle: '电子屏、液晶面板读数',
    description: '自动寻找发光字符极低误报，适合各工业表盘。'
  },
  {
    id: 'pointer',
    name: '指针仪表盘',
    subtitle: '压力表、指针式仪表',
    description: '标记物理指针对准点、零刻度，自动量算折合结果。'
  },
  {
    id: 'liquid',
    name: '液柱仪表',
    subtitle: '温度计、玻璃管式液位计',
    description: '识别半透明红/蓝液体填充高度，进行比例标定。'
  },
  {
    id: 'status',
    name: '状态/标签判断',
    subtitle: '指示灯、标签状态色',
    description: '监控多段异常报警灯颜色、开关位置及安全铭牌。'
  },
  {
    id: 'text',
    name: '通用文本提取',
    subtitle: '铭牌、条码、纸质单据',
    description: '对区域内的全印刷实体段落进行光学高精度OCR字符拉取。'
  }
];

export default function PromptTemplateMockup() {
  const [selectedType, setSelectedType] = useState<'digital' | 'pointer' | 'liquid' | 'status' | 'text'>('digital');
  const [decimalPlace, setDecimalPlace] = useState<'0' | '1' | '2'>('1');
  const [ignoreUnit, setIgnoreUnit] = useState<boolean>(true);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');

  // Auto-generate prompt content when selections change
  useEffect(() => {
    let prompt = '';
    if (selectedType === 'digital') {
      prompt = `请分析全图，提取数字读数。聚焦虚线蓝色框选区域，`;
      if (ignoreUnit) {
        prompt += '忽略最后的单位字符(如kWh, MPa, %)，';
      } else {
        prompt += '同时读取对应的物理量单位(如kWh, MPa)，';
      }
      if (decimalPlace === '0') {
        prompt += '保留整型数值，不带小数。';
      } else {
        prompt += `保留${decimalPlace}位小数精度，最终只返回最终数值。`;
      }
    } else if (selectedType === 'pointer') {
      prompt = `请分析圆盘压力表，定位红色指针旋转指向角度。`;
      prompt += `结合底端零刻度和顶端满程(1.6MPa)计算折合数值。`;
      if (ignoreUnit) prompt += '忽略单位MPa，只返回具体读数。';
    } else if (selectedType === 'liquid') {
      prompt = `请识别玻璃管温度计，定位红/蓝色液壁上边缘高度。`;
      prompt += `对齐左右两侧标高刻度线，估算液位百分率与拟合温度。`;
    } else if (selectedType === 'status') {
      prompt = `请识别状态控制器的红黄绿三色信号灯。`;
      prompt += `分析最底部灯球是否处于绿色点亮状态。若绿灯亮起返回'正常运行'，红灯亮起返回'故障关停'。`;
    } else {
      prompt = `请执行高精度文字OCR。对选定的机器名牌区域进行文本提取，`;
      prompt += `保留大写字母和数字，去除油污噪点干扰，精确至每排编号。`;
    }
    setCustomPrompt(prompt);
  }, [selectedType, decimalPlace, ignoreUnit]);

  const handleTest = () => {
    setIsTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setIsTesting(false);
      if (selectedType === 'digital') {
        setTestResult(`【测试通过】 读取值: ${decimalPlace === '0' ? '31' : decimalPlace === '1' ? '31.5' : '31.52'}${ignoreUnit ? '' : ' kWh'}`);
      } else if (selectedType === 'pointer') {
        setTestResult(`【测试通过】 指针测量值: 0.64 ${ignoreUnit ? '' : ' MPa'} (在 0.6 - 0.7 正常区间)`);
      } else if (selectedType === 'liquid') {
        setTestResult(`【测试通过】 液柱刻度读取: 36.5 ℃ (比例 72.8%)`);
      } else if (selectedType === 'status') {
        setTestResult(`【测试通过】 状态判明: "正常运行" (绿色三阶柱激活亮起)`);
      } else {
        setTestResult(`【测试通过】 铭牌OCR读取: "SN-9051-2026B"`);
      }
    }, 1200);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div id="prompt-template-mockup" className="w-full h-full flex flex-col bg-[#fcfdfe] rounded-2xl border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.04)] overflow-hidden text-left relative">
      
      {/* 1. Header Toolbar mimicking software frame */}
      <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          {/* Mac-style Window circles */}
          <div className="flex gap-1.5 mr-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black">
            PROMPT CONSOLE v1.4
          </span>
        </div>
        
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse" />
          <span className="text-[9px] text-sky-600 font-bold tracking-wide">草料AI编译器嵌入</span>
        </div>
      </div>

      {/* 2. Interactive Columns inside the component */}
      <div className="flex flex-1 min-h-0 divide-x divide-slate-100 flex-col md:flex-row">
        
        {/* LEFT COLUMN: Recognition Type Selector */}
        <div className="w-full md:w-[130px] p-2.5 bg-slate-50/50 flex flex-col gap-1 shrink-0 select-none">
          <div className="px-1.5 py-1 mb-1 border-b border-slate-100">
            <span className="text-[8.5px] font-extrabold text-slate-400 uppercase tracking-widest">识别类型</span>
          </div>
          <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0 scrollbar-none">
            {RECOGNITION_TYPES.map((type) => {
              const active = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => {
                    setSelectedType(type.id);
                    setTestResult(null);
                  }}
                  className={`flex flex-col text-left px-2 py-1.5 rounded-lg border transition-all pointer-events-auto cursor-pointer focus:outline-none whitespace-nowrap md:whitespace-normal shrink-0 ${
                    active 
                      ? 'bg-blue-600/95 border-blue-600 text-white shadow-xs' 
                      : 'bg-white border-slate-200/55 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[9.5px] font-extrabold tracking-tight ${active ? 'text-white' : 'text-slate-800'}`}>
                    {type.name}
                  </span>
                  <span className={`text-[7.5px] mt-0.5 pointer-events-none md:block hidden leading-tight ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                    {type.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
          
          <div className="mt-auto pt-2 border-t border-slate-200/50 hidden md:flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-[8.5px] text-slate-400 rounded p-1 bg-white border border-slate-200/20 shadow-3xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
              <span>智能合成预设</span>
            </div>
          </div>
        </div>

        {/* RIGHT MAIN WORKSPACE */}
        <div className="flex-1 p-3.5 flex flex-col gap-3 min-h-0 bg-white">
          
          {/* Header of Section */}
          <div className="flex items-center gap-1.5 border-l-2 border-blue-500 pl-2">
            <span className="text-[11px] font-black text-slate-800 tracking-tight">可视化配置与智能圈选</span>
          </div>

          <p className="text-[9px] text-slate-400 leading-normal -mt-1 selection:bg-slate-100">
            请基于下方参考图调整框选定位，AI将自动在后台合成为结构化 Prompt 逻辑。
          </p>

          {/* DYNAMIC SCREEN PREVIEW OR WORKSPACE CANVAS */}
          <div className="relative w-full h-[110px] bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center p-2 group shadow-inner">
            {/* Background Matrix Pattern representing scanning workspace */}
            <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(240, 240, 255, 0.4) 1px, transparent 1px)', backgroundSize: '8px 8px' }} />
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/20 to-transparent text-[7px] text-slate-500 px-2 flex justify-between font-mono select-none pointer-events-none">
              <span>CH_1 // INSTRUMENT_CALIBRATION_STAGE</span>
              <span>ZOOM: 100%</span>
            </div>

            {/* Render different high fidelity instruments based on chosen type */}
            <AnimatePresence mode="wait">
              {selectedType === 'digital' && (
                <motion.div 
                  key="digital"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex flex-col items-center justify-center"
                >
                  {/* Digital LCD Meter Case Box */}
                  <div className="w-48 h-16 bg-[#1a1c1e] rounded-lg border border-slate-700/60 flex items-center justify-between px-3 md:px-4 shadow-xl select-none">
                    <div className="flex flex-col justify-center text-left">
                      <span className="text-[6px] text-slate-500 font-mono tracking-widest uppercase">THREE-PHASE SMART METER</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {/* LCD Glass Face Backlight */}
                        <div className="bg-[#a3dc96] border border-emerald-900/10 rounded px-1.5 py-0.5 flex gap-0.5 items-center font-mono text-[11px] font-black text-slate-800 shadow-inner">
                          <span>0</span>
                          <span>0</span>
                          <span>3</span>
                          <span>1</span>
                          <span className="text-emerald-950 font-sans tracking-tighter">.</span>
                          <span>5</span>
                          <span className="text-[6.5px] tracking-normal text-slate-600 bg-emerald-900/10 px-0.5 rounded ml-1 scale-90 font-sans">kWh</span>
                        </div>
                      </div>
                    </div>

                    {/* Small industrial detail LED red dot */}
                    <div className="flex flex-col items-center gap-1 ml-2">
                      <div className="w-1.5 h-1.5 bg-red-650 rounded-full animate-ping" />
                      <span className="text-[5px] text-slate-400 font-mono">PULSE</span>
                    </div>
                  </div>

                  {/* Bounding Crop Overlay box with blue dashes */}
                  <div className="absolute -inset-x-1.5 inset-y-1 border border-dashed border-blue-500 bg-blue-500/10 rounded flex items-center shadow-[0_0_15px_rgba(59,130,246,0.25)] pointer-events-none">
                    {/* Scanner line going up and down inside box */}
                    <motion.div 
                      animate={{ y: [-15, 15, -15] }} 
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }} 
                      className="absolute left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_#38bdf8] opacity-75" 
                    />
                    {/* Tiny crop dots */}
                    <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    
                    <span className="absolute bottom-[-14px] left-1/2 transform -translate-x-1/2 text-[6.5px] bg-blue-600 text-white font-extrabold px-1 rounded shadow-md font-sans whitespace-nowrap scale-90 uppercase">
                      配置热区: [{decimalPlace}位小数]
                    </span>
                  </div>
                </motion.div>
              )}

              {selectedType === 'pointer' && (
                <motion.div 
                  key="pointer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex flex-col items-center justify-center -mt-1"
                >
                  {/* Pointer Circular Dial Gauge */}
                  <div className="w-20 h-20 bg-slate-50 border-4 border-slate-700/80 rounded-full flex flex-col items-center justify-center shadow-lg relative p-1.5 select-none">
                    <div className="absolute inset-0.5 border border-dashed border-slate-300 rounded-full" />
                    <span className="text-[4px] font-black text-slate-400 absolute top-2 font-mono">MPa GAUGE</span>
                    
                    {/* Center spindle axis pin */}
                    <div className="w-2 h-2 rounded-full bg-slate-800 border border-slate-500 z-10" />

                    {/* Scale ticks */}
                    <div className="absolute top-1 w-0.5 h-1.5 bg-slate-600" />
                    <div className="absolute bottom-1 w-0.5 h-1.5 bg-slate-600" />
                    <div className="absolute left-1 h-0.5 w-1.5 bg-slate-600" />
                    <div className="absolute right-1 h-0.5 w-1.5 bg-slate-600" />

                    {/* Pointer Red Needle animated angle */}
                    <motion.div 
                      animate={{ rotate: [120, 160, 115, 145, 120] }} 
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-8.5 h-0.5 bg-red-500 origin-left left-[40px] rounded-full shadow-3xs"
                      style={{ transformOrigin: '0% 50%' }}
                    />

                    {/* Gauge metrics label */}
                    <span className="text-[5px] text-slate-500 font-bold absolute bottom-2.5 bg-slate-200/50 px-1 py-0.2 rounded">1.6MPa</span>
                  </div>

                  {/* Rectangle selection mask bounding the top half angle sweep */}
                  <div className="absolute -top-1 -left-2 w-24 h-16 border border-[#22c55e] bg-[#22c55e]/15 rounded flex items-center justify-between shadow-[0_0_10px_rgba(34,197,94,0.2)] pointer-events-none">
                    <motion.div 
                      animate={{ opacity: [0.3, 0.8, 0.3] }} 
                      transition={{ duration: 1.5, repeat: Infinity }} 
                      className="absolute inset-0 bg-green-500/5" 
                    />
                    <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-green-600 rounded-full" />
                    <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-green-600 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-green-600 rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-green-600 rounded-full" />
                    
                    <span className="absolute bottom-[-14px] left-1/2 transform -translate-x-1/2 text-[6.5px] bg-[#22c55e] text-white font-extrabold px-1 rounded shadow-md whitespace-nowrap scale-90 uppercase">
                      量程圈选.指针校正
                    </span>
                  </div>
                </motion.div>
              )}

              {selectedType === 'liquid' && (
                <motion.div 
                  key="liquid"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex items-center justify-center select-none"
                >
                  {/* Thermometer scale frame */}
                  <div className="w-12 h-20 bg-slate-50 border border-slate-300 rounded flex gap-1 items-center justify-center relative px-2 shadow-sm">
                    {/* Numbers ticks */}
                    <div className="flex flex-col justify-between h-full text-[4px] font-mono font-bold text-slate-450 z-10 py-1 py-1">
                      <span>100</span>
                      <span>80</span>
                      <span>60</span>
                      <span>40</span>
                      <span>20</span>
                      <span>0</span>
                    </div>

                    {/* Tube */}
                    <div className="w-2.5 h-full bg-slate-200 border border-slate-300 rounded-full relative overflow-hidden">
                      {/* Active Blue fluid column */}
                      <motion.div 
                        animate={{ height: ['60%', '76%', '60%'] }} 
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute bottom-0 left-0 right-0 bg-[#0284c7] hover:bg-sky-500 shadow-md flex items-top justify-center"
                      >
                        <span className="w-1 h-3 bg-white/30 rounded-full mt-1" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Bounding box over top of thermometer column meniscus */}
                  <div className="absolute top-1.5 -left-1 w-14 h-11 border border-blue-500 bg-blue-500/10 rounded flex items-center justify-between shadow-[0_0_12px_rgba(59,130,246,0.2)] pointer-events-none animate-pulse">
                    <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-blue-600 rounded-full" />
                    
                    <span className="absolute top-[-14px] left-1/2 transform -translate-x-1/2 text-[6.5px] bg-[#0284c7] text-white font-extrabold px-1 rounded shadow whitespace-nowrap scale-90 uppercase">
                      刻度标定: 液面液相
                    </span>
                  </div>
                </motion.div>
              )}

              {selectedType === 'status' && (
                <motion.div 
                  key="status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex items-center justify-center select-none"
                >
                  {/* Status Stack Light Tower */}
                  <div className="w-10 h-20 bg-slate-800 border border-slate-700/80 rounded-xl flex flex-col gap-1 items-center justify-center p-2.5 shadow-md">
                    {/* Layer 1: Red (Inactive) */}
                    <div className="w-5 h-4 rounded-full bg-red-950/80 border border-red-900 flex items-center justify-center">
                      <div className="w-2.5 h-2 bg-red-900/30 rounded-full" />
                    </div>

                    {/* Layer 2: Yellow (Inactive) */}
                    <div className="w-5 h-4 rounded-full bg-amber-950/80 border border-amber-900 flex items-center justify-center">
                      <div className="w-2.5 h-2 bg-amber-900/30 rounded-full" />
                    </div>

                    {/* Layer 3: Green (Glowing actively!) */}
                    <div className="w-5 h-4 rounded-full bg-emerald-500 border border-emerald-400 flex items-center justify-center relative shadow-[0_0_12px_rgba(16,185,129,0.7)]">
                      {/* Flashing Inner Element */}
                      <motion.div 
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-3.5 h-2.5 bg-white/40 rounded-full filter blur-3xs animate-pulse" 
                      />
                    </div>
                  </div>

                  {/* Bounding Box to detect Green Light color */}
                  <div className="absolute bottom-1 -left-1 w-12 h-8 border border-emerald-500 bg-emerald-500/10 rounded flex items-center justify-between shadow-[0_0_10px_rgba(16,185,129,0.2)] pointer-events-none">
                    <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-emerald-600 rounded-full" />
                    <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-emerald-600 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-emerald-600 rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-emerald-600 rounded-full" />
                    
                    <span className="absolute right-[-24px] top-1.5 text-[6px] bg-emerald-600 text-white font-extrabold px-1 py-0.5 rounded shadow whitespace-nowrap scale-90 uppercase">
                      状态判断色-LED
                    </span>
                  </div>
                </motion.div>
              )}

              {selectedType === 'text' && (
                <motion.div 
                  key="text"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex items-center justify-center select-none"
                >
                  {/* Metal Machine Nameplate License Label */}
                  <div className="w-48 h-16 bg-gradient-to-br from-slate-200 to-slate-100 rounded-sm border-[3px] border-slate-300 p-1.5 flex flex-col justify-between shadow-md">
                    {/* Metal screws detail */}
                    <div className="absolute top-1 left-1.5 w-1 h-1 rounded-full bg-slate-400 border border-slate-500" />
                    <div className="absolute top-1 right-1.5 w-1 h-1 rounded-full bg-slate-400 border border-slate-500" />
                    <div className="absolute bottom-1 left-1.5 w-1 h-1 rounded-full bg-slate-400 border border-slate-500" />
                    <div className="absolute bottom-1 right-1.5 w-1 h-1 rounded-full bg-slate-400 border border-slate-500" />

                    <div className="flex justify-between items-center px-1 border-b border-slate-300 pb-0.5">
                      <span className="text-[5px] font-black text-slate-800 tracking-wider">ROBOTIC LOGISTIC UNIT S-90A</span>
                      <span className="text-[4px] font-mono text-slate-450">MADE IN GERMANY</span>
                    </div>

                    <div className="flex flex-col gap-0.5 mt-1 px-1">
                      <span className="text-[4px] text-slate-500">TYPE REFERENCE: SE-RM11</span>
                      {/* Critical OCR target text */}
                      <span className="text-[9px] font-mono font-black text-slate-800 bg-white/70 px-1 border border-slate-200/90 rounded tracking-wider leading-none">
                        SN-9051-2026B
                      </span>
                    </div>
                  </div>

                  {/* Bounding box tightly bounding the Serial Number text */}
                  <div className="absolute bottom-1 -left-1 w-50 h-6 border border-pink-500 bg-pink-500/10 rounded flex items-center justify-between shadow-[0_0_12px_rgba(236,72,153,0.2)] pointer-events-none">
                    <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-pink-600 rounded-full" />
                    <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-pink-600 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-pink-600 rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-pink-600 rounded-full" />
                    
                    <span className="absolute top-[-14px] left-1/2 transform -translate-x-1/2 text-[6px] bg-pink-600 text-white font-extrabold px-1 rounded shadow whitespace-nowrap scale-90 uppercase">
                      实体OCR文本定位
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick action button container overlay */}
            <div className="absolute right-2.5 bottom-2 flex gap-1 z-10 pointer-events-auto select-none">
              <button 
                onClick={handleTest}
                disabled={isTesting}
                className="bg-black/80 hover:bg-blue-600 border border-white/10 rounded px-2 py-1 text-[8.5px] font-bold text-white flex items-center gap-1 cursor-pointer transition-colors"
              >
                {isTesting ? (
                  <RefreshCw className="w-3 h-3 animate-spin text-white" />
                ) : (
                  <Play className="w-2.5 h-2.5 text-blue-400 fill-blue-450" />
                )}
                <span>{isTesting ? '推理中...' : '在线跑通'}</span>
              </button>
            </div>
          </div>

          {/* DYNAMIC SETTINGS PANEL */}
          <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/40 grid grid-cols-2 gap-2 text-[9.5px]">
            {/* Decimal Config Dropdown */}
            {selectedType === 'digital' ? (
              <div className="flex flex-col gap-0.5 text-left">
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">小数点位置</span>
                <div className="relative">
                  <select 
                    value={decimalPlace}
                    onChange={(e) => {
                      setDecimalPlace(e.target.value as '0' | '1' | '2');
                      setTestResult(null);
                    }}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-700 font-bold pr-5 appearance-none focus:outline-none pointer-events-auto cursor-pointer text-xs"
                  >
                    <option value="0">不需要 (如:0031)</option>
                    <option value="1">1位小数 (如:31.5)</option>
                    <option value="2">2位小数 (如:31.52)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-0.5 text-left opacity-60">
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">微调控制</span>
                <div className="bg-slate-100 rounded px-2 py-1 text-slate-500 font-medium text-[10px] leading-relaxed select-none">
                  在画圈区域内置校对
                </div>
              </div>
            )}

            {/* Ignored Unit Switch Toggle */}
            <div className="flex flex-col gap-0.5 text-left">
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">物理量过滤</span>
              <button
                onClick={() => {
                  setIgnoreUnit(!ignoreUnit);
                  setTestResult(null);
                }}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 flex items-center justify-between text-slate-700 pointer-events-auto cursor-pointer font-extrabold focus:outline-none text-xs"
              >
                <span>忽略单位</span>
                <div className={`w-6.5 h-3.5 rounded-full p-0.5 transition-colors ${ignoreUnit ? 'bg-blue-600' : 'bg-slate-300'}`}>
                  <div className={`w-2.5 h-2.5 bg-white rounded-full shadow-3xs transition-transform ${ignoreUnit ? 'translate-x-3' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>
          </div>

          {/* DYNAMIC SYNTHESIZED PROMPT BOX (Reduced Whitespace thoroughly!) */}
          <div className="flex flex-col gap-1 w-full text-left bg-slate-50/70 border border-slate-200/50 rounded-xl p-3 flex-1 relative min-h-[75px]">
            <div className="flex justify-between items-center text-[8px] font-black tracking-widest text-slate-400 uppercase mb-0.5 select-none">
              <span>动态合成 PROMPT 提示词</span>
              <span className="text-[#3b82f6] text-[7.5px] bg-blue-50 border border-blue-100 px-1 rounded font-mono font-bold">AUTOMATIC v2</span>
            </div>

            <div className="text-[10px] text-slate-600 font-medium leading-relaxed select-text tracking-wide selection:bg-blue-100/50">
              {customPrompt}
            </div>

            <div className="text-[7.5px] text-slate-400 font-semibold select-none border-t border-slate-100 pt-1.5 mt-auto">
              ※ 改动上方圈选位置或基础设置后，本项文字模版将毫秒级自愈更新，防止大算力过劳飘移。
            </div>
          </div>

          {/* BOTTOM BUTTON BAR (CRA & TEST) */}
          <div className="flex items-center justify-between pt-1 select-none">
            <div className="text-[8.5px] font-extrabold text-slate-450 flex items-center gap-1 font-mono">
              <Database className="w-3 h-3 text-slate-400" />
              <span>SCHEMA_OUT: STRUCTURED_JSON</span>
            </div>

            <div className="flex items-center gap-2 pointer-events-auto">
              <button 
                onClick={handleTest}
                disabled={isTesting}
                className="px-2.5 py-1.5 border border-slate-300/80 hover:border-slate-400 text-slate-700 hover:text-slate-900 rounded-lg text-[9.5px] font-extrabold flex items-center gap-1 shadow-3xs cursor-pointer transition-colors bg-white focus:outline-none"
              >
                <Play className="w-3 h-3 text-slate-500 fill-slate-500/10" />
                <span>运行测试</span>
              </button>

              <button 
                onClick={handleSave}
                disabled={isSaved}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-[9.5px] font-black flex items-center gap-1 cursor-pointer transition-all active:scale-98 shadow-xs focus:outline-none"
              >
                {isSaved ? <Check className="w-3 h-3" /> : null}
                <span>{isSaved ? '模板已保存' : '保存模板'}</span>
              </button>
            </div>
          </div>

          {/* Floating Live Test Output Console Overlay */}
          <AnimatePresence>
            {testResult && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute left-4 right-4 bottom-14 bg-slate-900/98 backdrop-blur-sm border border-slate-800 p-2.5 rounded-lg flex items-center justify-between text-[10px] text-slate-300 shadow-xl z-30"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping shrink-0" />
                  <span className="font-mono text-emerald-400 font-bold shrink-0">{testResult}</span>
                </div>
                <button 
                  onClick={() => setTestResult(null)}
                  className="text-slate-500 hover:text-white transition-colors cursor-pointer text-[8px] underline border-none bg-none focus:outline-none"
                >
                  清除
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
