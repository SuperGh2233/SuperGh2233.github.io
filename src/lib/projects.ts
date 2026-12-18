import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type ProjectVisual = NonNullable<Project['data']['visual']>;

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function projectHref(project: Project) {
  return `/projects/${project.id}/`;
}

/** 首页标签和结果面板用的短名，例如“投标材料检索”“文献入库”。 */
export function shortTitle(title: string) {
  return title.replace(/系统$/, '').replace(/智能检索与辅助生成/, '检索').replace(/企业文献智能/, '文献');
}

/** 把“83.6%”“减少约 51%”“≈ 10%”拆成 前缀 / 数字 / 后缀。 */
export function splitMetric(value: string) {
  const m = value.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/);
  return m ? { pre: m[1], num: m[2], post: m[3] } : { pre: value, num: '', post: '' };
}

export function hasProjectShowcase(project: Project) {
  return project.id !== 'enterprise-rag';
}

export function projectDetailLabel(project: Project) {
  if (project.data.spotlight || project.id === 'tax-agent-harness') return '工程复盘';
  return hasProjectShowcase(project) ? '项目介绍' : '查看案例';
}

/** Match each action to the kind of evidence visitors will see. */
export function projectDemo(project: Project) {
  const visual = project.data.visual;
  if (visual?.type === 'demo') return { label: '播放功能演示', href: visual.src };
  const labels: Record<string, string> = {
    'hao-cli': '测试回放',
    'enterprise-rag': '模拟检索',
    'paper-ingest': '模拟入库',
    offerpilot: '训练回放',
    'schedx-agent': '实验回放',
  };
  const label = labels[project.id];
  if (label) return { label, href: projectHref(project) + '#demo' };
}
