import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 프로젝트별 상세 기록.
 * 파일 위치가 곧 주소다: records/<프로젝트>/<문서>.md → /projects/<프로젝트>/<문서>/
 */
const records = defineCollection({
  loader: glob({ base: './src/content/records', pattern: '**/*.md' }),
  schema: z.object({
    /** 페이지 제목 */
    title: z.string(),
    /** 탭에 쓰는 짧은 이름 */
    label: z.string(),
    /** 탭 순서 */
    order: z.number(),
  }),
});

export const collections = { records };
