import { describe, expect, test } from 'vitest';
import { captionScale } from './captionScale.js';

// 영상(높이 = 화면 - 32, 비율 555:990) 왼쪽에 폭 344의 캡션이 17 떨어져 붙고, 펼치면 높이 507까지 커진다.
const room = (width, height) => (width - ((height - 32) * 555) / 990) / 2;

describe('captionScale', () => {
  test('1920×1080 발표 화면에서는 1.8배', () => {
    expect(captionScale(1920, 1080)).toBe(1.8);
  });

  test.each([[1920, 1080], [1440, 900], [1280, 720], [1280, 800]])('%i×%i: 펼쳐도 화면 안에 들어온다', (width, height) => {
    const scale = captionScale(width, height);
    expect(scale).toBeGreaterThan(1);
    expect(344 * scale + 17 * 1 + 16).toBeLessThanOrEqual(room(width, height) + 0.001);
    expect(507 * scale).toBeLessThanOrEqual(height - 32 + 0.001);
  });

  test('내용이 길면 펼친 높이가 화면에 들어오도록 줄인다', () => {
    const scale = captionScale(1920, 1080, { openHeight: 700 });
    expect(scale).toBeLessThan(1.8);
    expect(700 * scale).toBeCloseTo(1048);
  });

  test('캡션이 넓으면 영상 왼쪽의 빈 폭 안에 들어오도록 줄인다', () => {
    const scale = captionScale(1920, 1080, { width: 420 });
    expect(420 * scale + 17 + 16).toBeCloseTo(room(1920, 1080));
  });

  test('좁은 화면에서도 원래보다 작아지지는 않는다', () => {
    expect(captionScale(800, 600)).toBe(1);
  });
});
