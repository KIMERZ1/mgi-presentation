// 발표용 큰 커서. 실제 마우스와 가상 커서가 같은 그림을 쓴다.
export const CURSOR_PATH = 'M1 1v22l5.500-5 4 9 4-1.800-4-8.800h7.500z';
export const CURSOR_VIEWBOX = '0 0 20 28';
const MAX_HEIGHT = 128; // 이보다 큰 CSS 커서는 브라우저가 그리지 않는다

export function bigCursor(requested) {
  const height = Math.min(requested, MAX_HEIGHT);
  const width = Math.round((height * 20) / 28);
  const tip = Math.round(height / 28); // 화살표 끝(1, 1)이 놓이는 위치
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='${CURSOR_VIEWBOX}'>`
    + `<path d='${CURSOR_PATH}' fill='black' stroke='white' stroke-width='1.8' stroke-linejoin='round'/></svg>`;
  return { width, height, tip, css: `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${tip} ${tip}, auto` };
}
