// 발표에서 읽히도록 캡션을 키우는 배율. 영상 왼쪽의 빈 폭과 화면 높이를 넘지 않는다.
export const CAPTION_MAX_SCALE = 1.8;

const FRAME_MARGIN = 32; // 영상 높이 = 화면 높이 - 32
const VIDEO_RATIO = 555 / 990;
const WIDTH = 344; // 배율 1일 때의 캡션 폭
const OPEN_HEIGHT = 507; // 배율 1일 때 펼친 높이(475 + 위아래 여백)
const SIDE_SPACE = 17 + 16; // 영상과의 간격 + 화면 왼쪽 여백

// 내용이 긴 캡션은 폭(width)과 펼친 높이(openHeight)를 넘겨, 잘리지 않는 배율을 받는다.
export function captionScale(width, height, { width: boxWidth = WIDTH, openHeight = OPEN_HEIGHT } = {}) {
  const videoHeight = height - FRAME_MARGIN;
  const room = (width - videoHeight * VIDEO_RATIO) / 2 - SIDE_SPACE;
  const fits = Math.min(room / boxWidth, videoHeight / openHeight);
  return Math.max(1, Math.min(CAPTION_MAX_SCALE, fits));
}
