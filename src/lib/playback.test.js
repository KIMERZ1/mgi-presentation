import { describe, expect, test } from 'vitest';
import { idle, isPlaying, playback } from './playback.js';

const shown = { active: true, captionPause: false };
const ended = playback(idle, 'end');

describe('릴스는 한 번만 재생한다', () => {
  test('보이는 릴스는 재생한다', () => {
    expect(isPlaying(idle, shown)).toBe(true);
  });

  test('끝난 영상은 다시 재생하지 않는다', () => {
    expect(isPlaying(ended, shown)).toBe(false);
  });

  test('끝난 뒤 캡션을 열었다 닫아도 다시 재생하지 않는다', () => {
    expect(isPlaying(ended, { ...shown, captionPause: true })).toBe(false);
    expect(isPlaying(ended, shown)).toBe(false);
  });

  test('끝난 영상을 누르면 다시 재생한다', () => {
    expect(isPlaying(playback(ended, 'press'), shown)).toBe(true);
  });

  test('재생 중에 누르면 멈추고, 다시 누르면 이어진다', () => {
    const held = playback(idle, 'press');
    expect(isPlaying(held, shown)).toBe(false);
    expect(isPlaying(playback(held, 'press'), shown)).toBe(true);
  });

  test('다른 릴스로 갔다가 돌아오면 처음부터 한 번 재생한다', () => {
    expect(playback(ended, 'leave')).toEqual(idle);
  });

  test('보이지 않거나 캡션 때문에 멈춘 릴스는 재생하지 않는다', () => {
    expect(isPlaying(idle, { ...shown, active: false })).toBe(false);
    expect(isPlaying(idle, { ...shown, captionPause: true })).toBe(false);
  });
});
