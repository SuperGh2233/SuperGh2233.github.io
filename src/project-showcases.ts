export type ProjectVisual =
  | {
      type: 'image';
      src: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
      fit?: 'contain';
    }
  | {
      type: 'demo';
      src: string;
      previewSrc: string;
      title: string;
      caption: string;
    }
  | {
      type: 'flow';
      tone: 'slate' | 'teal' | 'violet';
      label: string;
      steps: { title: string; detail: string }[];
    };

export interface ProjectShowcase {
  visual: ProjectVisual;
  proof: string;
  takeaways: { title: string; detail: string }[];
  links?: { label: string; href: string }[];
}

const showcases: Record<string, ProjectShowcase> = {
  '/projects/hao-cli/': {
    visual: {
      type: 'image',
      src: '/project-media/haocli-terminal.jpg',
      width: 1028,
      height: 832,
      alt: 'Hao CLI v16.1.0 终端启动界面和 /context 命令输出，显示系统提示、工具定义和会话的 Token 用量',
      caption: 'Hao CLI v16.1.0 的真实终端输出，展示启动界面与 /context 用量明细。',
    },
    proof: '交互式 CLI、Plan 任务和 SDK 复用同一执行内核。',
    takeaways: [
      { title: '个人贡献', detail: '独立开发并维护 Java 运行时，将规划、上下文扩展和终端交互拆出内核。' },
      { title: '怎么验证', detail: 'SDK 示例用假模型完成多步工具调用，并检查预算、事件和取消。Terminal-Bench 正式成绩仍在验证。' },
    ],
    links: [
      { label: '查看 SDK 测试示例', href: 'https://github.com/SuperGh2233/AgentCli/blob/main/src/test/java/com/haocli/sdk/example/HaoRuntimeExampleTest.java' },
      { label: '查看评测台账', href: 'https://github.com/SuperGh2233/AgentCli/blob/main/docs/evals/terminal-bench-ledger.md' },
    ],
  },
  '/projects/enterprise-rag/': {
    visual: {
      type: 'flow',
      tone: 'teal',
      label: '从问题定位投标材料',
      steps: [
        { title: '并行召回', detail: 'BM25 与 KNN 各取 Top 30' },
        { title: 'RRF 融合', detail: '对两路候选合并排序' },
        { title: 'Rerank', detail: '重排并过滤低相关候选' },
        { title: '定位来源', detail: '从命中片段回到原文件' },
      ],
    },
    proof: '内部评估覆盖 20 个投标项目、50 个业务问题。',
    takeaways: [
      { title: '个人贡献', detail: '负责需求调研、技术方案与核心开发，覆盖分片上传、异步入库、文件级索引和混合检索。' },
      { title: '怎么验证', detail: '与业务同事核对相关文件，用同一批问题比较单路召回、融合和不同重排阈值。' },
    ],
    links: [{ label: '查看评估口径', href: '#retrieval-evaluation' }],
  },
  '/projects/paper-ingest/': {
    visual: {
      type: 'image',
      src: '/project-media/paper-ingest-workbench.jpg',
      width: 1280,
      height: 880,
      alt: '论文入库工作台，左侧可选择 PDF、论文网页链接与解析方式，右侧显示处理日志',
      caption: '项目原版工作台的本地截图，已裁去内部页眉。画面是提交前的状态。',
      fit: 'contain',
    },
    proof: '按 DOI 判断新增或更新，证据不足的字段留给人工复核。',
    takeaways: [
      { title: '输入与输出', detail: '接收 PDF 或论文网页，提取元数据和原文证据，生成可复核的论文记录。' },
      { title: '工程重点', detail: '处理模型结构化输出异常，并在重复入库时保护已有的可信字段。' },
    ],
  },
  '/projects/tax-agent-harness/': {
    visual: {
      type: 'demo',
      src: '/project-media/tax-agent-feature-demo.html?chapter=8',
      previewSrc: '/project-media/tax-agent-feature-demo.html?preview=review&v=2',
      title: '财税 Agent Harness 功能演示中的审核与回读画面',
      caption: '新版功能演示的回读画面。合成发票 F002 的用途修改已通过数据库回读核验。',
    },
    proof: '审核确认后写入，实际保存值经过数据库回读核验。',
    takeaways: [
      { title: '个人贡献', detail: '主要负责核心功能开发，包括 Agent 工具调用、任务上下文管理和发票受控写入。' },
      { title: '搭档分工', detail: '主要负责功能测试和参赛作品的演示录制。' },
    ],
    links: [
      { label: '查看写入过程', href: '#verified-write' },
      { label: '本地复现指南', href: 'https://github.com/SuperGh2233/tax-agent-harness/blob/main/REPRODUCE.md' },
    ],
  },
  '/projects/ragent/': {
    visual: {
      type: 'image',
      src: '/project-media/ragent-chat.jpg',
      width: 1280,
      height: 720,
      alt: 'RAGent 智能对话工作台，左侧为文献上传、知识库和历史记录，输入框中填入了一条文献检索问题',
      caption: 'RAGent 本地演示截图，展示智能对话工作台和发送前的文献检索问题。',
      fit: 'contain',
    },
    proof: 'SSE 把工具调用和检索结果实时送到科研问答界面。',
    takeaways: [
      { title: '工程重点', detail: '把交互式 ReAct 循环与异步文献入库分开，查询侧复用 Elasticsearch 混合检索工具。' },
      { title: '怎么复现', detail: '仓库提供 Docker Compose 和索引初始化说明，可以检查从文献入库到流式问答的链路。' },
    ],
    links: [{ label: '查看启动说明', href: 'https://github.com/SuperGh2233/Article-Helper-xys#readme' }],
  },
  '/projects/schedx-agent/': {
    visual: {
      type: 'image',
      src: '/project-media/schedx-cover.jpg?v=3',
      width: 1320,
      height: 660,
      alt: 'openEuler 单轮 nginx Canary：成功请求速率提升 93.05%，P99 延迟降低 81.74%，后台运行量保留 38.12%，10/10 个进程恢复核对通过',
      caption: '最终演示中的一轮 nginx Canary。成功请求速率按验证器口径计算，演示结束后主动恢复配置。',
    },
    proof: '在 openEuler 演示真实资源调整、Canary 校验与回滚。',
    takeaways: [
      { title: '工程重点', detail: 'Agent 负责观测与提案，执行层把策略限制在允许范围，内核负责实际调度。' },
      { title: '怎么复现', detail: '演示脚本生成环境快照、策略提案、Canary 判定、回滚摘要和清理证据。' },
    ],
    links: [{ label: '查看决赛演示入口', href: 'https://github.com/SuperGh2233/SchedX-Agent/tree/main/demo' }],
  },
  '/projects/offerpilot/': {
    visual: {
      type: 'image',
      src: '/project-media/offerpilot-live-login.jpg',
      width: 720,
      height: 480,
      alt: 'OfferPilot 线上训练系统登录页，展示邮箱登录和注册入口',
      caption: 'OfferPilot 线上登录页实拍，2026-11-28。',
      fit: 'contain',
    },
    proof: '每日计划、主动回忆和间隔复习构成一个训练循环。',
    takeaways: [
      { title: '产品重点', detail: '在一个队列中协调新学、历史欠账和到期复习，完成一题可以直接进入下一题。' },
      { title: '怎么体验', detail: '线上站点提供登录和注册入口，源码提供独立 SQLite Demo 和本地回归入口。' },
    ],
    links: [{ label: '查看本地演示说明', href: 'https://github.com/SuperGh2233/OfferPilot#readme' }],
  },
  '/projects/studybloom/': {
    visual: {
      type: 'image',
      src: '/project-media/studybloom-live-login.jpg',
      width: 1280,
      height: 720,
      alt: 'StudyBloom 线上登录页，展示学习计划日历的品牌介绍和登录表单',
      caption: 'StudyBloom 线上登录页实拍，2026-11-28。',
      fit: 'contain',
    },
    proof: '任务、专注记录与好友授权在一个日历应用中联动。',
    takeaways: [
      { title: '产品重点', detail: '从今日任务直接开始专注，刷新后可恢复进行中的会话，完成后记录有效学习时长。' },
      { title: '工程重点', detail: '通过数据库 RPC 记录专注片段，以明确的授权范围控制好友可见的日历和概要。' },
    ],
    links: [{ label: '查看测试与验收清单', href: 'https://github.com/SuperGh2233/StudyBloom/blob/main/TESTING.md' }],
  },
};

export function getProjectShowcase(detailHref?: string): ProjectShowcase | undefined {
  return detailHref ? showcases[detailHref] : undefined;
}
