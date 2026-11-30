// data.js를 고친 뒤 `npm test`로 빠진 파일이나 오타를 찾는다.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { profile, members, reels, references } from './data.js';
import { isAd } from './lib/feed.js';

const inPublic = (path) => existsSync(join(import.meta.dirname, '..', 'public', path));

const videos = reels.filter((reel) => !isAd(reel));
const ads = reels.filter(isAd);

describe('data.js', () => {
  test('조 이름이 있다', () => {
    expect(profile.teamName.trim()).not.toBe('');
  });

  test('프로필 소개는 한 줄이다', () => {
    expect(profile.bio).not.toContain('\n');
  });

  test('팀원마다 이름이 있고, side를 적었다면 "찬성" 또는 "반대"다', () => {
    const broken = members.filter((member) => !member.name?.trim()
      || (member.side && !['찬성', '반대'].includes(member.side)));
    expect(broken).toEqual([]);
  });

  test('릴스 id가 겹치지 않는다', () => {
    const ids = reels.map((reel) => reel.id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  test('쟁점마다 찬성, 반대 순서의 캡션이 있다', () => {
    const issues = videos.filter((reel) => reel.id.startsWith('issue-'));
    expect(issues.map((reel) => reel.sides?.map((side) => side.side))).toEqual(
      issues.map(() => ['찬성', '반대']),
    );
  });

  test('캡션의 발표자는 같은 편의 팀원이고, 근거가 하나 이상 있다', () => {
    const broken = videos.flatMap((reel) => reel.sides ?? []).filter((side) => (
      !members.some((member) => member.name === side.speaker && member.side === side.side)
      || !side.points?.length || side.points.some((point) => !point.trim())
    ));
    expect(broken).toEqual([]);
  });

  test('릴스마다 제목이 있다', () => {
    const empty = videos.filter((reel) => !reel.title?.trim());
    expect(empty.map((reel) => reel.id)).toEqual([]);
  });

  test('광고마다 제목, 안내 문구, https 링크가 있다', () => {
    const broken = ads.filter((ad) => !ad.title?.trim() || !ad.message?.trim() || !ad.url?.startsWith('https://'));
    expect(broken.map((ad) => ad.id)).toEqual([]);
  });

  test('참고문헌마다 제목이 있고, 링크를 적었다면 http 주소다', () => {
    const broken = references.filter((item) => !item.title?.trim() || (item.url && !/^https?:\/\//.test(item.url)));
    expect(references.length).toBeGreaterThan(0);
    expect(broken).toEqual([]);
  });

  test('적어 둔 영상과 이미지 파일이 public/에 있다', () => {
    const files = [
      profile.image,
      ...members.map((member) => member.image),
      ...videos.flatMap((reel) => [reel.video, reel.poster]),
    ].filter(Boolean);
    expect(files.filter((file) => !inPublic(file))).toEqual([]);
  });
});
