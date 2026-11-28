interface ProjectSummary {
  title: string;
  description: string;
  status: string;
  tags: string[];
  href?: string;
  detailHref?: string;
  featured?: boolean;
  inProgress?: boolean;
}

export const haoCli: ProjectSummary = {
  title: 'Hao CLI',
  description: '用 Java 构建的终端编程助手和可嵌入 Agent Runtime，支持 ReAct、任务规划、MCP 与分层上下文压缩。',
  status: '持续开发中',
  tags: ['Java 17+', 'Agent Runtime', 'MCP', 'Terminal-Bench'],
  detailHref: '/projects/hao-cli/',
  href: 'https://github.com/SuperGh2233/AgentCli',
  inProgress: true,
};

export const projects: ProjectSummary[] = [
  haoCli,
  {
    title: '企业知识库 RAG',
    description: '为投标团队定位历史材料并复用方案，结合结构化文档解析、异步入库、混合检索和业务评估。',
    status: '企业工程实践',
    tags: ['Java 17', 'Kafka', 'Elasticsearch', 'RAG'],
    detailHref: '/projects/enterprise-rag/',
    featured: true,
  },
  {
    title: 'Tax Agent Harness',
    description: '让财税 Agent 在用户确认后执行受控写入，通过一次性授权、幂等台账和数据库回读核验结果。',
    status: '比赛演示项目',
    tags: ['Java 21', 'Spring Boot', 'React', 'SQLite'],
    detailHref: '/projects/tax-agent-harness/',
    href: 'https://github.com/SuperGh2233/tax-agent-harness',
    featured: true,
  },
  {
    title: 'RAGent · AI 科研助手',
    description: '将 ReAct 和 SSE 流式交互用于文献问答，以 Kafka 处理异步入库，以 BM25 和 KNN 联合召回。',
    status: '工程项目',
    tags: ['Java 17', 'Spring Boot', 'Vue 3', 'Elasticsearch'],
    detailHref: '/projects/ragent/',
    href: 'https://github.com/SuperGh2233/Article-Helper-xys',
    featured: true,
  },
  {
    title: 'SchedX-Agent',
    description: '面向 Linux 混合负载的资源管控 Agent，串联指标观测、策略提案、白名单执行、验证和回滚。',
    status: '系统工程项目',
    tags: ['Python', 'Linux', 'sched_ext', 'eBPF'],
    detailHref: '/projects/schedx-agent/',
    href: 'https://github.com/SuperGh2233/SchedX-Agent',
    featured: true,
  },
  {
    title: 'OfferPilot',
    description: '面向求职准备的个人训练系统，整合算法练习、Java 知识点、每日计划、间隔复习与模拟面试。',
    status: '个人产品',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'SQLite'],
    detailHref: '/projects/offerpilot/',
    href: 'https://github.com/SuperGh2233/OfferPilot',
  },
  {
    title: 'StudyBloom',
    description: '面向个人与学习搭子的计划日历，整合每日任务、专注计时、学习记录与目标统计。',
    status: '应用项目',
    tags: ['React 19', 'TypeScript', 'Supabase', 'PWA'],
    detailHref: '/projects/studybloom/',
    href: 'https://github.com/SuperGh2233/StudyBloom',
  },
  {
    title: 'SoilNet-Fusion',
    description: '面向多模态土壤有机碳预测的研究，关注气候主导的残差融合与多源特征对齐。',
    status: '学术研究',
    tags: ['Multimodal Learning', 'SOC Prediction', 'Remote Sensing'],
    href: 'https://github.com/SuperGh2233/soilnet-fusion',
  },
];
