import { Project, projectsData } from './projectsData';

export type { Project };

// hidden: true の作品は除く（一覧・作品ページ・Prev / Next のすべて）
const visible = projectsData.filter((p) => !p.hidden);

export function getProjects(): Project[] {
  return visible;
}
