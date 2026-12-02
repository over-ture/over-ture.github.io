// @ts-check
import { defineConfig } from 'astro/config';

// 배포 주소. 저장소 이름이 over-ture.github.io 이면 base는 '/' 그대로 둔다.
// 다른 이름의 저장소(예: /portfolio)로 배포할 때만 BASE_PATH를 '/저장소이름'으로 준다.
const site = process.env.SITE_URL || 'https://over-ture.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
});
