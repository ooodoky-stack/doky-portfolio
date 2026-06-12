/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SITE_CONTENT } from './content';
import MobileAppManagement from './components/MobileAppManagement';
import ProductionCoreManagement from './components/ProductionCoreManagement';
import MultiDeviceCollaborative from './components/MultiDeviceCollaborative';
import DeworkIntro from './components/DeworkIntro';
import DesignExtension from './components/DesignExtension';
import UsersScenarios from './components/UsersScenarios';
import PersonalLogo from './components/PersonalLogo';
import PromptIllustration from './components/PromptIllustration';
import GuiBaoThinking from './components/GuiBaoThinking';
import MetaCapabilities from './components/MetaCapabilities';
import { 
  Mail, 
  FileText, 
  ChevronRight, 
  Layout, 
  Watch, 
  Users, 
  Compass, 
  Zap,
  ArrowRight,
  Layers,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Cpu,
  FlaskConical,
  Camera,
  Mic,
  Keyboard,
  Package,
  X
} from 'lucide-react';

// --- Types ---
interface SecondaryProject {
  id: string;
  title: string;
  tagline: string;
  tag: string;
  desc: string[];
  icon: React.ReactNode;
  url?: string;
}

// --- Data ---
const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'plugin-market',
    title: '插件市场',
    tagline: '让售后人员能自主配置应用场景的低代码平台',
    tag: '德沃克智造 · 内部工具',
    desc: [
      '从粗糙原型到高保真方案的“体验架构师”',
      '解决信息效率、操作逻辑、视觉信任三大问题',
      '为“释放开发资源”战略提供了可落地的体验方案'
    ],
    icon: <Layout className="w-5 h-5" />
  },
  {
    id: 'x-agent',
    title: 'X-Agent智能手表',
    tagline: '在方寸之间定意AI助手',
    tag: '德沃克智造 · 创新实验',
    desc: [
      '项目初期需求模糊，主动输出交互流程图驱动团队对齐',
      '设计移动端与可穿戴设备的AI交互框架',
      '探索“人机协同”在工业场景的落地可能'
    ],
    icon: <Watch className="w-5 h-5" />,
    url: 'https://my-app-alpha-eight-93.vercel.app/'
  },
  {
    id: 'team-process',
    title: '部门流程体系',
    tagline: '把设计思维用在团队协作上',
    tag: '德沃克智造 · 团队建设',
    desc: [
      '从0到1建立工单流程体系',
      '梳理新人指引、事务跟踪机制',
      '证明“为复杂性建立秩序”的能力是可迁移的'
    ],
    icon: <Users className="w-5 h-5" />
  }
];

interface AIExploration {
  title: string;
  subtitle: string;
  tag: string;
  status: string;
  url: string;
  type: 'vibe-coding' | 'ai-prompt';
  nature: string;
  practice: string;
  result: string;
  points?: string[];
}

const AI_EXPLORATIONS: AIExploration[] = [
  {
    title: 'D-watch 智能工业手表',
    subtitle: 'Vibe Coding: 从概念手绘到功能原型的实机闭环与独立部署',
    tag: '交互探索 · 实机协同 · Vibe Coding',
    status: '在线运行中',
    url: 'https://my-app-alpha-eight-93.vercel.app/',
    type: 'vibe-coding',
    nature: '基于公司项目中的工业手表场景展开的个人技术探索。试图打破原有二维屏幕的静态约束、不依赖常规开发排期，从物理长按、轻触、语音协同、多轮对话联动等本源的硬件交互层面，快速闭环验证想法。',
    practice: '使用 Google AI Studio 作为主要协作工具，通过纯自然语言深度对话构建。实现了全套手表物理按键映射、高保真指令菜单以及端到端状态逻辑管理，数日内完成整体框架编写。',
    result: '打破了以前设计师只能交付静态高保真的约束，证明了设计师可以在完全不分流团队研发红利的前提下，利用 AI 超高速、零阶地跑通硬件运行态模型验证。',
    points: ['全物理按键硬件级映射高真度交互', '语音识别唤醒多轮模拟反馈气泡', '离线首屏与智能PDA任务派发连携']
  },
  {
    title: '草料二维码 · 提示词模版库',
    subtitle: 'AI 辅助 AI: 为非技术背景用户定制的高可用 AI 识别与配置工作流',
    tag: '系统设计 · 生产力工具 · AI 赋能者',
    status: '在线运行中',
    url: 'https://prompt-template-library-3f054e3b-1300203862.tcloudbaseapp.com/',
    type: 'ai-prompt',
    nature: '为应对草料二维码 AI 识别组件配置门槛高、提示词不规范、反复测试受阻等痛点，精心重构。将原本生硬、离散的后台 Prompt 规则配置转化为前台完全可视化的“画板圈选、鼠标划定、量程微调”。',
    practice: '打通生产最主流的「通用文字、数字仪表、指针仪表、液柱、状态、固定文本」6大识别类目，完整实现区域画圈定位与小数点精度微调，并完美模拟合成了草料控制台的左侧嵌入。',
    result: '定义了 AI 时代设计师的极高溢价空间——产品设计师不仅是 AI 工具的使用者，更应成为特定行业垂直场景中“高阶 AI 识别和提示词合成工作流”的体系化定义者。',
    points: ['6大工业场景传感器微件可视化框选', '高精度热区范围圈定与量程标定器']
  }
];

const FUTURE_LAB_EXPLORATIONS = [
  { 
    title: 'AI Agent: 工业现场语音交互实验', 
    status: '实验性 / R&D', 
    desc: '聚焦工业车间喧嚣背景下的轻声采集过滤、智能工序语境预置与关键异常词零延时拦截处理。' 
  },
  { 
    title: '智能看板: 基于大模型的生产数据可视化', 
    status: '待完善 / Backlog', 
    desc: '利用大语言模型（NL2SQL）动态计算设备综合效率（OEE）并在看板侧完成自适应美化重组。' 
  }
];

const RESUME_ITEMS = [
  {
    year: '2020 — 2026',
    title: '交互设计师 · 浙江中之杰智能系统有限公司',
    desc: '• 主导低代码配置工具：设计业务套件框架，非技术人员拖拽套件、填写参数即可生成页面。<br/>' +
          '• 主导生产执行核心模块：为一线工人设计固定框架+局部可配的配置模式。<br/>' +
          '• 主导检验登记多端协同：覆盖PDA、PAD、PC，统一数据流转。<br/>' +
          '• 建立设计规范体系，确保多端一致性。<br/>' +
          '• 负责交互设计师内外部培养框架的制定与落地（含招聘JD、能力观察框架、内部转型带教）。',
    highlight: '主导实现复杂工业软件系统从0到1的交互体验与规范统一落地，成功运用低代码机制为非技术产研解耦赋能。'
  },
  {
    year: '2018 — 2020',
    title: '产品经理 · 宁波旭链科技有限公司 / 宁波瀚鼎融创通讯科技有限公司',
    desc: '参与需求分析与功能设计，完成从需求到验收的闭环。<br/>' +
          '• <b>物联：</b>【兰德力】智能洗衣平台，医疗废物智能流转平台<br/>' +
          '• <b>通讯：</b>【智享云呼】智能呼叫与接听平台<br/>' +
          '• <b>其他：</b>【无尽之门】人类基因太空载荷项目',
    highlight: '横跨物联设备硬件数据交互和实时云呼叫交互等多元底层项目，全生命周期打通从顶层设计、业务建模到最终闭环验收的交付工作流。'
  },
  {
    year: '2017 — 2018',
    title: '技术支持 · 宁波邻家网络科技有限公司（草料二维码）',
    desc: 'SaaS平台客户支持，积累产品逻辑与用户洞察。',
    highlight: '扎根最一线的SaaS客户声音，在真实的纠错和答疑循环中抽象沉淀出对C端/B端交叠态下产品行为的极度同理心灵敏度。'
  }
];

// --- Components ---

const Navbar = () => {
  const [activeSection, setActiveSection] = React.useState('about');

  React.useEffect(() => {
    const sectionToTabMap: Record<string, string> = {
      about: 'about',
      profile: 'about',
      resume: 'about',
      work: 'work',
      ai: 'work',
      thinking: 'thinking',
      'meta-capabilities': 'meta-capabilities'
    };

    const handleScroll = () => {
      // 1. Check if we're near the top of the page
      if (window.scrollY < 80) {
        setActiveSection('about');
        return;
      }

      // 2. Check if we're near the bottom of the page
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      if (window.scrollY + clientHeight >= scrollHeight - 120) {
        setActiveSection('meta-capabilities');
        return;
      }

      // 3. Find which section is most prominent in the viewport
      const sectionIds = ['about', 'profile', 'resume', 'work', 'ai', 'thinking', 'meta-capabilities'];
      let currentActive = 'about';
      let minDistance = Infinity;

      // We define a reference target line in the viewport (25% down the screen representing visual focus)
      const targetLine = window.innerHeight * 0.25;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          
          // Correct check: if the reference line falls within the boundary of this section
          if (rect.top <= targetLine && rect.bottom >= targetLine) {
            currentActive = id;
            break;
          }

          // Fallback tracking: which section's top is closest to our target line
          const distance = Math.abs(rect.top - targetLine);
          if (distance < minDistance) {
            minDistance = distance;
            currentActive = id;
          }
        }
      }

      const mappedTab = sectionToTabMap[currentActive] || 'about';
      setActiveSection(mappedTab);
    };

    // Run once on mount to establish start state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="content-width h-16 flex items-center justify-between">
        <a href="#about" className="flex items-center space-x-3 group">
          <PersonalLogo size="sm" />
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-sm leading-none group-hover:text-blue-600 transition-colors">黄冬晴</span>
            <span className="text-[9px] text-gray-400 font-medium uppercase tracking-wider mt-1">Product Design</span>
          </div>
        </a>
        <div className="flex items-center space-x-2 md:space-x-4 text-xs font-bold">
          <a 
            href="#about" 
            className={`px-3 md:px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 border border-transparent select-none tracking-wide ${
              activeSection === 'about'
                ? 'text-blue-600 bg-blue-50/80 border-blue-100/50 shadow-3xs font-extrabold'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 hover:border-slate-100'
            }`}
          >
            {activeSection === 'about' && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
            )}
            ABOUT 关于我
          </a>

          <a 
            href="#work" 
            className={`px-3 md:px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 border border-transparent select-none tracking-wide ${
              activeSection === 'work'
                ? 'text-indigo-600 bg-indigo-50/80 border-indigo-100/50 shadow-3xs font-extrabold'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 hover:border-slate-100'
            }`}
          >
            {activeSection === 'work' && (
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse shrink-0" />
            )}
            WORK 主要作品
          </a>

          <a 
            href="#thinking" 
            className={`px-3 md:px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 border border-transparent select-none tracking-wide ${
              activeSection === 'thinking'
                ? 'text-amber-600 bg-amber-50/80 border-amber-100/50 shadow-3xs font-extrabold'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 hover:border-slate-100'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeSection === 'thinking' ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'}`} />
            THINKING 人文思考
          </a>

          <a 
            href="#meta-capabilities" 
            className={`px-3 md:px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 border border-transparent select-none tracking-wide ${
              activeSection === 'meta-capabilities'
                ? 'text-orange-600 bg-orange-50 border-orange-100/50 shadow-3xs font-extrabold'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 hover:border-slate-100'
            }`}
          >
            {activeSection === 'meta-capabilities' && (
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse shrink-0" />
            )}
            META 元能力
          </a>
        </div>
      </div>
    </nav>
  );
};

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12 md:mb-10"
  >
    <h2 className="text-xl md:text-2xl font-black tracking-tight text-[#1e293b] mb-1.5">{title}</h2>
    {subtitle && <p className="text-[11px] font-mono text-blue-500 font-bold uppercase tracking-[0.2em]">{subtitle}</p>}
    <div className="h-[3px] w-8 bg-gradient-to-r from-blue-600 to-indigo-600 mt-3 rounded-full opacity-80" />
  </motion.div>
);

const Module = ({ 
  title, 
  content, 
  imgSeed, 
  imgUrl,
  tag = "Case Study",
  reverse = false 
}: { 
  title: string; 
  content: React.ReactNode; 
  imgSeed?: string; 
  imgUrl?: string;
  tag?: string;
  reverse?: boolean 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className={`grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center mb-40 ${reverse ? 'lg:flex-row-reverse' : ''}`}
  >
    <div className={reverse ? 'lg:order-2' : ''}>
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
        <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
        <span>{tag}</span>
      </div>
      <h3 className="text-2xl font-bold mb-8 text-gray-900 leading-tight">{title}</h3>
      <div className="text-gray-600 leading-relaxed space-y-6 text-base md:text-lg">
        {content}
      </div>
    </div>
    <div className={`relative group ${reverse ? 'lg:order-1' : ''}`}>
      <div className="aspect-[4/3] bg-white rounded-[2.5rem] overflow-hidden card-shadow group-hover:card-shadow-hover transition-all duration-700 border border-gray-100 p-4">
        <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
          <img 
            src={imgUrl || `https://picsum.photos/seed/${imgSeed}/1200/900?grayscale`} 
            alt={title} 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>
      </div>
      {/* Decorative floating elements */}
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors duration-700" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors duration-700" />
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div id="app-root" className="min-h-screen bg-dot-pattern relative">
      <Navbar />

      {/* 首页/About */}
      <section id="about" className="section-spacing pt-56 md:pt-72 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="content-width relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Available for new opportunities</span>
                </div>
                <div className="text-sm font-mono text-blue-600 font-bold uppercase tracking-[0.2em]">
                  产品设计 · UI/UX · 宁波/remote
                </div>
              </div>

              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-gray-900 mb-16 text-balance leading-[0.95]">
                在复杂系统中<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-gray-900">
                  建立秩序。
                </span>
              </h1>
              <div className="max-w-2xl">
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-6 font-light">
                  拥有 <span className="text-black font-medium">2 年</span> 产品与 <span className="text-black font-medium">6 年</span> 交互设计（含所有UI落地）经验，深耕工业软件领域。
                  我擅长将复杂的业务需求翻译为清晰、可靠、美观的系统体验，在多维约束下寻找平衡点。
                </p>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-10 pl-6 border-l-2 border-blue-500/20"
                >
                  <p className="text-gray-400 italic text-lg font-serif">
                    “{SITE_CONTENT.hero.motto}”
                  </p>
                </motion.div>
                
                <div className="flex flex-wrap gap-8 items-center">
                  <a href="mailto:614087475@qq.com" className="group flex items-center text-lg font-bold text-gray-900">
                    <span className="border-b-2 border-black pb-1 group-hover:text-blue-600 group-hover:border-blue-600 transition-all">
                      614087475@qq.com
                    </span>
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Decorative Rings */}
                <div className="absolute inset-0 -m-4 border border-blue-100 rounded-full animate-spin-slow opacity-50" />
                <div className="absolute inset-0 -m-8 border border-indigo-50 rounded-full animate-spin-slow-reverse opacity-30" />
                
                {/* Avatar Container */}
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full p-3 bg-white shadow-2xl shadow-blue-500/10 border border-gray-100 relative z-10 overflow-hidden">
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-50">
                    <img 
                      src={SITE_CONTENT.hero.avatarUrl} 
                      alt="黄冬晴"
                      className="w-full h-full object-cover object-[75%_center] hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-100 z-20 flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Curious Mind</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 个人信息 */}
      <section id="profile" className="py-24 bg-white border-y border-gray-100">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Profile</h2>
              <PersonalLogo size="lg" />
            </div>
            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-16">
              <div>
                <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">Name / 姓名</label>
                <p className="text-2xl font-bold text-gray-900">黄冬晴 <span className="text-gray-400 font-light ml-2">Doky</span></p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">Location / 城市</label>
                <p className="text-xl text-gray-900">浙江 · 宁波</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">Education / 院校</label>
                <p className="text-xl text-gray-900">宁波工程学院 · 工业设计</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">Contact / 邮箱</label>
                <p className="text-xl text-gray-900">614087475@qq.com</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">Identity / 身份</label>
                <p className="text-xl text-gray-900">1994.02 · 女</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 履历 */}
      <section id="resume" className="section-spacing relative overflow-hidden bg-slate-50/20 border-b border-gray-100">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/30 -skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="content-width relative z-10">
          <SectionTitle title="履历" subtitle="Professional Journey" />
          
          <div className="relative mt-24">
            <div className="absolute left-0 md:left-[20%] top-0 bottom-0 w-px bg-gradient-to-b from-blue-200 via-gray-200 to-transparent hidden md:block" />

            <div className="space-y-32">
              {RESUME_ITEMS.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-16"
                >
                  <div className="md:text-right md:col-span-1">
                    <span className="text-lg font-mono text-blue-500 font-medium">{item.year}</span>
                  </div>

                  <div className="absolute left-[-5px] md:left-[calc(20%-5px)] top-2.5 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-blue-100 hidden md:block" />

                  <div className="md:col-span-4 group">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                    <div className="max-w-3xl">
                      <p 
                        className="text-lg text-gray-500 leading-relaxed mb-8 font-light"
                        dangerouslySetInnerHTML={{ __html: item.desc }}
                      />
                      <div className="p-6 bg-white rounded-[2rem] border border-gray-100 card-shadow group-hover:card-shadow-hover transition-all duration-500">
                        <div className="flex items-center text-blue-600 mb-3">
                          <Zap className="w-4 h-4 mr-2" />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Key Insight</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900 leading-relaxed">
                          {item.highlight}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 主要项目 */}
      <section id="work" className="section-spacing bg-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="content-width relative z-10">
          <SectionTitle title="主要作品" subtitle="Selected Works" />
          
          {/* Main Dework Intro Section */}
          <DeworkIntro />

          {/* User Personas and Scenarios Segment */}
          <UsersScenarios />

          {/* 模块一：移动应用管理 */}
          <motion.div
            id="mobile-management"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="scroll-mt-28 mb-40"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
              <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
              <span>{SITE_CONTENT.modules.mobileAppManagement.tag}</span>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900 leading-tight">
              移动应用管理 · 低代码搭建
            </h3>
            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed w-full max-w-full text-justify mb-10">
              {SITE_CONTENT.modules.mobileAppManagement.lead}
            </p>
            
            {/* 核心多端配置面板比对 */}
            <MobileAppManagement />
          </motion.div>

          {/* 模块二：生产执行核心 */}
          <motion.div
            id="production-pda"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="scroll-mt-28 mb-40"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
              <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
              <span>{SITE_CONTENT.modules.productionCore.tag}</span>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900 leading-tight">
              生产执行 · 模块化配置框架
            </h3>
            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed w-full max-w-full text-justify mb-10">
              {SITE_CONTENT.modules.productionCore.lead}
            </p>
            
            {/* 核心PDA端与模块重构配置比对 */}
            <ProductionCoreManagement />
          </motion.div>

          {/* 模块三：检验登记-多端协同设计 */}
          <motion.div
            id="inspection-collab"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="scroll-mt-28 mb-40"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
              <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
              <span>{SITE_CONTENT.modules.inspectionCollaboration.tag}</span>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900 leading-tight">
              检验登记 · 多端协同设计
            </h3>
            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed w-full max-w-full text-justify mb-10">
              {SITE_CONTENT.modules.inspectionCollaboration.lead}
            </p>
            
            {/* 核心多设备协同动态仿真终端 */}
            <MultiDeviceCollaborative />
          </motion.div>

          {/* 设计延伸与专项能力模块 */}
          <DesignExtension />

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-32 pt-16 border-t border-gray-100 text-center w-full"
          >
            <p className="text-xl text-gray-400 italic font-light leading-relaxed">
              “收获是：面对复杂业务能理清结构，面对模糊需求能推动清晰，在各种约束下找到平衡点。”
            </p>
          </motion.div>
        </div>
      </section>



      {/* AI探索 */}
      <section id="ai" className="section-spacing bg-[#f8fafc] border-t border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="content-width relative z-10">
          <SectionTitle title="AI探索 / 实验" subtitle="AI Lab & Experiments" />
          <div className="mb-20 w-full text-left">
            <p className="text-lg text-slate-500 leading-relaxed font-light">
              不仅将 AI 作为设计工具，更积极探索将 AI 深度注入工作流程。以下借助 <span className="text-black font-semibold">Vibe Coding</span> 模式，与大语言模型协作独立完成高保真端到端开发的部署成果，包含完整的业务逻辑与线上入口：
            </p>
          </div>

          <div className="space-y-16">
            {AI_EXPLORATIONS.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white rounded-[2.5rem] border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-500 overflow-hidden p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 group text-left"
              >
                {/* Left Block: Content */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div>
                    {/* Header badges */}
                    <div className="flex items-center space-x-3 mb-6">
                      <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-100 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-3xs select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        {exp.status}
                      </span>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono select-none">
                        {exp.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight leading-tight mb-2 group-hover:text-blue-600 transition-colors select-none">
                      {exp.title}
                    </h3>
                    <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-8 select-none">
                      {exp.subtitle}
                    </p>

                    {/* Detailed structural blocks mapping exact screenshot information */}
                    <div className="space-y-6 text-slate-600">
                      {/* Section 1 */}
                      <div className="border-l-2 border-slate-100 pl-4 py-0.5 hover:border-blue-500 transition-colors">
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 font-extrabold mb-1 select-none">
                          {exp.type === 'vibe-coding' ? '项目性质 / Project Nature' : '项目定位 / Project Position'}
                        </span>
                        <p className="text-slate-500 text-xs md:text-sm leading-relaxed text-justify font-light">
                          {exp.nature}
                        </p>
                      </div>

                      {/* Section 2 */}
                      <div className="border-l-2 border-slate-100 pl-4 py-0.5 hover:border-blue-500 transition-colors">
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 font-extrabold mb-1 select-none">
                          {exp.type === 'vibe-coding' ? '实践过程 / Practice Flow' : '问题定义 / Value Definition'}
                        </span>
                        <p className="text-slate-500 text-xs md:text-sm leading-relaxed text-justify font-light">
                          {exp.practice}
                        </p>
                      </div>

                      {/* Section 3 */}
                      <div className="border-l-2 border-slate-100 pl-4 py-0.5 hover:border-blue-400 transition-colors">
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 font-extrabold mb-1 select-none">
                          {exp.type === 'vibe-coding' ? '当前状态 / Progress Status' : '核心方案 / Core Features'}
                        </span>
                        <p className="text-slate-500 text-xs md:text-sm leading-relaxed text-justify font-light">
                          {exp.result}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights and Actions CTA */}
                  <div>
                    {exp.points && (
                      <div className="flex flex-wrap gap-2.5 mb-8">
                        {exp.points.map((pt, pIdx) => (
                          <span key={pIdx} className="text-[10px] md:text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1 rounded-xl select-none">
                            ✓ {pt}
                          </span>
                        ))}
                      </div>
                    )}

                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2.5 px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 shadow-md active:scale-[0.98] transition-all text-xs md:text-sm tracking-wide select-none cursor-pointer"
                    >
                      <span>运行查看在线部署原型</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right Block: Screen Illustration/Interactive CSS Mockup */}
                <div className={`lg:col-span-5 bg-[#f8fafc]/50 rounded-[2.5rem] border border-slate-200/60 flex flex-col items-center justify-center relative min-h-[350px] lg:min-h-full ${exp.type === 'vibe-coding' ? 'p-6 py-10' : 'p-2'}`}>
                  {exp.type === 'vibe-coding' ? (
                    <div className="flex flex-col gap-8 w-full items-center justify-center py-4 relative shrink-0">
                      {/* Watch 1 (New, on Top): Audio Interaction State "小沃助手" */}
                      <div className="relative w-64 h-64 flex items-center justify-center scale-95 md:scale-100 select-none shrink-0">
                        {/* Three Protruding Right-side Physical Tabs / Buttons exactly like the reference image */}
                        {/* Tab 1: 好的 */}
                        <div className="absolute left-[92%] top-[12%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider">好的</span>
                          <div className="flex flex-col gap-0.5 items-center">
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                          </div>
                        </div>

                        {/* Tab 2: HM */}
                        <div className="absolute left-[92%] top-[40%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1.5 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider font-mono">HM</span>
                          <div className="w-4 h-4 rounded border border-slate-700/60 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-xs border border-transparent" />
                          </div>
                        </div>

                        {/* Tab 3: BK */}
                        <div className="absolute left-[92%] top-[68%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1.5 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider font-mono">BK</span>
                          <div className="w-3 h-3 rounded-full bg-slate-700/65 border border-slate-800 shadow-inner" />
                        </div>

                        {/* Watch Case Frame (Chunky Dark Gray Carbon Chassis) */}
                        <div className="absolute inset-0 bg-[#1c1d1f] border-[8px] border-[#222426] shadow-2xl rounded-[2.8rem] flex items-center justify-center z-10 overflow-hidden">
                          
                          {/* Screws at the 4 corners of the outer frame bezel */}
                          <div className="absolute top-3.5 left-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform rotate-45" />
                          </div>
                          <div className="absolute top-3.5 right-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform -rotate-12" />
                          </div>
                          <div className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform -rotate-45" />
                          </div>
                          <div className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform rotate-12" />
                          </div>

                          {/* Internal Bezel border */}
                          <div className="w-[88%] h-[88%] bg-[#090b0d] rounded-[2rem] border-2 border-[#121416] p-3 flex flex-col justify-between text-left relative overflow-hidden select-none shadow-[2px_2px_15px_rgba(0,0,0,0.8)_inset]">
                            {/* Dot Grid matrix pattern (custom high-tech background) */}
                            <div className="absolute inset-0 opacity-[0.14] pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(240, 240, 255, 0.4) 1px, transparent 1px)', backgroundSize: '8px 8px' }} />

                            {/* Top lighting reflection glossy shine */}
                            <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none transform rotate-12 z-20" />

                            {/* Voice Interface Waveform Circle with Ring (Top Half) */}
                            <div className="relative w-full h-[6.5rem] flex flex-col items-center justify-center mt-1">
                              {/* Blue Glowing Circular Sound Ring */}
                              <div className="relative w-[5.5rem] h-[5.5rem] bg-gradient-to-tr from-[#0a1122]/90 to-[#121c3b]/90 border-[2.5px] border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.35)] rounded-full flex flex-col items-center justify-center overflow-hidden">
                                {/* Dot background inside the ring */}
                                <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px)', backgroundSize: '4px 4px' }} />
                                
                                {/* Dynamic vertical speech waveform lines inside the ring */}
                                <div className="flex items-end justify-center gap-1 h-6 mb-1 z-10">
                                  <motion.span animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }} className="w-[3px] h-6 bg-[#499dff] rounded-full shadow-[0_0_6px_rgba(59,130,246,0.6)] origin-bottom" />
                                  <motion.span animate={{ scaleY: [0.4, 1.1, 0.4] }} transition={{ repeat: Infinity, duration: 1.1, delay: 0.15, ease: "easeInOut" }} className="w-[3px] h-6 bg-[#499dff] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)] origin-bottom" />
                                  <motion.span animate={{ scaleY: [0.3, 0.9, 0.3] }} transition={{ repeat: Infinity, duration: 1.1, delay: 0.3, ease: "easeInOut" }} className="w-[3px] h-6 bg-[#499dff] rounded-full shadow-[0_0_6px_rgba(59,130,246,0.6)] origin-bottom" />
                                  <motion.span animate={{ scaleY: [0.5, 1.2, 0.5] }} transition={{ repeat: Infinity, duration: 1.1, delay: 0.45, ease: "easeInOut" }} className="w-[3px] h-6 bg-[#499dff] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)] origin-bottom" />
                                  <motion.span animate={{ scaleY: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 1.1, delay: 0.6, ease: "easeInOut" }} className="w-[3px] h-6 bg-[#499dff] rounded-full shadow-[0_0_6px_rgba(59,130,246,0.6)] origin-bottom" />
                                </div>

                                <span className="text-[8.5px] text-[#7eb4ff] font-bold font-sans tracking-widest leading-none z-10 select-none">
                                  小沃 助手
                                </span>
                                <div className="w-7 h-[1px] bg-[#4fa1ff]/80 mt-1 rounded-full z-10 shadow-[0_0_4px_rgba(79,161,255,0.5)]" />
                              </div>
                            </div>

                            {/* Middle prompt text exactly like screenshot */}
                            <div className="text-center text-[10.5px] font-bold text-slate-100 py-1.5 select-none leading-relaxed tracking-wide mt-1">
                              请说出登录指令或员工号
                            </div>

                            {/* Stacked Pills for Status End commands: Auto & Manual */}
                            <div className="flex flex-col gap-1.5 w-full mb-1">
                              <div className="bg-[#121417]/95 border border-white/[0.04] rounded-lg py-1 px-2.5 flex items-center justify-between text-[7px] w-full text-slate-400 select-none">
                                <span className="font-semibold text-slate-300">自动结束</span>
                                <span className="text-[#3b82f6] font-extrabold bg-[#1e293b]/50 px-1.5 py-0.5 rounded border border-blue-500/15 font-mono">静音 2S</span>
                              </div>
                              <div className="bg-[#121417]/95 border border-white/[0.04] rounded-lg py-1 px-2.5 flex items-center justify-between text-[7px] w-full text-slate-400 select-none">
                                <span className="font-semibold text-slate-300">手动结束</span>
                                <span className="text-[#00f59b] font-extrabold bg-[#064e3b]/50 px-1.5 py-0.5 rounded border border-emerald-500/15 font-mono">短按 GLOVE</span>
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>

                      {/* Watch 2 (Original, on Bottom): Scan Object Interaction State "等待扫描" */}
                      <div className="relative w-64 h-64 flex items-center justify-center scale-95 md:scale-100 select-none shrink-0">
                        {/* Three Protruding Right-side Physical Tabs / Buttons exactly like the reference image */}
                        {/* Tab 1: 好的 */}
                        <div className="absolute left-[92%] top-[12%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider">好的</span>
                          <div className="flex flex-col gap-0.5 items-center">
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                            <span className="w-4 h-1 bg-[#151617] rounded-full" />
                          </div>
                        </div>

                        {/* Tab 2: HM */}
                        <div className="absolute left-[92%] top-[40%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1.5 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider font-mono">HM</span>
                          <div className="w-4 h-4 rounded border border-slate-700/60 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-xs border border-transparent" />
                          </div>
                        </div>

                        {/* Tab 3: BK */}
                        <div className="absolute left-[92%] top-[68%] w-11 h-14 bg-[#1e2022] border-y-2 border-r-2 border-[#121314] rounded-r-[0.9rem] shadow-lg p-2 flex flex-col items-center justify-center gap-1.5 z-0">
                          <span className="text-[7.5px] font-bold text-slate-450 select-none tracking-wider font-mono">BK</span>
                          <div className="w-3 h-3 rounded-full bg-slate-700/65 border border-slate-800 shadow-inner" />
                        </div>

                        {/* Watch Case Frame (Chunky Dark Gray Carbon Chassis) */}
                        <div className="absolute inset-0 bg-[#1c1d1f] border-[8px] border-[#222426] shadow-2xl rounded-[2.8rem] flex items-center justify-center z-10 overflow-hidden">
                          
                          {/* Screws at the 4 corners of the outer frame bezel */}
                          <div className="absolute top-3.5 left-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform rotate-45" />
                          </div>
                          <div className="absolute top-3.5 right-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform -rotate-12" />
                          </div>
                          <div className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform -rotate-45" />
                          </div>
                          <div className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 rounded-full bg-[#111213] border border-slate-700 flex items-center justify-center shadow-inner">
                            <div className="w-1.5 h-0.5 bg-slate-600 rounded transform rotate-12" />
                          </div>

                          {/* Internal Bezel border */}
                          <div className="w-[88%] h-[88%] bg-[#090b0d] rounded-[2rem] border-2 border-[#121416] p-3 flex flex-col justify-between text-left relative overflow-hidden select-none shadow-[2px_2px_15px_rgba(0,0,0,0.8)_inset]">
                            {/* Dot Grid matrix pattern (custom high-tech background) */}
                            <div className="absolute inset-0 opacity-[0.14] pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(240, 240, 255, 0.4) 1px, transparent 1px)', backgroundSize: '8px 8px' }} />

                            {/* Top lighting reflection glossy shine */}
                            <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none transform rotate-12 z-20" />

                            {/* Scanner Box Region */}
                            <div className="relative w-full h-[6.5rem] bg-[#0c0d10]/90 border border-white/[0.03] rounded-2xl flex items-center justify-center overflow-hidden shadow-[inset_0_4px_12px_rgba(0,0,0,0.9)] mt-1.5">
                              {/* Neon targeting brackets at corners */}
                              <div className="absolute top-2 left-2.5 w-3 h-3 border-l-2 border-t-2 border-[#00f59b] rounded-tl-sm shadow-[0_0_4px_rgba(0,245,155,0.4)]" />
                              <div className="absolute top-2 right-2.5 w-3 h-3 border-r-2 border-t-2 border-[#00f59b] rounded-tr-sm shadow-[0_0_4px_rgba(0,245,155,0.4)]" />
                              <div className="absolute bottom-2 left-2.5 w-3 h-3 border-l-2 border-b-2 border-[#00f59b] rounded-bl-sm shadow-[0_0_4px_rgba(0,245,155,0.4)]" />
                              <div className="absolute bottom-2 right-2.5 w-3 h-3 border-r-2 border-b-2 border-[#00f59b] rounded-br-[0.25rem] shadow-[0_0_4px_rgba(0,245,155,0.45)]" />

                              {/* Center Package visual floating slowly with perspective tilt */}
                              <motion.div 
                                animate={{ y: [-3, 3, -3], rotate: [0, 4, 0] }}
                                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                                className="relative z-10 flex flex-col items-center justify-center"
                              >
                                <Package className="w-11 h-11 text-amber-500/80 filter drop-shadow-[0_4px_12px_rgba(245,158,11,0.3)]" />
                              </motion.div>

                              {/* Green Scanning line passing through target box */}
                              <motion.div
                                animate={{ y: [-20, 20, -20] }}
                                transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                                className="absolute left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#00f59b] to-transparent shadow-[0_0_8px_#00f59b] z-20 pointer-events-none"
                              />
                            </div>

                            {/* System Status message exactly like reference image */}
                            <div className="text-center text-[10px] uppercase font-bold tracking-[0.2em] text-[#00f59b] animate-pulse my-auto filter select-none" style={{ textShadow: "0 0 6px rgba(0, 245, 155, 0.5)" }}>
                              等待扫描
                            </div>

                            {/* Control Bar Dock Panel exactly like reference image */}
                            <div className="bg-[#121417] border border-white/[0.04] rounded-lg py-1 px-2 flex items-center justify-between text-slate-400 relative z-10 mb-1">
                              {/* Left Camera icon with blinking Flash */}
                              <div className="flex items-center justify-center flex-1 border-r border-[#15171a] pr-1 relative">
                                <Camera className="w-3.5 h-3.5 text-slate-400" />
                                <span className="absolute top-0.5 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping opacity-60" />
                              </div>
                              
                              {/* Center dynamic assistant indicator */}
                              <div className="flex items-center justify-center gap-1.5 flex-2 px-1 text-[8px] font-bold text-slate-450 font-mono">
                                <Mic className="w-3.5 h-3.5 text-[#00f59b] animate-pulse" />
                                <span>小沃 AI</span>
                              </div>

                              {/* Right Keyboard input trigger */}
                              <div className="flex items-center justify-center flex-1 border-l border-[#15171a] pl-1">
                                <Keyboard className="w-3.5 h-3.5 text-slate-400/90" />
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <PromptIllustration />
                  )}
                </div>
              </motion.div>
            ))}
          </div>


        </div>
      </section>

      {/* 人文思考 —— 桂宝 */}
      <GuiBaoThinking />

      {/* META 元能力 */}
      <MetaCapabilities />

      <footer className="py-16 bg-gray-900 text-center border-t border-white/5">
        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.3em]">
          © 2026 黄冬晴. Built with Order & Curiosity.
        </p>
      </footer>

    </div>
  );
}
