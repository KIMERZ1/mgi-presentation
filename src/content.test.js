// data.js를 고친 뒤 `npm test`로 빠진 파일이나 오타를 찾는다.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { profile, members, reels } from './data.js';

const inPublic = (path) => existsSync(join(import.meta.dirname, '..', 'public', path));

describe('data.js', () => {
  test('조 이름이 있다', () => {
    expect(profile.teamName.trim()).not.toBe('');
  });

  test('릴스 id가 겹치지 않는다', () => {
    const ids = reels.map((reel) => reel.id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  test('릴스의 side는 "찬성" 또는 "반대"다', () => {
    const wrong = reels.filter((reel) => !['찬성', '반대'].includes(reel.side));
    expect(wrong.map((reel) => reel.id)).toEqual([]);
  });

  test('릴스마다 제목과 근거가 있다', () => {
    const empty = reels.filter((reel) => !reel.title?.trim() || !reel.points?.length);
    expect(empty.map((reel) => reel.id)).toEqual([]);
  });

  test('적어 둔 영상과 이미지 파일이 public/에 있다', () => {
    const files = [
      profile.image,
      ...members.map((member) => member.image),
      ...reels.flatMap((reel) => [reel.video, reel.poster]),
    ].filter(Boolean);
    expect(files.filter((file) => !inPublic(file))).toEqual([]);
  });
});
