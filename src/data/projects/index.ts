import type { Project, ProjectSlug } from '../types';
import { onmaum } from './onmaum';
import { gordi } from './gordi';
import { devlink } from './devlink';
import { thread } from './thread';

/** order 값 순서로 화면에 나온다. 순서를 바꾸려면 각 파일의 order를 고친다 */
export const projects: Project[] = [onmaum, gordi, devlink, thread].sort(
  (a, b) => a.order - b.order,
);

export const featured = projects.filter((p) => p.featured);
export const others = projects.filter((p) => !p.featured);

const aiSlugs = new Set<string>(['onmaum', 'gordi', 'devlink']);
export const aiProjects = projects.filter(
  (p): p is Project & { slug: ProjectSlug } => aiSlugs.has(p.slug),
);
