import catalog from './projects.json';

interface ProjectSummary {
  title: string;
  description: string;
  status: string;
  tags?: string[];
  href?: string;
  detailHref?: string;
  featured?: boolean;
  inProgress?: boolean;
  spotlight?: boolean;
  highlights?: string[];
}

export const { projects = [] }: { projects?: ProjectSummary[] } = catalog;
export const currentProject = projects.find((project) => project.spotlight);
export const haoCli = projects.find((project) => project.detailHref === '/projects/hao-cli/');
