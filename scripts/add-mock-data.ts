import { getDb } from "../api/queries/connection";
import { topics, topicReplies, sources } from "../db/schema";

async function addMockData() {
  const db = getDb();

  // ===== More Topics =====
  const topicTitles = [
    "TypeScript 5.8 新特性抢先看",
    "为什么我选择从 React 转到 Svelte？",
    "作为一个10年经验的老程序员，给新人的建议",
    "Docker 和 Podman 该怎么选？",
    "如何优雅地处理前端错误监控？",
    "聊聊我对 AI 编程工具的真实看法",
    "微前端架构落地的踩坑记录",
    "Rust 学习三个月，我放弃了什么？",
    "面试时被问到性能优化，我是这么回答的",
    "团队协作中 Git 工作流的最佳实践",
    "从0到1搭建一个开源项目的心路历程",
    "GraphQL vs REST API，2026年怎么选？",
    "WebAssembly 会取代 JavaScript 吗？",
    "后端程序员学习前端的最佳路径",
    "我做了什么让网站性能提升了300%？",
  ];

  await db.insert(topics).values(
    topicTitles.map((title, i) => ({
      userId: (i % 10) + 1,
      title,
      content: `这是关于"${title}"的讨论内容。欢迎大家发表自己的看法和经验。`,
      author: ["快码船长", "代码猎人", "像素大师", "后端老炮", "自由开发者", "数据达人", "云原生专家", "系统架构师", "运维老鸟", "移动端专家"][i % 10],
      tag: ["技术讨论", "经验分享", "行业观察", "工具推荐"][i % 4],
      replies: Math.floor(Math.random() * 100) + 5,
      views: Math.floor(Math.random() * 5000) + 500,
    }))
  );

  // ===== More Topic Replies =====
  const replyContents = [
    "说得很有道理，我也遇到过类似的情况。",
    "这个观点我不太同意，实际上...",
    "补充一下，还有一个更好的方案是...",
    "感谢分享，学到了很多！",
    "请问有具体的代码示例吗？",
    "这个方案在生产环境验证过吗？",
    "我之前试过，确实效果不错。",
    "有没有考虑过边缘情况的处理？",
    "这个思路很新颖，值得深入研究。",
    "能推荐一些相关的学习资料吗？",
    "我们公司也在用类似的方案。",
    "性能方面有什么测试数据吗？",
    "对于小型团队来说会不会太重了？",
    "写得真好，收藏了！",
    "期待后续的更新和深入分析。",
  ];

  await db.insert(topicReplies).values(
    replyContents.map((content, i) => ({
      topicId: (i % 8) + 1,
      userId: (i % 10) + 1,
      author: ["快码船长", "代码猎人", "像素大师", "后端老炮", "自由开发者", "数据达人", "云原生专家", "系统架构师", "运维老鸟", "移动端专家"][i % 10],
      content,
    }))
  );

  // ===== More Sources =====
  const sourceItems = [
    { title: "企业级微服务脚手架", desc: "基于 Spring Cloud Alibaba 的微服务全套解决方案", detail: "包含网关、注册中心、配置中心、熔断限流、分布式事务", price: "¥199", tags: "Java,SpringCloud,微服务", downloads: 890, stars: 234 },
    { title: "Admin-Pro 后台模板", desc: "Vue3 + Vite + TypeScript 企业级中后台模板", detail: "50+页面、权限管理、主题切换、国际化、表格导出", price: "¥89", tags: "Vue3,Vite,TypeScript", downloads: 1560, stars: 456 },
    { title: "微信小程序组件库", desc: "高质量原生小程序 UI 组件库", detail: "60+组件、主题定制、按需引入、文档完善", price: "免费", tags: "小程序,TypeScript,UI", downloads: 3420, stars: 789 },
    { title: "Node.js 爬虫框架", desc: "基于 Puppeteer 的高性能爬虫框架", detail: "支持分布式、自动重试、数据清洗、可视化监控", price: "¥59", tags: "Node.js,Puppeteer,爬虫", downloads: 678, stars: 198 },
    { title: "Flutter 社交APP模板", desc: "完整的即时通讯社交应用源码", detail: "聊天、朋友圈、附近的人、音视频通话、红包", price: "¥299", tags: "Flutter,IM,社交", downloads: 1230, stars: 345 },
    { title: "Python 量化交易框架", desc: "基于 Backtrader 的量化交易策略框架", detail: "策略回测、实盘交易、风险管理、可视化报告", price: "¥159", tags: "Python,量化,金融", downloads: 890, stars: 267 },
    { title: "Go 语言即时通讯服务端", desc: "千万级并发 IM 服务端源码", detail: "WebSocket、消息持久化、多端同步、消息撤回、已读回执", price: "¥399", tags: "Go,IM,高并发", downloads: 2340, stars: 567 },
    { title: "React 数据可视化大屏", desc: "企业级数据可视化大屏模板", detail: "3D地球、实时图表、地图联动、拖拽布局、主题切换", price: "¥129", tags: "React,ECharts,大屏", downloads: 1890, stars: 432 },
    { title: "AI 图像生成工具", desc: "基于 Stable Diffusion 的 WebUI 封装", detail: "文生图、图生图、ControlNet、LoRA、批量生成", price: "¥249", tags: "Python,AI,图像生成", downloads: 4560, stars: 1234 },
    { title: "全栈电商系统", desc: "B2C 电商平台前后端完整源码", detail: "商品、订单、支付、秒杀、优惠券、会员、分销", price: "¥499", tags: "Java,Vue3,电商", downloads: 3450, stars: 890 },
    { title: "低代码表单设计器", desc: "可视化表单设计器，拖拽生成表单", detail: "30+组件、规则引擎、联动逻辑、数据绑定、一键发布", price: "¥199", tags: "React,低代码,表单", downloads: 1230, stars: 345 },
    { title: "UniApp 跨端商城", desc: "一套代码同时跑在 H5、小程序、App", detail: "首页、分类、购物车、订单、支付、物流跟踪", price: "¥159", tags: "UniApp,Vue,商城", downloads: 2340, stars: 567 },
    { title: "区块链 NFT 交易平台", desc: "完整的 NFT 铸造和交易源码", detail: "钱包连接、铸造、市场、拍卖、版税、空投", price: "¥599", tags: "Web3,Solidity,NFT", downloads: 890, stars: 234 },
    { title: "DevOps 自动化部署平台", desc: "CI/CD + 容器编排一体化平台", detail: "流水线、多环境、回滚、审批、监控告警", price: "¥299", tags: "DevOps,Docker,K8s", downloads: 1560, stars: 456 },
    { title: "在线教育直播系统", desc: "支持万人并发的直播教学系统", detail: "白板、屏幕共享、连麦、弹幕、录播回放、考试", price: "¥399", tags: "Node.js,WebRTC,教育", downloads: 1230, stars: 345 },
  ];

  await db.insert(sources).values(
    sourceItems.map((s) => ({
      ...s,
      detail: s.detail + "\n技术栈详见README",
    }))
  );

  console.log("Mock data added successfully!");
}

addMockData().catch(console.error);
