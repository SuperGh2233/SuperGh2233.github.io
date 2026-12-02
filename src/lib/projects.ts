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

export function projectPresentationHref(project: Project) {
  return project.data.showcase ?? projectHref(project);
}

export function hasProjectShowcase(project: Project) {
  return project.id !== 'enterprise-rag';
}

export function projectDetailLabel(project: Project) {
  return hasProjectShowcase(project) ? '项目介绍' : '查看案例';
}
