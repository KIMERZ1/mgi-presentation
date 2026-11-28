import { describe, expect, test } from 'vitest';
import { profileScale } from './profileScale.js';

// 첫 화면: 프로필 머리말(폭 680)과 탭이 868×489 화면에 꼭 맞는 배치를 화면 크기에 비례해 키운다.
describe('profileScale', () => {
  test('1920×1080에서는 약 2.21배', () => {
    expect(profileScale(1920, 1080)).toBeCloseTo(2.21, 2);
  });

  test('화면이 낮으면 높이에 맞춰 탭까지 첫 화면에 들어온다', () => {
    expect(489 * profileScale(1920, 900)).toBeLessThanOrEqual(900);
  });

  test('화면이 좁으면 폭에 맞춘다', () => {
    expect(profileScale(868, 1000)).toBe(1);
  });
});
