// 首页三张数据图的原始数字。改数字前先核对来源，项目页和文章里写的是同一组。

/**
 * Hao CLI 第 05 题的五层策略组（trial 05-C），每个字符是一次模型请求。
 * visible：这次请求里看得到有问题的那行代码（requests.csv 的 line 列）。
 * reads：这次请求后读了目标文件（tools.csv 里 target 为 True 的读取和搜索）。
 * 来源：https://github.com/SuperGh2233/Haocli/tree/c8af03d83dc980a589708179ffce697c675046ed/docs/evals/results
 *   修复前 2026-12-20-formal，修复后 2026-12-21-rerun
 */
export const requestStrips = [
  { label: '修复前', visible: '.#..#.##..###.##.##.', reads: '#..####.###.########', edit: 0, note: '20 次请求用完，一次都没改' },
  { label: '修复后', visible: '.##########......', reads: '#.........####...', edit: 10, note: '第 10 次请求改了代码' },
];

/** 投标材料检索，312 条离线标注用例的 Recall@10，与案例页“检索评估与业务落地”一致。 */
export const recall = [
  { label: 'BM25', value: 68.4 },
  { label: '向量', value: 71.2 },
  { label: '混合', value: 83.6 },
];

/** 企业文献入库，5,000 篇人工核验论文，迭代后人工复核率约 10%。 */
export const review = { papers: 5000, perDot: 5, columns: 50, share: 0.1 };
