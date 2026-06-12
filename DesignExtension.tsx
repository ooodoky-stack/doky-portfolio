import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Watch, 
  Tv, 
  GitBranch, 
  BookOpen, 
  Plus, 
  Trash2, 
  Layers, 
  ArrowRight, 
  Grid, 
  Upload, 
  Smartphone, 
  Check, 
  CheckCircle2, 
  Sliders, 
  Compass, 
  Inbox,
  AlertCircle,
  Activity,
  UserCheck,
  ChevronRight,
  FileText,
  X,
  Maximize2,
  Eye
} from 'lucide-react';

// --- Type Declarations ---
type ActiveSubSection = 'interactive-front' | 'complex-logic' | 'methodology';

interface WatchNode {
  id: string;
  label: string;
  type: 'action' | 'process' | 'system';
  children?: string[];
}

interface TreeItem {
  id: string;
  label: string;
  type: 'manual' | 'dictionary';
  level: number;
  children: TreeItem[];
}

export default function DesignExtension() {
  const [activeTab, setActiveTab] = useState<ActiveSubSection>('interactive-front');
  
  // File upload state triggers
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({});
  const [activeTreeDraftTab, setActiveTreeDraftTab] = useState<'pm' | 'spec' | 'design'>('spec');
  const [activeWatchDraftTab, setActiveWatchDraftTab] = useState<'mindmap' | 'flowchart'>('mindmap');
  const [isMindmapLoaded, setIsMindmapLoaded] = useState<boolean>(false);
  const [isFlowchartLoaded, setIsFlowchartLoaded] = useState<boolean>(false);
  const [isTreePmLoaded, setIsTreePmLoaded] = useState<boolean>(false);
  const [isTreeSpecLoaded, setIsTreeSpecLoaded] = useState<boolean>(false);
  const [isTreeDesignLoaded, setIsTreeDesignLoaded] = useState<boolean>(false);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null);
  
  const handleImageUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImages(prev => ({ ...prev, [key]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ==========================================
  // SECTION 2: 数据树构建 (Data Tree Playground)
  // ==========================================
  const [treeData, setTreeData] = useState<TreeItem[]>([
    {
      id: 'node-root-1',
      label: '起始节点: 仓储配货中心',
      type: 'manual',
      level: 1,
      children: [
        {
          id: 'node-child-1-1',
          label: '二级区域: 智能分拣仓B',
          type: 'dictionary',
          level: 2,
          children: [
            {
              id: 'node-child-1-1-1',
              label: '三级位置: 1号重锤库位',
              type: 'manual',
              level: 3,
              children: []
            }
          ]
        },
        {
          id: 'node-child-1-2',
          label: '二级区域: 户外暂存棚',
          type: 'dictionary',
          level: 2,
          children: []
        }
      ]
    },
    {
      id: 'node-root-2',
      label: '结束节点: 智造一号车间',
      type: 'manual',
      level: 1,
      children: []
    }
  ]);

  const [addingToParentId, setAddingToParentId] = useState<string | null>(null);
  const [newNodeName, setNewNodeName] = useState("");
  const [newNodeType, setNewNodeType] = useState<'manual' | 'dictionary'>('manual');
  const [treeValidationMsg, setTreeValidationMsg] = useState<string | null>(null);

  const dictionaryOptions = [
    "AGV自动化转移通道",
    "焊接工作站二组",
    "质检快测专区",
    "成品真空裹包位",
    "现场物料中转线"
  ];

  const addNodeToTree = (nodes: TreeItem[], parentId: string, newItem: TreeItem): boolean => {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === parentId) {
        if (nodes[i].level >= 3) {
          setTreeValidationMsg("❌ 已达最多 3 层深度，符合工业软件的树状最深嵌套约束。");
          return false;
        }
        nodes[i].children.push(newItem);
        setTreeValidationMsg(`✓ 成功向 [${nodes[i].label}] 添加子节点 [${newItem.label}]`);
        return true;
      }
      if (nodes[i].children.length > 0) {
        const found = addNodeToTree(nodes[i].children, parentId, newItem);
        if (found) return true;
      }
    }
    return false;
  };

  const deleteNodeFromTree = (nodes: TreeItem[], idToDelete: string): TreeItem[] => {
    return nodes
      .filter(n => n.id !== idToDelete)
      .map(n => ({
        ...n,
        children: deleteNodeFromTree(n.children, idToDelete)
      }));
  };

  const handleAddNewNode = () => {
    if (!addingToParentId) return;
    const finalName = newNodeType === 'dictionary' ? newNodeName || dictionaryOptions[0] : newNodeName || "未命名新节点";
    
    // Check if empty
    if (newNodeType === 'manual' && !newNodeName.trim()) {
      setTreeValidationMsg("⚠️ 节点名称不能为空，请在手动模式下输入名称。");
      return;
    }

    const parentLevel = findNodeLevel(treeData, addingToParentId);
    if (parentLevel === 3) {
      setTreeValidationMsg("❌ 无法添加：限制最大深度3层，防止现场工人界面信息失重崩溃。");
      setAddingToParentId(null);
      setNewNodeName("");
      return;
    }

    const createdNode: TreeItem = {
      id: `node-${Date.now()}`,
      label: finalName,
      type: newNodeType,
      level: parentLevel + 1,
      children: []
    };

    const newTree = JSON.parse(JSON.stringify(treeData));
    addNodeToTree(newTree, addingToParentId, createdNode);
    setTreeData(newTree);
    
    // Clear Form
    setAddingToParentId(null);
    setNewNodeName("");
    setTimeout(() => setTreeValidationMsg(null), 3500);
  };

  const findNodeLevel = (nodes: TreeItem[], id: string): number => {
    for (let n of nodes) {
      if (n.id === id) return n.level;
      if (n.children.length > 0) {
        const lvl = findNodeLevel(n.children, id);
        if (lvl !== 0) return lvl;
      }
    }
    return 0;
  };

  const handleDeleteNode = (id: string) => {
    const freshTree = deleteNodeFromTree(treeData, id);
    setTreeData(freshTree);
    setTreeValidationMsg("✓ 节点已删除，上下级拓扑流自适应复原");
    setTimeout(() => setTreeValidationMsg(null), 3000);
  };

  // ==========================================
  // SECTION 3: 方法沉淀 Documents
  // ==========================================
  const [selectedDocId, setSelectedDocId] = useState<string>('doc-observe');
  
  const DOCUMENT_DATABASE = [
    {
      id: 'doc-observe',
      title: '《交互转型能力成长观察框架》',
      meta: '人才培养框架 · 能力维度与成长矩阵',
      callout: '定义四个能力维度、三个递进案例、三阶段评估标准，将隐性经验转化为可观察、可评估的体系',
      outline: [
        { title: '一、 四个观察维度', items: ['维度1：需求理解与转化能力 (从口头混沌到拓扑逻辑)', '维度2：逻辑与流程清晰度 (无死角的复杂多分支流)', '维度3：表达规范性 (符合中之杰全端级体验共识)', '维度4：设计讲述与场景推演能力 (面向开发与产品)'] },
        { title: '二、 三个案例递进测试机制', items: ['案例一：单场景页面功能点优化 (考察初级控件与流程)', '案例二：多场景、多终端连携集成 (考察全局同步/数据互斥)', '案例三：新形态人机交互设计 (考察手表/AI/混合场景自主建构)'] },
        { title: '三、 评估定级与辅导模型', items: ['能力成长卡片评定法 (全维度雷达打分)', '主导/辅导级观察节点记录手册'] }
      ],
      excerpt: '“这个观察框架的根本目的，是彻底打破以往设计师带教只能依靠‘神会’或感性反馈的盲盒状态，保证将每一个抽象的设计决策量化，并且让带教过程有迹可循、随时复盘。”'
    },
    {
      id: 'doc-desc',
      title: '《交互转型培训交接说明》',
      meta: '带教交接指引 · 记录成长全路径',
      callout: '完整记录摸底诊断、框架制定、项目实践、观察记录的全过程，确保后续负责人无缝衔接',
      outline: [
        { title: '一、 目标受众特征摸底图谱', items: ['识别从UI转型交互、开发转型的知识储备空白', '专项提纯：打破二维画板局限，引导系统工程思维'] },
        { title: '二、 师带徒/项目影子执行全周期', items: ['引入首周：手把手梳理主轴报工任务', '第3周：独立攻克检验登记PDA多级嵌套，主交互带教核检验收', '第6周：由被动接受任务彻底跨越为主动发起‘D-WATCH创新探索’'] },
        { title: '三、 常见瓶颈规避手册', items: ['防止‘重界面装饰、轻异常死锁’的过渡机制', '文档化沟通在产研阻力中的降噪应用'] }
      ],
      excerpt: '“设计带教不仅是工具（如 Photoshop、Sketch 向 Figma 等）的技术交接，本质上更是思维工具的重定向。这本指引是保证哪怕核心导师调动，新的带教工作也能完美无缝运行的防错网。”'
    },
    {
      id: 'doc-recruit',
      title: '《交互设计师招聘要求》',
      meta: '外部选拔标准 · 严苛贴近工业现场',
      callout: '基于上述框架，定义工业软件+AI方向的交互设计师能力标准——从硬性门槛到关键素质，从面试流程到实操考核',
      outline: [
        { title: '一、 硬性门槛与关键素质', items: ['必需条件：2年以上复杂工业后台/B端系统核心主创经验', '核心分水岭：具备将混沌口头语翻译成严密算法级流图的推演逻辑', '加分项：具备 Vibe Coding/AI工具辅流、或智能手表/硬级硬件设计背景'] },
        { title: '二、 面试评价评估表(4张核心卡)', items: ['卡片A：业务还原度 - 随机拆解一个它以前项目的数据节点，要求手绘其时序图', '卡片B：极差测试 - 提问在一车间噪杂高温、工人戴劳保手套下如何保障防误触触控级设计'] },
        { title: '三、 交互实操试题设计', items: ['‘多级状态重叠下的任务流转’上机实操试战设计样图', '真实产品设计开发评估答辩及判定红线'] }
      ],
      excerpt: '“我们不需要只会画精美UI的像素师作为终点，而在多重约束高度重叠的工业制造场景，设计师必须有敢于在‘物理世界和代码世界’底层架构找支点的硬朗理智。这就构成了本招聘标准的硬指标。”'
    },
    {
      id: 'doc-assets',
      title: '《设计规范现状说明与查阅指引》',
      meta: '体验资产沉淀 · 系统工程重构',
      callout: '梳理PC后台、移动端各模块的现有规范，明确查阅路径；分析“业务先行、规范滞后”的现状原因，并提出统一规范的价值与系统性重构建议',
      outline: [
        { title: '一、 多端设计资产物理资产大盘点', items: ['PC端（高密集低代码表格套件、筛选树样式集）', '移动端（PDA扫码枪极速确认面板、工牌绑端交互）', '穿戴式（单手旋钮环、触控盲操触发区）'] },
        { title: '二、 业务先行与设计滞后复盘分析', items: ['原因追溯：快速验证期排期高度倒挂导致组件零碎野草般生长', '体验债务模型：由于前端缺少封装规范，带来的设计返工率波动'] },
        { title: '三、 系统性重构实施方案与指引', items: ['多套件在前端的单点抽离路线图', '如何在新版本对适配、微章、手势等建立唯一查阅中心'] }
      ],
      excerpt: '“当业务像野草般疯长，如果设计体系没有一套定海神针，最终只会走向信息坍塌。我们的指引是给失控的产研流程一双安全套鞋，明确告诉各方规范在哪里、如何调用，将体验成本降到最低。”'
    }
  ];

  const currentDoc = DOCUMENT_DATABASE.find(d => d.id === selectedDocId) || DOCUMENT_DATABASE[0];

  return (
    <div className="w-full relative py-20 border-t border-slate-100/80 scroll-mt-20" id="extension">
      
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
                  (e.target as HTMLImageElement).src = "https://placehold.co/1200x800/f1f5f9/475569?text=" + encodeURIComponent(zoomImage.alt);
                }}
                referrerPolicy="no-referrer"
              />
              
              <div className="mt-4 text-center">
                <p className="text-white text-sm font-semibold">{zoomImage.alt}</p>
                <p className="text-gray-500 text-xs mt-1.5 font-medium">点击背景或右上角按钮关闭</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title Segment */}
      <div className="flex flex-col mb-16 relative">
        <span className="font-mono text-xs md:text-sm font-extrabold text-[#cbcbc8] tracking-[0.3em] uppercase select-none mb-2">
          DESIGN EXTENSION & SPECIALIZED CAPABILITIES
        </span>
        <div className="flex items-center space-x-3">
          <h2 className="text-2xl md:text-3.5xl font-black text-slate-800 select-none tracking-tight">
            设计延伸与专项能力
            <span className="text-blue-600 ml-1">.</span>
          </h2>
        </div>
        <p className="text-gray-450 text-sm font-light mt-3 text-justify">
          在三大核心模块之外，不局限于二维画板的传统布局。在人机前置、多级树拓扑架构重构及设计带教体系建设上，更全面展示深入产品定义底层的交互与体验整合力。
        </p>
      </div>

      {/* Tabs Layout Switcher */}
      <div className="flex flex-col md:flex-row gap-3 w-full bg-slate-100/60 p-2 rounded-3xl border border-slate-200/50 mb-12 select-none">
        {[
          { id: 'interactive-front', label: '交互前置 • 工业手表D-WATCH', desc: '物理与语音交互架构主动探索' },
          { id: 'complex-logic', label: '复杂逻辑 • 数据树层级构建', desc: '原型无法表达的多级树状拓扑' },
          { id: 'methodology', label: '方法沉淀 • 交互设计师成长体系', desc: '从内部培养、招聘到规范重构' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as ActiveSubSection)}
            className={`flex-1 text-left px-6 py-4 rounded-[1.25rem] transition-all relative ${
              activeTab === item.id 
                ? 'bg-white text-slate-900 shadow-md border border-slate-200/20' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
            }`}
          >
            <div className="font-bold text-sm md:text-base leading-none mb-1.5 flex items-center justify-between">
              <span>{item.label}</span>
              {activeTab === item.id && <motion.div layoutId="active-indicator" className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
            </div>
            <p className="text-[11px] font-light text-gray-400 truncate">{item.desc}</p>
          </button>
        ))}
      </div>

      {/* Main Dynamic View Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="bg-white rounded-[2.5rem] border border-slate-200/50 p-8 md:p-14 card-shadow"
        >
          {activeTab === 'interactive-front' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch text-left">
              {/* Left Column: Context Text */}
              <div className="lg:col-span-6 flex flex-col space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">设计延伸与专项能力 — 交互前置</h3>
                  <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest font-mono">
                    D-WATCH（工业手表）交互机制演进
                  </p>
                </div>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed text-justify font-light">
                  在产品经理正式启动需求之前，我围绕工业智能手表的交互方案进行了主动探索。与传统的UI设计不同，我没有局限于屏幕内的界面布局，而是从 <span className="text-blue-600 font-semibold underline underline-offset-4 decoration-blue-500/20">最“元”的交互层面</span> 开始——即人与设备最底层的沟通方式：物理按键、语音、手势、手套协同、触控反馈等。
                </p>

                {/* Bullets with icons */}
                <div className="space-y-4 pt-1">
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">交互方式脑图</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        从硬件按键、语音触发、手套协同、屏幕触控等多个维度，发散出多种交互组合方案。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">交互流程图</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        梳理报工任务的完整路径，明确关键节点、分支逻辑和异常处理。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">AI辅助方案分析</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        针对“长按进语音”等关键交互点，借助AI进行对比分析，形成多个优化备选方案。
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-2" />

                {/* Callout Blue Box */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100/20 rounded-full blur-xl pointer-events-none" />
                  <p className="text-xs md:text-sm text-blue-700 leading-relaxed text-justify font-light select-none">
                    这些材料在需求阶段就成为团队讨论的基准，帮助产品、开发、业务方在方案启动前对齐了交互方向，避免了后期因基础交互逻辑不明确导致的反复调整。这种“设计前置”的工作方式，将被动执行转变为主动定义，是我在复杂系统设计中的常用方法。
                  </p>
                </div>
              </div>

              {/* Right Column: Visual Mockup / File Upload Placeholders */}
              <div className="lg:col-span-6 flex flex-col h-full">
                <div className="bg-slate-50/50 rounded-[2rem] border border-slate-200/50 p-6 flex flex-col h-full space-y-6 relative overflow-hidden justify-between">
                  {/* Tab Selector Headers */}
                  <div className="flex flex-col space-y-3.5 border-b border-slate-200/60 pb-4">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 select-none">
                      <Watch className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                      <span>D-WATCH 智能手表交互设计图谱</span>
                    </span>
                    <div className="flex bg-slate-200/50 p-1 rounded-xl text-[10.5px] self-start select-none">
                      {(['mindmap', 'flowchart'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveWatchDraftTab(tab)}
                          className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                            activeWatchDraftTab === tab
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-gray-500 hover:text-gray-800'
                          }`}
                        >
                          {tab === 'mindmap' && '01. 协作思维导图'}
                          {tab === 'flowchart' && '02. 协同场景流程图'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Tab Content Display */}
                  <div className="w-full flex-1 flex flex-col">
                    {activeWatchDraftTab === 'mindmap' && (
                      <div className="space-y-4 flex-1 flex flex-col justify-between">
                        <div 
                          onClick={() => setZoomImage({ 
                            src: uploadedImages.watchMindmap || '/watch-mindmap.png .png', 
                            alt: 'D-WATCH交互演进 (01)：思维导图' 
                          })}
                          className="flex-1 min-h-[380px] lg:min-h-[440px] w-full relative overflow-hidden rounded-xl border border-dashed border-blue-200 bg-white cursor-zoom-in group/item flex items-center justify-center text-center p-4 transition-all duration-300 hover:bg-blue-50/5 shadow-inner"
                        >
                          {/* Inner layer acting as background or fallback */}
                          {!isMindmapLoaded && (
                            <div className="absolute inset-0 bg-blue-50/10 flex flex-col items-center justify-center p-6 text-center select-none animate-pulse">
                              <div className="w-full h-full max-w-sm flex flex-col items-center justify-center">
                                {/* SVG mock mindmap web */}
                                <svg className="w-28 h-28 text-indigo-400/35 mb-4" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                                  <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.1" />
                                  <path d="M 50 50 L 25 35 M 50 50 L 75 35 M 50 50 L 25 65 M 50 50 L 75 65" />
                                  <circle cx="25" cy="35" r="4" />
                                  <circle cx="75" cy="35" r="4" />
                                  <circle cx="25" cy="65" r="4" />
                                  <circle cx="75" cy="65" r="4" />
                                  <path d="M 25 35 L 12 30 M 25 35 L 15 42 M 75 35 L 85 30 M 75 35 L 88 40" />
                                </svg>
                                <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">加载设计导图中...</span>
                              </div>
                            </div>
                          )}
                          <img 
                            id="watch-mindmap-img"
                            src={uploadedImages.watchMindmap || '/watch-mindmap.png .png'} 
                            alt="思维导图" 
                            className={`absolute inset-0 w-full h-full object-contain p-6 pt-10 group-hover/item:scale-[1.02] transition-all duration-500 z-10 ${
                              isMindmapLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                            }`}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const currentSrc = (e.target as HTMLImageElement).src;
                              const decodedSrc = decodeURIComponent(currentSrc);
                              if (decodedSrc.includes('watch-mindmap.png .png') || decodedSrc.includes('watch-mindmap.png%20.png')) {
                                (e.target as HTMLImageElement).src = '/watch-mindmap.png';
                              } else {
                                setIsMindmapLoaded(false);
                              }
                            }}
                            onLoad={() => {
                              setIsMindmapLoaded(true);
                            }}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2.5 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-between z-20">
                            <span className="text-[10px] text-white font-medium">查看导图大图</span>
                            <Maximize2 className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light text-justify select-none">
                          <strong className="text-blue-600 bg-blue-50 px-1 py-0.5 rounded text-[10px] font-mono">MINDMAP</strong> 整理出的设备交互控制前置定义与思维发散图谱，指导硬件按钮、语音模式与核心数据反馈的链路流向。
                        </p>
                      </div>
                    )}
                    {/* Flowchart Tab */}
                    {activeWatchDraftTab === 'flowchart' && (
                      <div className="space-y-4 flex-1 flex flex-col justify-between">
                        <div 
                          onClick={() => setZoomImage({ 
                            src: uploadedImages.watchFlowchart || '/watch-flowchart.png', 
                            alt: 'D-WATCH交互演进 (02)：流程图' 
                          })}
                          className="flex-1 min-h-[380px] lg:min-h-[440px] w-full relative overflow-hidden rounded-xl border border-dashed border-emerald-200 bg-white cursor-zoom-in group/item flex items-center justify-center text-center p-4 transition-all duration-300 hover:bg-emerald-50/5 shadow-inner"
                        >
                          {/* Inner layer acting as background or fallback */}
                          {!isFlowchartLoaded && (
                            <div className="absolute inset-0 bg-emerald-50/10 flex flex-col items-center justify-center p-6 text-center select-none animate-pulse">
                              <div className="w-full h-full max-w-sm flex flex-col items-center justify-center">
                                <svg className="w-32 h-24 text-emerald-500/25 mb-4" viewBox="0 0 140 100" fill="none" stroke="currentColor" strokeWidth="1">
                                  <rect x="10" y="35" width="25" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <rect x="55" y="35" width="30" height="20" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <rect x="105" y="35" width="25" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <rect x="55" y="70" width="30" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <path d="M 35 42.5 L 55 42.5 M 85 45 L 105 45 M 70 55 L 70 70" strokeDasharray="2,2" />
                                </svg>
                                <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">加载协同流程中...</span>
                              </div>
                            </div>
                          )}
                          <img 
                            id="watch-flowchart-img"
                            src={uploadedImages.watchFlowchart || '/watch-flowchart.png'} 
                            alt="流程图" 
                            className={`absolute inset-0 w-full h-full object-contain p-6 pt-10 group-hover/item:scale-[1.02] transition-all duration-500 z-10 ${
                              isFlowchartLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                            }`}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const currentSrc = (e.target as HTMLImageElement).src;
                              const decodedSrc = decodeURIComponent(currentSrc);
                              if (decodedSrc.includes('watch-flowchart.png') && !decodedSrc.includes('.png .png')) {
                                (e.target as HTMLImageElement).src = '/watch-flowchart.png .png';
                              } else {
                                setIsFlowchartLoaded(false);
                              }
                            }}
                            onLoad={() => {
                              setIsFlowchartLoaded(true);
                            }}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2.5 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-between z-20">
                            <span className="text-[10px] text-white font-medium">查看流程大图</span>
                            <Maximize2 className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light text-justify select-none">
                          <strong className="text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded text-[10px] font-mono">FLOWCHART</strong> 针对复杂协同工况在离线以及网络弱信号下的具体流转与异常处理流程。
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Row inside tab: Long-press voice AI Analysis Matrix */}
              <div className="lg:col-span-12 mt-8">
                <div className="bg-slate-50/40 rounded-3xl border border-slate-200/50 p-6 select-none">
                  <div className="flex items-center space-x-2 mb-4">
                    <Activity className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono">
                      🔍 针对“长按进语音”的深入剖析比对矩阵
                    </span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs md:text-sm">
                      <thead>
                        <tr className="border-b border-slate-200/70 bg-slate-100/50 text-slate-500 font-bold">
                          <th className="py-2.5 px-4 rounded-l-lg">方案</th>
                          <th className="py-2.5 px-4">交互逻辑</th>
                          <th className="py-2.5 px-4">优点</th>
                          <th className="py-2.5 px-4 rounded-r-lg">缺点 / 考量</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-light text-slate-600 leading-relaxed">
                        <tr className="hover:bg-white transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-800 whitespace-nowrap">
                            <span className="inline-block bg-blue-50 text-blue-700 border border-blue-100 rounded px-2 py-0.5 text-[10.5px] font-bold mr-1">
                              方案A (推荐)
                            </span>
                            场景模式
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-slate-700">短按：</span>扫描。 <span className="font-semibold text-slate-700">长按：</span>进入持续收音模式（听到提示音后可直接说话，说完自动结束或再次点击结束）。
                          </td>
                          <td className="py-3 px-4 text-emerald-600 font-medium">
                            意图明确，效率高。长按作为“模式开关”，避免了每次说话的触发延迟，适合车间工人连续语音输入。
                          </td>
                          <td className="py-3 px-4 text-amber-600 text-[11px] font-medium">
                            需要明确、强烈的手势与视听状态提示（如高频指示灯或手表震动），防止工人忘记关闭导致持续收音。
                          </td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-800 whitespace-nowrap">
                            <span className="inline-block bg-slate-50 text-slate-500 border border-slate-200 rounded px-2 py-0.5 text-[10.5px] font-bold mr-1">
                              方案B
                            </span>
                            专注模式
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-slate-700">短按：</span>扫描。手套物理按键不关联语音，语音仅由设备侧键（双击）或特定高可靠语音唤醒词（如“小工，记录”）触发。
                          </td>
                          <td className="py-3 px-4 text-emerald-700">
                            功能高度纯粹，防误触。确保手套按键100%在扫描聚焦模式，不引发异常混淆。符合“安全生产第一”的保守规则。
                          </td>
                          <td className="py-3 px-4 text-amber-600 text-[11px]">
                            无法实现无缝的“手、眼、脑同步”，长手套状态下难以双击侧键，高度喧嚣车间下唤醒词误识多。
                          </td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                            <span className="inline-block bg-slate-50 text-slate-500 border border-slate-200 rounded px-2 py-0.5 text-[10.5px] font-bold mr-1">
                              方案C
                            </span>
                            组合触发
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-slate-700">短按：</span>扫描。在特定的情境型子页面中（如首屏录工表单细节页），长按可直接由语音完成本字段的高效自动填写。
                          </td>
                          <td className="py-3 px-4 text-emerald-700">
                            高度情境化，智能精准。将物理输入意图与当前界面上下文紧密耦合，极大地减少了多按键跳转。
                          </td>
                          <td className="py-3 px-4 text-amber-600 text-[11px]">
                            逻辑规则较为复杂。需要工人在岗前完成基础场景学习培训，且只在录入等特许流程中有意义。
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'complex-logic' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
              {/* Left Column: Description */}
              <div className="lg:col-span-6 flex flex-col space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">设计延伸与专项能力 — 复杂逻辑</h3>
                  <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest font-mono">
                    数据树 • 复杂嵌套结构的交互重塑
                  </p>
                </div>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed text-balance font-light">
                  数据树是一个典型的“原型无法表达”的需求。产品经理提供的初稿（图1）仅是一个简单的表单加列表，后续需求通过口头沟通完成——因为业务逻辑本身具有多层嵌套、动态增减、节点关联等复杂性，难以用静态原型呈现。我的工作是将 these 模糊的口头描述，转化为 <span className="text-blue-600 font-semibold underline underline-offset-4 decoration-blue-500/20">结构清晰、逻辑自洽的交互方案</span>。
                </p>

                {/* Bullets */}
                <div className="space-y-4 pt-1">
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">明确节点责任流向</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        将拓扑树拆分为起始和结束两级锚定区，以极强视觉动线表明层级归属和约束关系。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">原子化节点控制</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        支持对树下的任何单节点进行独立的追加、编辑选择、删除或拖拽操作，操作后数据包即时对齐并刷新整体骨架。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">自适应数据字典录入</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        精心设计“直接输入”与“字典绑定”双模切换，处理两类录入途径下所产生的互斥与数据校验漏洞。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">极低的操作负荷优化</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        焦点脱离后自动反显与反向填充、默认选取焦点，极大减轻了车间技术员频繁敲击键盘的体感疲惫。
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 text-sm md:text-base block">三层深度绝对防错防呆边界</span>
                      <span className="text-xs md:text-sm text-gray-500 font-light block mt-0.5">
                        强制对第三层级的子节点禁用“添加更多”按纽，并在前端输出友好、可见的边界制约通知。
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-2" />

                {/* Blue Callout box */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6">
                  <p className="text-xs md:text-sm text-blue-700 leading-relaxed text-justify font-light select-none">
                    该方案将一段难以用原型表达的复杂逻辑，转化为可理解、可操作、可开发的交互设计，后续成为配置模块中的核心组件之一。
                  </p>
                </div>
              </div>

              {/* Right Column: Dynamic Tree Playground & Image Placeholder */}
              <div className="lg:col-span-6 flex flex-col space-y-6">
                {/* 1. Real Interactive Tree Playground */}
                <div className="bg-slate-50/50 rounded-[2rem] border border-slate-200/50 p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between w-full mb-4 select-none">
                    <div className="flex items-center space-x-2">
                      <GitBranch className="w-4 h-4 text-blue-600 animate-spin-slow" />
                      <span className="text-xs font-bold text-slate-700">数据树（Data Tree）嵌套实时沙盒</span>
                    </div>
                    <span className="text-[9.5px] bg-green-100/50 text-green-700 font-bold px-2 py-0.5 rounded uppercase font-mono">
                      实时交互
                    </span>
                  </div>

                  {/* Feedback Message */}
                  {treeValidationMsg && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      className={`text-xs px-3 py-2 rounded-xl mb-4 font-bold border ${
                        treeValidationMsg.includes("❌") || treeValidationMsg.includes("⚠️")
                          ? "bg-red-50 text-red-700 border-red-100"
                          : "bg-green-50 text-green-700 border-green-100"
                      }`}
                    >
                      {treeValidationMsg}
                    </motion.div>
                  )}

                  {/* Dynamic Nodes Renderer */}
                  <div className="border border-slate-200/55 rounded-2xl p-4 bg-white shadow-xs max-h-[300px] overflow-y-auto space-y-3 relative">
                    
                    {/* Render helper */}
                    {treeData.map((node) => {
                      const renderNodesRecursive = (item: TreeItem) => {
                        return (
                          <div key={item.id} className="flex flex-col relative pl-6 border-l-2 border-dashed border-slate-200 mt-2">
                            {/* Current Node Box */}
                            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100/60 transition-colors shadow-3xs">
                              <div className="flex flex-col">
                                <span className="text-[12.5px] font-bold text-slate-800 flex items-center gap-1.5">
                                  {item.label}
                                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                                    item.level === 3 ? 'bg-amber-100 text-amber-800 font-extrabold' : 'bg-slate-200/50 text-slate-600'
                                  }`}>
                                    L{item.level} 层
                                  </span>
                                </span>
                                <span className="text-[8.5px] text-slate-400 font-mono mt-0.5 font-light uppercase">
                                  {item.type === 'dictionary' ? '📖 字典绑定模式' : '✍️ 直接输入文本'}
                                </span>
                              </div>

                              {/* Node actions */}
                              <div className="flex items-center space-x-1 ml-4 shadow-3xs rounded-lg p-0.5 bg-white border border-slate-200/60">
                                {item.level < 3 ? (
                                  <button
                                    onClick={() => {
                                      setAddingToParentId(item.id);
                                      setNewNodeName("");
                                    }}
                                    className="p-1 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                    title="添加子节点"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                ) : (
                                  <span className="p-1 text-gray-300 cursor-not-allowed text-[9px] font-bold" title="已达3层最深控制级">
                                    MAX
                                  </span>
                                )}
                                <button
                                  onClick={() => handleDeleteNode(item.id)}
                                  className="p-1 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                  title="删除节点"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Node Forms pop-in inline */}
                            {addingToParentId === item.id && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }} 
                                animate={{ opacity: 1, height: 'auto' }} 
                                className="bg-blue-50/40 border border-blue-200 rounded-xl p-3.5 mt-2 space-y-3"
                              >
                                <span className="block text-[10px] font-black text-blue-800 uppercase tracking-widest font-mono">
                                  ✨ 为 [{item.label}] 新增子节点 (L{item.level + 1} 级)
                                </span>

                                <div className="flex items-center space-x-2 bg-white/60 p-1.5 rounded-lg border border-slate-200">
                                  <button 
                                    onClick={() => setNewNodeType('manual')} 
                                    className={`flex-1 text-center py-1 text-[10px] font-bold rounded ${newNodeType === 'manual' ? 'bg-blue-500 text-white shadow-xs' : 'text-slate-500'}`}
                                  >
                                    直接手动输入
                                  </button>
                                  <button 
                                    onClick={() => setNewNodeType('dictionary')} 
                                    className={`flex-1 text-center py-1 text-[10px] font-bold rounded ${newNodeType === 'dictionary' ? 'bg-blue-500 text-white shadow-xs' : 'text-slate-500'}`}
                                  >
                                    关联数据字典库
                                  </button>
                                </div>

                                {newNodeType === 'manual' ? (
                                  <input 
                                    type="text" 
                                    value={newNodeName}
                                    placeholder="请输入子节点描述..."
                                    onChange={(e) => setNewNodeName(e.target.value)}
                                    className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                                  />
                                ) : (
                                  <select 
                                    value={newNodeName}
                                    onChange={(e) => setNewNodeName(e.target.value)}
                                    className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                                  >
                                    {dictionaryOptions.map((opt, oIdx) => (
                                      <option key={oIdx} value={opt}>{opt}</option>
                                    ))}
                                  </select>
                                )}

                                <div className="flex items-center space-x-2 pt-1">
                                  <button onClick={handleAddNewNode} className="flex-1 py-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold transition-all shadow-3xs">
                                    确定添加并校验
                                  </button>
                                  <button onClick={() => setAddingToParentId(null)} className="py-1 px-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-[10px] font-bold transition-all">
                                    取消
                                  </button>
                                </div>
                              </motion.div>
                            )}

                            {/* Render Child items recursion recursively */}
                            {item.children.map(renderNodesRecursive)}
                          </div>
                        );
                      };

                      return (
                        <div key={node.id} className="relative first:mt-0 mt-6 bg-slate-50/30 border border-slate-200 p-3.5 rounded-2xl">
                          {/* Anchor headers */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-slate-450 uppercase font-mono tracking-widest block">
                              {node.label.startsWith("起始") ? "🟢 ROOT-START AREA / 起始配置主锚点" : "🔴 ROOT-END AREA / 结束配置主锚点"}
                            </span>
                          </div>

                          <div className="flex items-center justify-between bg-slate-100/80 border border-slate-200 p-2.5 rounded-xl">
                            <span className="text-[13px] font-black text-[#1e293b]">{node.label}</span>
                            <button
                              onClick={() => {
                                setAddingToParentId(node.id);
                                setNewNodeName("");
                              }}
                              className="px-2.5 py-1 bg-white hover:bg-blue-50 text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg text-[10.5px] font-bold flex items-center transition-all shadow-3xs"
                            >
                              <Plus className="w-3.5 h-3.5 mr-1" /> Add L2
                            </button>
                          </div>

                          {/* Inline node Form root level */}
                          {addingToParentId === node.id && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }} 
                              animate={{ opacity: 1, height: 'auto' }} 
                              className="bg-blue-50/40 border border-blue-200 rounded-xl p-3.5 mt-2 space-y-3"
                            >
                              <span className="block text-[10px] font-black text-blue-800 uppercase tracking-widest font-mono">
                                ✨ 为 [{node.label}] 新增子节点 (L2 级)
                              </span>

                              <div className="flex items-center space-x-2 bg-white/60 p-1.5 rounded-lg border border-slate-200">
                                <button 
                                  onClick={() => setNewNodeType('manual')} 
                                  className={`flex-1 text-center py-1 text-[10px] font-bold rounded ${newNodeType === 'manual' ? 'bg-blue-500 text-white shadow-xs' : 'text-slate-500'}`}
                                >
                                  直接手动输入
                                </button>
                                <button 
                                  onClick={() => setNewNodeType('dictionary')} 
                                  className={`flex-1 text-center py-1 text-[10px] font-bold rounded ${newNodeType === 'dictionary' ? 'bg-blue-500 text-white shadow-xs' : 'text-slate-500'}`}
                                >
                                  关联数据字典库
                                </button>
                              </div>

                              {newNodeType === 'manual' ? (
                                <input 
                                  type="text" 
                                  value={newNodeName}
                                  placeholder="请输入子节点描述..."
                                  onChange={(e) => setNewNodeName(e.target.value)}
                                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                                />
                              ) : (
                                <select 
                                  value={newNodeName}
                                  onChange={(e) => setNewNodeName(e.target.value)}
                                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                                >
                                  {dictionaryOptions.map((opt, oIdx) => (
                                    <option key={oIdx} value={opt}>{opt}</option>
                                  ))}
                                </select>
                              )}

                              <div className="flex items-center space-x-2 pt-1">
                                <button onClick={handleAddNewNode} className="flex-1 py-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold transition-all shadow-3xs">
                                  确定添加并校验
                                </button>
                                <button onClick={() => setAddingToParentId(null)} className="py-1 px-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-[10px] font-bold transition-all">
                                  取消
                                </button>
                              </div>
                            </motion.div>
                          )}

                          {node.children.map(renderNodesRecursive)}
                        </div>
                      );
                    })}

                  </div>
                </div>

                {/* 2. Interactive Image/Draft 3-stage showcase */}
                <div className="bg-slate-50/50 rounded-[2rem] border border-slate-200/50 p-6 flex flex-col space-y-4 relative overflow-hidden">
                  <div className="flex flex-col space-y-3 border-b border-slate-200/60 pb-3.5">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 select-none">
                      <Layers className="w-3.5 h-3.5 text-blue-600" />
                      <span>数据树设计演进图谱</span>
                    </span>
                    <div className="flex bg-slate-200/50 p-1 rounded-lg text-[10.5px] self-start">
                      {(['pm', 'design', 'spec'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTreeDraftTab(tab)}
                          className={`px-2.5 py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                            activeTreeDraftTab === tab
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-gray-500 hover:text-gray-800'
                          }`}
                        >
                          {tab === 'pm' && '01. PM原型'}
                          {tab === 'design' && '02. 我的设计图'}
                          {tab === 'spec' && '03. 设计规范说明'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Showcase Slot */}
                  <div className="w-full font-sans">
                    {activeTreeDraftTab === 'pm' && (
                      <div className="space-y-3">
                        <div 
                          onClick={() => setZoomImage({ 
                            src: uploadedImages.treePm || '/tree-pm.png', 
                            alt: '数据树演进 (01)：产品经理的粗略原型图' 
                          })}
                          className="aspect-[16/10] w-full relative overflow-hidden rounded-xl border border-dashed border-red-200 bg-red-50/10 cursor-zoom-in group/item flex items-center justify-center text-center p-4 transition-all duration-300 hover:bg-red-50/20"
                        >
                          {/* Inner layer acting as background or fallback */}
                          {!isTreePmLoaded && (
                            <div className="absolute inset-0 bg-red-50/10 flex flex-col items-center justify-center p-6 text-center select-none animate-pulse">
                              <div className="w-full h-full max-w-sm flex flex-col items-center justify-center">
                                <svg className="w-24 h-24 text-red-500/25 mb-4" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
                                  <rect x="10" y="15" width="80" height="70" rx="4" />
                                  <line x1="10" y1="32" x2="90" y2="32" />
                                  <line x1="10" y1="48" x2="90" y2="48" />
                                  <line x1="10" y1="64" x2="90" y2="64" />
                                  <line x1="30" y1="15" x2="30" y2="85" strokeDasharray="1,2" />
                                  <line x1="65" y1="15" x2="65" y2="85" strokeDasharray="1,2" />
                                </svg>
                                <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">加载产品原型中...</span>
                              </div>
                            </div>
                          )}
                          <img 
                            id="tree-pm-img"
                            src={uploadedImages.treePm || '/tree-pm.png'} 
                            alt="产品经理的粗略原型图" 
                            className={`absolute inset-0 w-full h-full object-contain p-6 pt-12 group-hover/item:scale-[1.02] transition-transform duration-500 z-10 ${
                              isTreePmLoaded ? 'opacity-100 animate-fade-in' : 'opacity-0 pointer-events-none'
                            }`}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              setIsTreePmLoaded(false);
                            }}
                            onLoad={() => {
                              setIsTreePmLoaded(true);
                            }}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-between z-20">
                            <span className="text-[10px] text-white font-medium">查看原型大图</span>
                            <Maximize2 className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light text-justify select-none">
                          <strong className="text-red-500 bg-red-50 px-1 py-0.5 rounded text-[10px] font-mono">DRAFT</strong> 产品经理提供的初始简易表单及表格线框，未定义逻辑嵌套以及关联删除等关键要素。
                        </p>
                      </div>
                    )}

                    {activeTreeDraftTab === 'spec' && (
                      <div className="space-y-3">
                        <div 
                          onClick={() => setZoomImage({ 
                            src: uploadedImages.treeSpec || '/tree-spec.png', 
                            alt: '数据树演进 (03)：对于该模块的设计规范说明图' 
                          })}
                          className="aspect-[16/10] w-full relative overflow-hidden rounded-xl border border-dashed border-emerald-200 bg-emerald-50/10 cursor-zoom-in group/item flex items-center justify-center text-center p-4 transition-all duration-300 hover:bg-emerald-50/20"
                        >
                          {!isTreeSpecLoaded && (
                            <div className="absolute inset-0 bg-emerald-50/10 flex flex-col items-center justify-center p-6 text-center select-none animate-pulse">
                              <div className="w-full h-full max-w-sm flex flex-col items-center justify-center">
                                <svg className="w-28 h-20 text-emerald-500/25 mb-4" viewBox="0 0 140 100" fill="none" stroke="currentColor" strokeWidth="1.2">
                                  <rect x="15" y="15" width="110" height="70" rx="3" strokeDasharray="4,2" />
                                  <circle cx="45" cy="40" r="12" fill="currentColor" fillOpacity="0.05" />
                                  <line x1="45" y1="40" x2="95" y2="40" />
                                  <line x1="95" y1="40" x2="95" y2="65" />
                                  <circle cx="95" cy="65" r="3" fill="currentColor" />
                                </svg>
                                <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">加载设计规范中...</span>
                              </div>
                            </div>
                          )}
                          <img 
                            id="tree-spec-img"
                            src={uploadedImages.treeSpec || '/tree-spec.png'} 
                            alt="对于这个模块的设计规范说明图" 
                            className={`absolute inset-0 w-full h-full object-cover group-hover/item:scale-[1.02] transition-transform duration-500 z-10 ${
                              isTreeSpecLoaded ? 'opacity-100 animate-fade-in' : 'opacity-0 pointer-events-none'
                            }`}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              setIsTreeSpecLoaded(false);
                            }}
                            onLoad={() => {
                              setIsTreeSpecLoaded(true);
                            }}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-between z-20">
                            <span className="text-[10px] text-white font-medium">查看规范大图</span>
                            <Maximize2 className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light text-justify select-none">
                          <strong className="text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded text-[10px] font-mono">SPECIFICATION</strong> 对于该数据树配置中嵌套节点逻辑深度防护、树状级联勾选及多层级互斥设计说明。
                        </p>
                      </div>
                    )}

                    {activeTreeDraftTab === 'design' && (
                      <div className="space-y-3">
                        <div 
                          onClick={() => setZoomImage({ 
                            src: uploadedImages.treeDesign || '/tree-design.png', 
                            alt: '数据树演进 (02)：我的高保真设计图' 
                          })}
                          className="aspect-[16/10] w-full relative overflow-hidden rounded-xl border border-dashed border-blue-200 bg-blue-50/10 cursor-zoom-in group/item flex items-center justify-center text-center p-4 transition-all duration-300 hover:bg-blue-50/20"
                        >
                          {!isTreeDesignLoaded && (
                            <div className="absolute inset-0 bg-blue-50/10 flex flex-col items-center justify-center p-6 text-center select-none animate-pulse">
                              <div className="w-full h-full max-w-sm flex flex-col items-center justify-center">
                                <svg className="w-24 h-24 text-blue-500/25 mb-4" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
                                  <rect x="5" y="5" width="90" height="90" rx="6" />
                                  <rect x="20" y="20" width="30" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <rect x="55" y="45" width="25" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <rect x="55" y="65" width="25" height="15" rx="3" fill="currentColor" fillOpacity="0.05" />
                                  <path d="M 35 35 L 35 52.5 L 55 52.5 M 35 52.5 L 35 72.5 L 55 72.5" />
                                </svg>
                                <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">加载设计方案中...</span>
                              </div>
                            </div>
                          )}
                          <img 
                            id="tree-design-img"
                            src={uploadedImages.treeDesign || '/tree-design.png'} 
                            alt="我的设计图" 
                            className={`absolute inset-0 w-full h-full object-contain p-6 pt-12 group-hover/item:scale-[1.02] transition-transform duration-500 z-10 ${
                              isTreeDesignLoaded ? 'opacity-100 animate-fade-in' : 'opacity-0 pointer-events-none'
                            }`}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              setIsTreeDesignLoaded(false);
                            }}
                            onLoad={() => {
                              setIsTreeDesignLoaded(true);
                            }}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-between z-20">
                            <span className="text-[10px] text-white font-medium">查看设计大图</span>
                            <Maximize2 className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light text-justify select-none">
                          <strong className="text-blue-600 bg-blue-50 px-1 py-0.5 rounded text-[10px] font-mono">DESIGN</strong> 重构后的树状阶梯控制交互设计，配备直观的分支路径视觉、清晰的节点编辑属性和快捷的卡片层级调焦。
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'methodology' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
              {/* Left Column: Context Text */}
              <div className="lg:col-span-5 flex flex-col space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">设计延伸与专项能力 — 方法沉淀</h3>
                  <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest font-mono">
                    体系化方法学 • 团队设计工程赋能
                  </p>
                </div>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed text-justify font-light animate-fade-in">
                  由我完成交互设计师的能力体系构建，涵盖内部培养、外部选拔与设计资产沉淀三个层面。
                </p>

                {/* Left navigation of custom documents layout */}
                <div className="flex flex-col gap-2 pt-2">
                  {DOCUMENT_DATABASE.map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => setSelectedDocId(doc.id)}
                      className={`flex items-start gap-4 p-4 rounded-2xl text-left transition-all border ${
                        selectedDocId === doc.id
                          ? 'bg-blue-50/60 border-blue-200 shadow-xs'
                          : 'bg-white border-transparent hover:bg-slate-50/50 hover:border-slate-100'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl flex-shrink-0 transition-colors ${
                        selectedDocId === doc.id ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block font-bold text-slate-800 text-xs md:text-sm leading-tight truncate">
                          {doc.title}
                        </span>
                        <span className="block text-[10.5px] text-slate-450 mt-1 select-none font-mono">
                          {doc.meta}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="py-2" />

                {/* Blue Callout bottom block */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6">
                  <p className="text-xs md:text-sm text-blue-700 leading-relaxed text-justify font-light select-none">
                    这四份文档分别对应培养人、记录过程、定义标准、沉淀资产，共同构成了一套完整的交互设计师能力体系。它验证了一件事：复杂系统中的设计知识，可以被结构化、被传递、被延续。
                  </p>
                </div>
              </div>

              {/* Right Column: High Fidelity Document Content Viewer */}
              <div className="lg:col-span-7 flex flex-col space-y-6">
                {/* 1. Document Reader Frame */}
                <div className="bg-slate-50/50 rounded-[2rem] border border-slate-200/50 p-6 md:p-8 flex flex-col min-h-[460px] relative justify-between select-none font-sans">
                  
                  {/* Top Bar simulating a physical folder header */}
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 mb-6">
                    <div className="flex items-center space-x-2.5">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div className="flex flex-col">
                        <span className="text-[10.5px] text-slate-400 font-mono font-bold tracking-widest block uppercase">ACTIVE DOCUMENT OUTLINE</span>
                        <span className="text-xs font-black text-slate-800 leading-none truncate mt-0.5">{currentDoc.title}</span>
                      </div>
                    </div>
                  </div>

                  {/* Document Content Scroll area */}
                  <div className="space-y-6 flex-1 pr-1">
                    
                    {/* Excerpt tagline */}
                    <div className="bg-white border-l-[3.5px] border-blue-500 rounded-r-xl p-4 shadow-3xs hover:bg-slate-50/30 transition-all">
                      <span className="block text-[9.5px] font-sans font-bold text-blue-600 uppercase tracking-wider mb-1 select-none">
                        📔 文档定位核心大纲概要
                      </span>
                      <p className="text-[11.5px] text-slate-600 italic leading-relaxed text-justify">
                        “{currentDoc.callout}”
                      </p>
                    </div>

                    {/* Dynamic Outlines list */}
                    <div className="space-y-4">
                      {currentDoc.outline.map((sect, sIdx) => (
                        <div key={sIdx} className="space-y-2">
                          <h4 className="text-[12.5px] font-bold text-slate-800 flex items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                            {sect.title}
                          </h4>
                          <div className="grid grid-cols-1 gap-1.5 pl-3.5">
                            {sect.items.map((sub, subIdx) => (
                              <div key={subIdx} className="text-[11px] text-slate-500 flex items-start gap-1.5">
                                <span className="text-slate-350 text-[10px] mt-0.5 font-mono select-none">[{subIdx + 1}]</span>
                                <span className="leading-relaxed">{sub}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-slate-200/60 my-5" />

                    {/* Transcribed original quote footer of the card */}
                    <div className="bg-slate-100/70 border border-slate-200/30 rounded-xl p-4">
                      <span className="block text-[9px] font-mono font-bold text-slate-400 tracking-wider mb-1.5 uppercase select-none">
                        摘自官方正文：
                      </span>
                      <p className="text-[11px] md:text-[11.5px] text-slate-500 font-serif leading-relaxed text-left text-justify select-none">
                        {currentDoc.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Document Footer tracker */}
                  <div className="flex items-center justify-between text-[8px] font-mono text-slate-400 mt-6 pt-3 border-t border-slate-200/50">
                    <span>浙江中之杰 • 体验及系统工程规范研究所</span>
                    <span>© 所有权明晰</span>
                  </div>
                </div>


              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
