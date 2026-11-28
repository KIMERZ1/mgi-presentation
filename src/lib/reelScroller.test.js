import { describe, expect, test } from 'vitest';
import { createReelScroller } from './reelScroller.js';

// 시간을 직접 움직일 수 있는 animate. 멈춘 애니메이션은 더 이상 화면을 바꾸지 않는다.
function manualAnimate() {
  const runs = [];
  const animate = (from, to, options) => {
    const run = {
      stopped: false,
      finish() {
        if (this.stopped) return;
        options.onUpdate(to);
        options.onComplete();
      },
    };
    runs.push(run);
    return { stop: () => { run.stopped = true; } };
  };
  return { animate, runs };
}

const element = () => ({ scrollTop: 0, clientHeight: 1000, style: { scrollSnapType: '' } });

describe('createReelScroller', () => {
  test('넘기는 동안에는 스냅을 끄고, 도착하면 되살린다', () => {
    const box = element();
    const { animate, runs } = manualAnimate();
    const scroller = createReelScroller(box, animate);

    scroller.glide(1);
    expect(box.style.scrollSnapType).toBe('none');
    expect(scroller.isMoving()).toBe(true);

    runs[0].finish();
    expect(box.scrollTop).toBe(1000);
    expect(box.style.scrollSnapType).toBe('');
    expect(scroller.isMoving()).toBe(false);
  });

  test('이동 중에 다시 넘기면 앞선 이동은 멈추고 마지막 목표만 따른다', () => {
    const box = element();
    const { animate, runs } = manualAnimate();
    const scroller = createReelScroller(box, animate);

    scroller.glide(1);
    scroller.glide(2);
    runs[0].finish();

    expect(runs[0].stopped).toBe(true);
    expect(box.style.scrollSnapType).toBe('none');

    runs[1].finish();
    expect(box.scrollTop).toBe(2000);
  });

  test('jump는 애니메이션 없이 옮기고 진행 중인 이동을 끝낸다', () => {
    const box = element();
    const { animate, runs } = manualAnimate();
    const scroller = createReelScroller(box, animate);

    scroller.glide(1);
    scroller.jump(3);

    expect(runs[0].stopped).toBe(true);
    expect(box.scrollTop).toBe(3000);
    expect(box.style.scrollSnapType).toBe('');
    expect(scroller.isMoving()).toBe(false);
  });
});
