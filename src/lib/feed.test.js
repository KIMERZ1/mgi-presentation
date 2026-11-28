import { describe, expect, test } from 'vitest';
import { videoEntries } from './feed.js';

describe('videoEntries: 프로필과 탐색에 보이는 게시물', () => {
  test('광고는 빼고, 릴스에서의 원래 위치를 함께 알려 준다', () => {
    const first = { id: 'a' };
    const ad = { id: 'x', type: 'ad' };
    const second = { id: 'b' };
    expect(videoEntries([first, ad, second])).toEqual([
      { reel: first, index: 0 },
      { reel: second, index: 2 },
    ]);
  });
});
