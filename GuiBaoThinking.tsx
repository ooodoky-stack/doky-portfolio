import React from 'react';

interface StoryWord {
  char: string;
  pronunciation: string;
  context: string;
  story: string;
}

export default function GuiBaoThinking() {
  // The poetic result words - demonstrating the "connection and awakening"
  const REFLECTIVE_WORDS: StoryWord[] = [
    {
      char: '孙',
      pronunciation: 'sūn',
      context: '大孙子',
      story: '她闭着眼睛也能数清孙子衣服上有几颗扣子，但在以前，这个由一横一撇代表他的视觉符号，对她而言却重若千钧。我们用屏幕正中的笔画连成最舒服的比喻：像不像您搂着孙子小肩膀时的模样？'
    },
    {
      char: '厕',
      pronunciation: 'cè',
      context: '洗手间',
      story: '在公共洗手间门口，她曾因为看不懂那两个不认识的字而焦灼在寒风里。认识这个字，是为了让她走得踏实，获得本就属于她的日常出行尊严。'
    },
    {
      char: '超',
      pronunciation: 'chāo',
      context: '大超市',
      story: '菜市场上算账，她远比任何人精明。她熟知超市是那个堆满货物的大盒子，当这两个字与脑中积累了几十年的生活图景拼合在一起时，常识被重新点亮。'
    },
    {
      char: '药',
      pronunciation: 'yào',
      context: '白药瓶',
      story: '面对复杂的电子挂号和带有繁杂说明的白色小药瓶，她不必再眯着眼靠瓶盖颜色去猜。让她拥有在数字医疗时代中，最底线且安全的辨识与掌握感。'
    }
  ];

  return (
    <section id="thinking" className="section-spacing bg-white border-y border-slate-200/50 relative scroll-mt-20 overflow-hidden">
      {/* Soft natural background texture */}
      <div className="absolute inset-0 bg-[#f9f8f6]/40 pointer-events-none" />
      <div className="absolute top-24 right-[-10%] w-[40rem] h-[40rem] bg-amber-50/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="content-width relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 relative text-left">
          <span className="font-mono text-xs md:text-sm font-extrabold text-[#cbcbc8] tracking-[0.3em] uppercase select-none mb-2">
            DESIGN THINKING & HUMANISM EXPLORATION
          </span>
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl md:text-3.5xl font-black text-slate-800 select-none tracking-tight">
              人文思考
              <span className="text-amber-500 ml-1">.</span>
            </h2>
          </div>
          <p className="text-gray-450 text-sm font-light mt-3 w-full max-w-full text-justify leading-relaxed animate-fade-in">
            设计的本质其实是去关怀具体的人。不只是设计冷冰冰的工业效率套件，更要用设计的体温，去注视那些在技术列车疾驰时落在站台上的人。在这个非商业的设计探索中，展现我对真实生命的关怀与理解。
          </p>
        </div>

        {/* Editorial Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start text-left">
          
          {/* Left Column: The Narrative Text (Poems & Story blocks) */}
          <div className="lg:col-span-7 space-y-12 pr-0 lg:pr-8">
            
            {/* Project Cover Block */}
            <div className="border-b border-stone-200/60 pb-8">
              <h3 className="text-5xl font-black text-stone-900 tracking-tight leading-none mb-3 font-serif">
                桂宝
              </h3>
              <p className="text-base text-amber-700/90 font-medium tracking-wide">
                一个关注中老年文盲群体的设计探索项目
              </p>
            </div>

            {/* The Poem of Grandma GuiBao */}
            <div className="bg-[#fcfcfb] rounded-[1.8rem] border border-stone-200/50 p-8 md:p-10 shadow-sm">
              <div className="font-serif text-stone-800 space-y-2.5 text-base md:text-[16px] leading-relaxed pl-6 border-l-2 border-amber-500/60 tracking-wider">
                <p className="font-bold text-stone-900 text-[18px]">桂宝是我的奶奶。</p>
                <p>她出生在桂花盛开的秋天。</p>
                <p>小时候是班里的大班长。</p>
                <p>会背很多课文。</p>
                
                <p className="text-stone-900 font-extrabold pt-4 pb-0.5 text-lg">后来，我把这个项目叫做「桂宝」。</p>
                <p>因为我始终觉得，</p>
                <p>她本该认识更多字。</p>
                <p>总有一些人，</p>
                <p>没等到属于他们的机会。</p>
                
                <p className="text-amber-800 font-extrabold pt-4">那些没等到的，</p>
                <p className="text-amber-800 font-extrabold">我们慢慢补。</p>
              </div>
            </div>

            {/* Design Insight Narrative Blocks */}
            <div className="space-y-8">
              <div>
                <h4 className="text-stone-905 font-bold font-serif mb-2.5 text-lg flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  被遗漏的千万个“桂宝”
                </h4>
                <p className="text-stone-600 text-sm md:text-base font-light leading-relaxed text-justify">
                  她们能够麻利地种菜、喂养家禽、带大儿孙，甚至凭借极佳的记性脑补并默记下几十个亲友的长串电话号码。
                  但在铺天盖地的扫码、数字导航、挂号与电子支付主宰生活时，不认识字符的她们失去了对话的资格，被迫陷入越发深层的沉默。
                  她们被隔绝，并非因为愚钝，仅仅是因为缺少了一个走入书面世界、揭示文字尊严的平等机会。
                </p>
              </div>

              <div>
                <h4 className="text-stone-905 font-bold font-serif mb-2.5 text-lg flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  设计理念：识字作为「唤醒」
                </h4>
                <p className="text-stone-600 text-sm md:text-base font-light leading-relaxed text-justify">
                  传统的识字工具往往带有居高临下的“教学”和“灌输”姿态：从零开始考试、拼读，容易挫伤长辈脆弱的自尊心。
                  而长辈在生活中沉淀了极度充沛的实体认知常识。
                  对她们而言，字词的学习应当是一种<strong>“认亲”式的视觉连结</strong> ── 唤醒她们脑中早已掌握并熟读一生的常识碎片。
                  原来生活中那个最亲切的人，在纸上，是用这个优美的形状所指代。
                </p>
              </div>

              <div>
                <h4 className="text-stone-905 font-bold font-serif mb-2.5 text-lg flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  桂宝的无胜负机制
                </h4>
                <p className="text-stone-600 text-sm md:text-base font-light leading-relaxed text-justify">
                  为了消除对失败的恐惧，项目探索没有考卷、不做测验、淡化分数、排除社交比较。
                  仅用温和舒适的乡音将笔画拟态为日常家常场景。
                  认错时没有高昂刺耳的提示音与叉号，只有一声静静的“不碍事，我们慢慢学”。在微小的认可中，让长辈拥有底线般的掌控感。
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: The Product as a Quiet Story's Result (The Word Wall) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            {/* The Quiet Result Panel (The Old Plaster Wall) */}
            <div className="bg-[#fbfcfa] rounded-[2.2rem] border border-stone-200/50 p-6 md:p-8 shadow-sm relative overflow-hidden select-none">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50/40 rounded-full blur-xl pointer-events-none" />

              <div className="flex flex-col space-y-1 mb-6 text-left">
                <span className="text-[10px] font-mono tracking-widest text-amber-800 uppercase font-semibold">
                  The Outcome of Thought • 思想的设计凝练
                </span>
                <h3 className="text-lg font-bold text-stone-850 font-serif">
                  故事的终点：让温暖重聚的「字里老墙」
                </h3>
                <p className="text-xs text-stone-550 leading-relaxed font-light pt-1">
                  小时候，奶奶会在斑驳的石灰墙角写下只有自己才懂得的白字。那套自建的系统是一生生活的记号。
                  <strong className="text-stone-700">「桂宝」以此为终局的设计构想</strong>：学通一个字后，没有奖牌或勋章，只有让那个熟悉的符号在电子墙上幽幽亮起，成为她安心的自留地。
                </p>
              </div>

              {/* Tiled Flat List of Characters & Stories (One row per word) */}
              <div className="space-y-4.5 mt-6">
                {REFLECTIVE_WORDS.map((w, idx) => (
                  <div 
                    key={idx} 
                    id={`word-row-${idx}`}
                    className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/50 shadow-xs items-start hover:border-stone-350 transition-colors duration-300"
                  >
                    {/* Left side: Clean Word marker box */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-amber-50 border border-amber-200/50 flex flex-col items-center justify-center text-amber-900 select-none">
                      <span className="text-2.5xl font-normal font-serif leading-none mb-0.5">{w.char}</span>
                      <span className="text-[8.5px] font-mono tracking-wider text-amber-600/75">
                        [{w.pronunciation}]
                      </span>
                    </div>

                    {/* Right side: story details */}
                    <div className="flex-1 space-y-1 text-left">
                      <div className="mb-1">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50/60 border border-amber-100/50 px-2 py-0.5 rounded-full inline-block font-serif">
                          生活常识中的唤醒：{w.context}
                        </span>
                      </div>
                      <p className="text-stone-700 text-xs md:text-sm leading-relaxed text-justify font-serif">
                        {w.story}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Design philosophy citation snippet */}
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200/50 text-left select-none relative">
              <p className="text-xs text-stone-500 italic leading-relaxed font-serif text-justify">
                “我们往往把太多精力赋予工业的精巧度以及高净值人群的信息过载，殊不知真正高难度并且伟大的设计探索，往往是去弯下腰，用最谦卑而极简的姿势，去安抚一个颤巍巍想学写自己名字的苍老手指。”
              </p>
            </div>

          </div>

        </div>

        {/* Summary Block */}
        <div className="mt-24 pt-16 border-t border-stone-200/50 text-center w-full">
          <p className="text-lg md:text-xl text-stone-400 italic font-light leading-relaxed font-serif max-w-4xl mx-auto px-4 text-center">
            “收获是：设计的最高溢价与终极价值，都在于关怀具体的人<br />——用最谦卑而体贴的方式，为那些被效率列车抛下的人，重建日常生活的尊严。”
          </p>
        </div>

      </div>
    </section>
  );
}
