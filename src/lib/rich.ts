const ESCAPE: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

/** 데이터 문자열의 `백틱` 구간만 <code>로 바꾼다. 나머지는 이스케이프한다. */
export function rich(text: string): string {
  const escaped = text.replace(/[&<>"]/g, (ch) => ESCAPE[ch]);
  return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}
