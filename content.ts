/**
 * 🖼️ 图片与内容管理中心
 * 
 * 💡 操作指南：
 * 1. 准备好您的图片，放入项目的 /public 文件夹中。
 * 2. 在下方对应的模块中，修改 imgUrl 的值为您的文件名（记得加 / 符号）。
 * 3. 如果想使用网络图片，直接粘贴完整的网址即可。
 */

export const SITE_CONTENT = {
  // 全局配置
  hero: {
    avatarUrl: "/avatar.jpg", // 您的头像图片
    motto: "见藐小之物必细察其纹理，故时有物外之趣。", // 您的座右铭
  },

  // 核心项目模块
  modules: {
    // 模块一：移动应用管理
    mobileAppManagement: {
      title: "模块一：移动应用管理",
      tag: "模块一",
      lead: "为满足不同车间个性化需求，设计一套基于拖拽的移动端页面配置工具。",
      imgUrl: "/mobile-management.png", // 可以命名为 mobile-management.png 放入 public 文件夹
    },

    // 模块二：生产执行核心
    productionCore: {
      title: "模块二：生产执行核心",
      tag: "模块二",
      lead: "在产品经理规划生产执行模块时，初期原型参考了模块一的拖拽式交互框架（我原来设计的）。但经过场景分析，我发现生产执行更适合固定框架下的局部配置——工人操作路径应高度稳定，而非自由搭建页面。拖拽式反而会增加配置复杂度，容易出错。",
      imgUrl: "/pda-terminal.png", // 可以命名为 pda-terminal.png 放入 public 文件夹
    },

    // 模块三：检验登记-多端协同设计
    inspectionCollaboration: {
      title: "模块三：检验登记 · 多端协同设计",
      tag: "模块三",
      lead: "面对质检多角色、繁杂表单，设计覆盖多终端的实时同步与协同作业体验。",
      imgUrl: "/inspection-collab.png", // 可以命名为 inspection-collab.png 放入 public 文件夹
    }
  }
};
