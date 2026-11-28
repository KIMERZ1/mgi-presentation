import { describe, expect, test } from 'vitest';
import { bigCursor } from './bigCursor.js';

describe('bigCursor: 발표용 큰 커서', () => {
  test('높이에 비례해 폭과 화살표 끝 위치를 정한다', () => {
    const cursor = bigCursor(84);
    expect([cursor.width, cursor.height]).toEqual([60, 84]);
    expect(cursor.tip).toBe(3);
  });

  test('브라우저가 그릴 수 있는 128px을 넘지 않는다', () => {
    expect(bigCursor(500).height).toBe(128);
  });

  test('CSS cursor 값에 그림, 화살표 끝, 대체 커서를 담는다', () => {
    expect(bigCursor(84).css).toMatch(/^url\("data:image\/svg\+xml,[^"]+"\) 3 3, auto$/);
  });
});
