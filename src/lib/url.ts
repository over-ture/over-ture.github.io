const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** base 경로를 붙인 내부 주소. 페이지 주소는 '/'로 끝낸다. */
export function url(path = '/'): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
