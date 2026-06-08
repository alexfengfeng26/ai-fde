import { getDb } from "../api/queries/connection";
import {
  users, posts, topics, topicReplies, learningPaths,
  orders, sources, friendLinks, memberPlans,
} from "./schema";

async function seed() {
  const db = getDb();

  // ===== Seed Users (must be first to get IDs) =====
  await db.insert(users).values([
    { name: "FDE观察员", email: "observer@fde.dev", avatar: "F", role: "admin", isMember: "vip" },
    { name: "AI交付架构师", email: "ai-delivery@fde.dev", avatar: "A", isMember: "svip" },
    { name: "集群指挥官", email: "cluster@fde.dev", avatar: "K" },
    { name: "流水线工程师", email: "pipeline@fde.dev", avatar: "P", isMember: "vip" },
    { name: "观测台值班员", email: "observe@fde.dev", avatar: "O", isMember: "svip" },
    { name: "边缘部署员", email: "edge@fde.dev", avatar: "E" },
    { name: "安全发布官", email: "security@fde.dev", avatar: "S", isMember: "vip" },
    { name: "FinOps实践者", email: "finops@fde.dev", avatar: "C" },
    { name: "岗位研究员", email: "role@fde.dev", avatar: "R", isMember: "vip" },
    { name: "平台工程师", email: "platform@fde.dev", avatar: "T" },
    { name: "多云实践者", email: "multi-cloud@fde.dev", avatar: "M" },
    { name: "数据变更官", email: "db-change@fde.dev", avatar: "D" },
    { name: "AI上线工程师", email: "ai-launch@fde.dev", avatar: "L" },
    { name: "发布复盘员", email: "review@fde.dev", avatar: "V" },
    { name: "现场部署员", email: "field@fde.dev", avatar: "N" },
    { name: "交付文档控", email: "docs@fde.dev", avatar: "W" },
    { name: "私有化专家", email: "private@fde.dev", avatar: "J" },
    { name: "灾备演练官", email: "dr@fde.dev", avatar: "B" },
  ]);

  // ===== Seed Posts =====
  await db.insert(posts).values([
    { userId: 1, title: "前沿部署工程师FDE能力模型2026版", summary: "从AI应用上线到云原生交付，拆解FDE需要掌握的核心能力...", content: "FDE是前沿部署工程师，负责把AI、云原生、边缘计算等前沿技术稳定交付到真实业务环境。", author: "FDE观察员", authorAvatar: "F", tags: "FDE,能力模型", isHot: 1, views: 3420, likes: 256 },
    { userId: 2, title: "AI应用从Demo到生产：上线前必须补齐的七件事", summary: "模型网关、限流、日志、回滚、密钥管理和成本监控缺一不可...", content: "AI应用进入生产后，真正的挑战不再是Prompt，而是稳定性、延迟、成本和数据安全。", author: "AI交付架构师", authorAvatar: "A", tags: "AI部署,生产化", isHot: 1, views: 5180, likes: 423 },
    { userId: 3, title: "Kubernetes灰度发布实战：从镜像到流量切换", summary: "用Deployment、Ingress和指标看板搭建一套可回滚发布流程...", content: "稳定发布不是一次kubectl apply。本文演示镜像版本、探针、流量分配、指标观察和快速回滚。", author: "集群指挥官", authorAvatar: "K", tags: "K8s,灰度发布", views: 2890, likes: 198 },
    { userId: 4, title: "云原生交付基线：CI/CD流水线应该长什么样", summary: "从代码扫描、制品仓库、环境变量到自动验收，搭一条可靠流水线...", content: "一条合格的交付流水线要能回答谁构建、构建了什么、部署到哪里、如何验收、如何回滚。", author: "流水线工程师", authorAvatar: "P", tags: "CI/CD,云原生", isHot: 1, views: 4100, likes: 367 },
    { userId: 5, title: "可观测性入门：日志、指标、链路如何服务部署决策", summary: "把监控从事后告警变成上线前后的工程判断依据...", content: "FDE需要在部署前定义成功指标，在部署中观察异常信号，在部署后完成复盘。", author: "观测台值班员", authorAvatar: "O", tags: "可观测性,SRE", isHot: 1, views: 8930, likes: 756 },
    { userId: 6, title: "边缘节点部署指南：小团队也能管理多地服务", summary: "覆盖镜像分发、配置同步、离线容错和远程观测的基础方案...", content: "边缘部署面对网络不稳定、硬件差异和现场操作成本。本文整理轻量节点管理实践。", author: "边缘部署员", authorAvatar: "E", tags: "边缘部署,节点管理", views: 2150, likes: 134 },
    { userId: 7, title: "部署安全清单：密钥、镜像、权限和审计", summary: "FDE在交付前需要守住的四条安全底线...", content: "上线速度不能牺牲安全边界。本文整理部署安全检查点。", author: "安全发布官", authorAvatar: "S", tags: "安全合规,DevSecOps", views: 3670, likes: 289 },
    { userId: 8, title: "成本治理：让云账单成为部署架构的一部分", summary: "从资源规格、弹性伸缩到冷启动策略，控制生产环境成本...", content: "FDE不仅要让系统跑起来，也要让系统以合理成本跑下去。", author: "FinOps实践者", authorAvatar: "C", tags: "FinOps,云成本", views: 1980, likes: 156 },
    { userId: 9, title: "DevOps到FDE：部署岗位正在发生什么变化", summary: "AI应用、平台工程和边缘场景正在重塑交付工程师的职责边界...", content: "传统DevOps关注自动化和协作，FDE进一步强调前沿技术生产化和复杂环境交付。", author: "岗位研究员", authorAvatar: "R", tags: "职业趋势,平台工程", isHot: 1, views: 4520, likes: 378 },
    { userId: 10, title: "平台工程实践：给团队一套自助部署入口", summary: "用模板、权限、环境和审批流减少重复交付成本...", content: "当团队规模变大，部署不应该靠口口相传。", author: "平台工程师", authorAvatar: "T", tags: "平台工程,自助部署", views: 3210, likes: 245 },
    { userId: 11, title: "多云部署避坑：别让抽象层吞掉故障信号", summary: "多云不是简单复制环境，统一观测和配置边界更关键...", content: "多云架构能提升韧性，也会带来网络、身份、成本和观测复杂度。", author: "多云实践者", authorAvatar: "M", tags: "多云,架构", views: 2780, likes: 198 },
    { userId: 12, title: "数据库变更上线：迁移脚本也需要发布策略", summary: "结构变更、数据修复和回滚预案如何进入部署流程...", content: "数据库变更往往是发布中最难回滚的一环。", author: "数据变更官", authorAvatar: "D", tags: "数据库,变更管理", views: 1560, likes: 112 },
  ]);

  // ===== Seed Topics =====
  await db.insert(topics).values([
    { userId: 13, title: "AI应用上线前，你们会做哪些压测和限流？", content: "最近要把企业知识库应用推到生产，模型API成本和并发都不太稳定。", author: "AI上线工程师", tag: "部署讨论", replies: 56, views: 2340 },
    { userId: 14, title: "分享一次K8s灰度发布翻车复盘", content: "这次问题不是镜像本身，而是新版本探针过于宽松，流量切过去后错误率才暴露。", author: "发布复盘员", tag: "上线复盘", replies: 89, views: 4560 },
    { userId: 9, title: "FDE和传统DevOps最大的差别是什么？", content: "我理解FDE更强调前沿技术生产化，比如AI应用、边缘节点、多云和私有化交付。", author: "岗位研究员", tag: "行业观察", replies: 134, views: 8920 },
    { userId: 15, title: "求推荐轻量级边缘节点管理方案", content: "门店节点数量不多，但网络质量差，想找轻量方案做服务升级和状态上报。", author: "现场部署员", tag: "工具推荐", replies: 34, views: 1230 },
    { userId: 7, title: "生产环境密钥到底放哪里最稳妥？", content: "不同云厂商和私有化环境的密钥方案差异很大，想整理一套最低安全基线。", author: "安全发布官", tag: "安全合规", replies: 67, views: 3450 },
    { userId: 16, title: "私有化验收文档应该包含哪些内容？", content: "客户现场部署完成后，经常卡在验收口径不统一。", author: "交付文档控", tag: "经验分享", replies: 45, views: 2890 },
  ]);

  // ===== Seed Topic Replies =====
  await db.insert(topicReplies).values([
    { topicId: 1, userId: 2, author: "网关实践者", authorAvatar: "G", content: "建议先按用户、租户和模型三个维度限流，成本面板也要同步接上。" },
    { topicId: 1, userId: 5, author: "观测工程师", authorAvatar: "O", content: "压测时要记录Token消耗，不然只看QPS会低估真实风险。" },
    { topicId: 2, userId: 7, author: "SRE同学", authorAvatar: "S", content: "探针和业务指标最好分开看，灰度阶段要给错误率硬阈值。" },
    { topicId: 3, userId: 10, author: "平台负责人", authorAvatar: "P", content: "会的，尤其是AI服务上线后，稳定性和成本治理需要专门能力。" },
    { topicId: 3, userId: 17, author: "交付工程师", authorAvatar: "D", content: "私有化现场交付也很需要FDE，把研发和客户环境连接起来。" },
    { topicId: 4, userId: 6, author: "边缘架构师", authorAvatar: "E", content: "可以先用Ansible加本地Agent，复杂度比完整平台低很多。" },
  ]);

  // ===== Seed Learning Paths =====
  await db.insert(learningPaths).values([
    { title: "FDE基础能力路线", steps: 8, duration: "约6个月", learners: 3450, tags: "Linux,Docker,网络,部署", detail: "阶段1：Linux与Shell基础\n阶段2：网络与域名证书\n阶段3：Docker容器化\n阶段4：Nginx与反向代理\n阶段5：环境变量与密钥管理\n阶段6：日志与健康检查\n阶段7：发布与回滚\n阶段8：上线文档实战" },
    { title: "云原生部署路线", steps: 10, duration: "约8个月", learners: 2890, tags: "K8s,CI/CD,Helm,GitOps", detail: "阶段1：镜像构建规范\n阶段2：Kubernetes核心对象\n阶段3：Helm模板\n阶段4：CI/CD流水线\n阶段5：灰度与蓝绿发布\n阶段6：配置与密钥管理\n阶段7：弹性伸缩\n阶段8：GitOps实践\n阶段9：故障回滚\n阶段10：生产发布演练" },
    { title: "AI应用生产化路线", steps: 7, duration: "约5个月", learners: 4120, tags: "LLM,网关,向量库,观测", detail: "阶段1：模型API与调用链路\n阶段2：Prompt与配置版本\n阶段3：向量数据库部署\n阶段4：模型网关与限流\n阶段5：Token成本治理\n阶段6：安全与数据脱敏\n阶段7：AI应用上线实战" },
    { title: "边缘与私有化交付路线", steps: 6, duration: "约4个月", learners: 5670, tags: "边缘节点,离线安装,私有化,验收", detail: "阶段1：现场环境探测\n阶段2：离线依赖与安装包\n阶段3：边缘节点服务管理\n阶段4：配置同步与升级\n阶段5：验收与故障定位\n阶段6：私有化交付演练" },
  ]);

  // ===== Seed Orders =====
  await db.insert(orders).values([
    { userId: 1, title: "AI知识库应用生产部署", budget: "¥8,000 - ¥15,000", deadline: "30天", skills: "Docker,PostgreSQL,向量数据库", status: "招募中", detail: "将现有AI知识库Demo部署到生产环境，完成容器化、环境变量管理、向量数据库持久化、限流和基础监控。", requirements: "熟悉Docker Compose或K8s,了解LLM API调用链路,有生产环境部署经验", applications: 12, author: "企业AI团队" },
    { userId: 5, title: "Kubernetes灰度发布流水线", budget: "¥12,000 - ¥20,000", deadline: "45天", skills: "K8s,GitHub Actions,Ingress", status: "招募中", detail: "为核心服务搭建从镜像构建、自动部署、灰度切流到失败回滚的流水线。", requirements: "熟悉Kubernetes资源对象,有CI/CD落地经验,理解蓝绿或金丝雀发布", applications: 8, author: "SaaS平台团队" },
    { userId: 2, title: "模型网关可观测性接入", budget: "¥25,000 - ¥40,000", deadline: "60天", skills: "OpenTelemetry,Prometheus,Grafana", status: "紧急", detail: "为模型网关补齐请求日志、延迟指标、Token成本、错误率告警和链路追踪。", requirements: "熟悉可观测性三件套,理解LLM调用成本指标,能设计Grafana看板", applications: 5, author: "智能客服厂商" },
    { userId: 3, title: "边缘节点批量部署方案", budget: "¥20,000 - ¥35,000", deadline: "50天", skills: "Linux,Docker,Ansible", status: "招募中", detail: "为多地门店边缘节点设计批量安装、配置同步、离线启动和远程升级流程。", requirements: "熟悉Linux服务管理,有批量运维经验,了解弱网环境容错", applications: 15, author: "零售边缘计算团队" },
    { userId: 4, title: "生产环境监控告警治理", budget: "¥15,000 - ¥25,000", deadline: "30天", skills: "Prometheus,Alertmanager,SLO", status: "招募中", detail: "梳理现有告警噪音，建立服务SLO、关键告警分级、值班通知和上线观察窗口。", requirements: "理解SRE基础方法,熟悉PromQL,能设计告警分级", applications: 7, author: "金融科技公司" },
    { userId: 6, title: "私有化交付安装包整理", budget: "¥18,000 - ¥30,000", deadline: "45天", skills: "Shell,Docker Compose,Nginx", status: "招募中", detail: "把SaaS系统整理成客户现场可安装包，包含离线镜像、初始化脚本、配置检查和验收说明。", requirements: "熟悉私有化部署流程,能处理离线依赖,会写安装检查脚本", applications: 9, author: "企业软件服务商" },
    { userId: 7, title: "多云备份与灾备演练", budget: "¥30,000 - ¥50,000", deadline: "60天", skills: "S3,Terraform,灾备", status: "招募中", detail: "设计关键数据跨云备份策略，完成恢复演练、RTO/RPO记录和灾备操作手册。", requirements: "理解对象存储和备份策略,熟悉IaC工具,有灾备演练经验", applications: 4, author: "跨境电商平台" },
    { userId: 8, title: "部署安全基线加固", budget: "¥10,000 - ¥18,000", deadline: "35天", skills: "DevSecOps,镜像扫描,权限治理", status: "紧急", detail: "为部署链路加入镜像漏洞扫描、密钥检查、最小权限模板和上线审计记录。", requirements: "熟悉CI安全扫描,了解K8s RBAC,能处理密钥管理", applications: 20, author: "制造企业平台组" },
  ]);

  // ===== Seed Sources =====
  await db.insert(sources).values([
    { title: "FDE-Launch AI应用部署模板", desc: "适合AI知识库、智能客服、内部助手的生产部署模板", detail: "包含：Docker Compose编排、Nginx反向代理、环境变量模板、健康检查脚本、上线检查清单", price: "免费", tags: "AI部署,Docker,开源", downloads: 3280, stars: 892 },
    { title: "K8s Canary Release Kit", desc: "Kubernetes金丝雀发布模板，含部署、服务、Ingress和回滚脚本", detail: "包含：Deployment版本模板、Service和Ingress示例、流量切换说明、指标观察清单、快速回滚命令", price: "¥29", tags: "K8s,灰度发布,YAML", downloads: 1250, stars: 456 },
    { title: "LLM Gateway Observability Pack", desc: "模型网关观测模板，覆盖日志、指标、Trace和成本看板", detail: "核心内容：请求延迟指标、Token成本统计、错误率告警、Trace采样配置、Grafana看板JSON", price: "¥99", tags: "LLM,可观测性,Grafana", downloads: 5680, stars: 1234 },
    { title: "Edge Node Bootstrap", desc: "边缘节点初始化模板，支持离线安装、配置校验和远程升级", detail: "功能模块：系统环境探测、离线镜像加载、配置文件校验、服务自启动、远程升级脚本", price: "¥49", tags: "边缘部署,Linux,Shell", downloads: 2890, stars: 678 },
    { title: "Private Delivery Checklist", desc: "私有化交付清单，覆盖安装包、依赖、授权、验收和回滚", detail: "特性：环境确认表、离线依赖列表、安装验收步骤、常见故障定位、回滚与升级说明", price: "免费", tags: "私有化,交付文档,模板", downloads: 2150, stars: 567 },
    { title: "Terraform Multi-Cloud Starter", desc: "多云基础设施起步模板，统一网络、存储、密钥和标签规范", detail: "功能：VPC与安全组模板、对象存储配置、密钥引用规范、环境标签约定、成本标签策略", price: "¥69", tags: "Terraform,多云,IaC", downloads: 1890, stars: 445 },
  ]);

  // ===== Seed Friend Links =====
  await db.insert(friendLinks).values([
    { name: "GitHub", url: "https://github.com", desc: "全球最大的代码托管平台" },
    { name: "CNCF", url: "https://www.cncf.io", desc: "云原生技术生态与项目导航" },
    { name: "MDN Web Docs", url: "https://developer.mozilla.org", desc: "Web技术权威文档" },
    { name: "Kubernetes Docs", url: "https://kubernetes.io", desc: "Kubernetes官方文档" },
    { name: "OpenTelemetry", url: "https://opentelemetry.io", desc: "可观测性标准与工具生态" },
    { name: "InfoQ", url: "https://infoq.cn", desc: "企业级技术资讯" },
    { name: "DevOps Guide", url: "https://roadmap.sh/devops", desc: "DevOps与部署能力路线参考" },
    { name: "Grafana Labs", url: "https://grafana.com", desc: "监控看板与可观测性平台" },
  ]);

  // ===== Seed Member Plans =====
  await db.insert(memberPlans).values([
    { name: "FDE月度进阶", price: "¥29", period: "/月", desc: "适合短期补齐部署能力", features: "FDE进阶教程,专家答疑（5次/月）,部署模板免费下载,上线复盘回放" },
    { name: "FDE年度进阶", price: "¥199", period: "/年", desc: "系统成长的推荐选择", isPopular: 1, features: "FDE进阶教程,无限专家答疑,部署模板免费下载,实战直播+回放,任务优先参与权,专属身份标识" },
    { name: "FDE终身进阶", price: "¥499", period: "/永久", desc: "长期建设部署工程能力", features: "FDE进阶教程,无限专家答疑,部署模板免费下载,实战直播+回放,任务优先参与权,专属身份标识,案例共创权限,未来新模块" },
  ]);

  console.log("Seed completed successfully!");
}

seed().catch(console.error);
