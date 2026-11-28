// 릴스 목록의 스크롤을 옮긴다. 한 번에 하나의 이동만 살아 있다.
import { reelScroll } from './igMotion.js';

export function createReelScroller(element, animate) {
  let controls = null;

  const stop = () => {
    controls?.stop();
    controls = null;
    element.style.scrollSnapType = '';
  };

  return {
    isMoving: () => controls !== null,
    stop,
    jump(index) {
      stop();
      element.scrollTop = index * element.clientHeight;
    },
    glide(index) {
      stop();
      const target = index * element.clientHeight;
      element.style.scrollSnapType = 'none'; // 켜 두면 중간 위치에서 스냅이 끼어든다
      controls = animate(element.scrollTop, target, {
        ...reelScroll,
        onUpdate: (value) => { element.scrollTop = value; },
        onComplete: () => {
          element.scrollTop = target;
          controls = null;
          element.style.scrollSnapType = '';
        },
      });
    },
  };
}
