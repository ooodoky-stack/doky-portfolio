import React from 'react';
import { motion } from 'motion/react';
import { 
  Brain, 
  HelpCircle, 
  BookOpen, 
  MessageSquare, 
  Anchor, 
  Link2, 
  Sparkles,
  Heart
} from 'lucide-react';

interface Ability {
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ElementType;
  colorClass: string;
  bgLightClass: string;
  borderClass: string;
}

const META_ABILITIES: Ability[] = [
  {
    title: "逻辑",
    subtitle: "给混乱以结构",
    desc: "在德沃克项目中，面对生产全流程的离散功能清单，我将字段按\"工位-作业-任务\"重新归类，建立可配置的结构化框架，让配置员无需开发介入即可完成页面搭建。",
    icon: Brain,
    colorClass: "text-blue-650",
    bgLightClass: "bg-blue-50/70",
    borderClass: "border-blue-100",
  },
  {
    title: "思辨",
    subtitle: "给确定以怀疑",
    desc: "当产品经理沿用模块一的拖拽式框架规划生产执行时，我通过场景分析发现：工人操作路径需要高度稳定，自由拖拽反而增加配置复杂度。最终推动改为固定框架下的局部配置。",
    icon: HelpCircle,
    colorClass: "text-amber-650",
    bgLightClass: "bg-amber-50/70",
    borderClass: "border-amber-100",
  },
  {
    title: "学习",
    subtitle: "给未知以路径",
    desc: "从工业设计到产品经理再到交互设计，每次转型都面临知识缺口。我通过主动承担项目、拆解竞品、建立个人知识库，把未知转化为可执行的学习路径。",
    icon: BookOpen,
    colorClass: "text-emerald-650",
    bgLightClass: "bg-emerald-50/70",
    borderClass: "border-emerald-100",
  },
  {
    title: "表达",
    subtitle: "给孤立以连接",
    desc: "作为团队唯一的交互设计师，我需要把设计决策翻译给开发、产品和客户。通过建立设计规范、撰写用户场景文档，让个人思考变成团队共识。",
    icon: MessageSquare,
    colorClass: "text-indigo-650",
    bgLightClass: "bg-indigo-50/70",
    borderClass: "border-indigo-100",
  },
  {
    title: "定力",
    subtitle: "给流动以锚点",
    desc: "在宁波找不到交互设计岗位时，先做产品经理但坚持目标方向，6年后终于找到交互岗位并深耕至今。在变化中保持核心能力的持续积累。",
    icon: Anchor,
    colorClass: "text-rose-650",
    bgLightClass: "bg-rose-50/70",
    borderClass: "border-rose-100",
  },
  {
    title: "连接",
    subtitle: "给碎片以意义",
    desc: "将零散的项目经验沉淀为可复用的方法：从 D-WATCH 探索到数据树逻辑转化，再到人才培养和招聘标准，让碎片化的工作产生系统价值。",
    icon: Link2,
    colorClass: "text-cyan-650",
    bgLightClass: "bg-cyan-50/70",
    borderClass: "border-cyan-100",
  },
  {
    title: "审美",
    subtitle: "给系统以呼吸",
    desc: "这个作品集网站本身就是我的审美实践：克制的中性色、清晰的字号阶梯、充足的留白、克制的圆角与阴影，以及滚动时元素依次浮现的节奏——让复杂的内容不压迫，让阅读有呼吸感。",
    icon: Sparkles,
    colorClass: "text-purple-650",
    bgLightClass: "bg-purple-50/70",
    borderClass: "border-purple-100",
  },
  {
    title: "温度",
    subtitle: "给理性以关怀",
    desc: "工业软件追求效率与准确，但设计的终点不是系统，而是使用系统的人。「桂宝」让我意识到：面对中老年文盲群体，最克制的视觉符号（一个字、一个颜色、一个生活场景）反而能让尊严感自然浮现。温度不是装饰，而是让复杂工具回归人性的能力。",
    icon: Heart,
    colorClass: "text-orange-655",
    bgLightClass: "bg-orange-50/70",
    borderClass: "border-orange-100",
  }
];

export default function MetaCapabilities() {
  return (
    <section id="meta-capabilities" className="py-24 bg-slate-50 border-t border-slate-200/50 relative overflow-hidden select-none">
      {/* Absolute ambient light spots */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-14 relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="w-full text-left">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-blue-600 rounded"></span>
              <span className="text-xs font-black text-blue-600 uppercase tracking-[0.25em] font-mono">My Design Philosophy</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              META 元能力
            </h2>
            <p className="text-gray-650 text-sm md:text-base leading-relaxed text-left font-light w-full max-w-full">
              当工具越来越强大，设计师的稀缺性不再是<span className="font-semibold text-slate-850 bg-slate-100/50 px-1 py-0.5 rounded">“会用什么软件”</span>，而是<strong className="text-blue-600 font-extrabold bg-blue-50/80 px-1.5 py-0.5 rounded mx-0.5">在模糊和不确定中，找到值得被解决的问题，并推动它落地</strong>。这八个能力，是我面对复杂现实时的底层操作系统。
            </p>
          </div>
        </div>

        {/* View Layout Display - Always Flat as requested */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {META_ABILITIES.map((ability, idx) => {
            const IconComponent = ability.icon;
            return (
              <div
                key={ability.title}
                className="bg-white rounded-[2rem] border border-slate-200/50 p-6 shadow-xs flex flex-col justify-between hover:border-slate-350/80 hover:shadow-md transition-all duration-300 min-h-[290px] group"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl bg-slate-50 border border-slate-100 ${ability.colorClass} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                        {ability.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 font-mono">0{idx + 1}</span>
                  </div>
                  
                  <div className="text-xs font-bold text-slate-800 mb-2.5 font-mono flex items-center gap-1.5 select-none">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>{ability.subtitle}</span>
                  </div>
                  
                  <p className="text-slate-500 text-xs leading-relaxed text-justify font-light select-none">
                    {ability.desc}
                  </p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-slate-50 text-[9px] font-bold text-slate-400 font-mono select-none">
                  META WORKSPACE COMPONENT
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
