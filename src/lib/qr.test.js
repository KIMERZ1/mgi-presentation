import jsQR from 'jsqr';
import { describe, expect, test } from 'vitest';
import { reels } from '../data.js';
import { isAd } from './feed.js';
import { qrModules } from './qr.js';

// 휴대폰처럼 읽어 보기: 흰 여백을 두른 그림으로 그린 뒤 해독기에 넣는다.
function scan(modules, cell = 6, margin = 4) {
  const side = (modules.length + margin * 2) * cell;
  const pixels = new Uint8ClampedArray(side * side * 4).fill(255);
  modules.forEach((row, y) => row.forEach((dark, x) => {
    if (!dark) return;
    for (let dy = 0; dy < cell; dy += 1) {
      for (let dx = 0; dx < cell; dx += 1) {
        const at = (((y + margin) * cell + dy) * side + (x + margin) * cell + dx) * 4;
        pixels.fill(0, at, at + 3);
      }
    }
  }));
  return jsQR(pixels, side, side)?.data;
}

describe('qrModules', () => {
  test('정사각형 격자를 만든다', () => {
    const modules = qrModules('https://example.com');
    expect(modules.every((row) => row.length === modules.length)).toBe(true);
  });

  test.each(reels.filter(isAd).map((ad) => [ad.id, ad.url]))('%s 광고의 QR을 읽으면 적어 둔 링크가 나온다', (id, url) => {
    expect(scan(qrModules(url))).toBe(url);
  });
});

describe('발표 구성', () => {
  test('영상은 인트로, 쟁점 1~3, 엔딩 순서다', () => {
    expect(reels.filter((reel) => !isAd(reel)).map((reel) => [reel.title, reel.video])).toEqual([
      ['인트로', 'videos/1-intro.mp4'],
      ['쟁점 1', 'videos/2-issue-1.mp4'],
      ['쟁점 2', 'videos/3-issue-2.mp4'],
      ['쟁점 3', 'videos/4-issue-3.mp4'],
      ['엔딩', 'videos/5-ending.mp4'],
    ]);
  });

  test('영상 5개, 첫 영상 뒤와 마지막 영상 뒤에 광고', () => {
    expect(reels.map((reel) => (isAd(reel) ? '광고' : '영상'))).toEqual(
      ['영상', '광고', '영상', '영상', '영상', '영상', '광고'],
    );
    expect(reels.filter(isAd).map((ad) => ad.url)).toEqual([
      'https://docs.google.com/forms/d/e/1FAIpQLSdJUh9TVhRjqhLNIkgmMZ3WxUC5-Yp5kV01e3ozZtcTiwf7MA/viewform?usp=publish-editor',
      'https://docs.google.com/forms/d/e/1FAIpQLSeNcTh03idX3ipDzG_IwrbASTsvidkSmzAdHaJxj4dOOwGxsQ/viewform?usp=publish-editor',
    ]);
  });
});
