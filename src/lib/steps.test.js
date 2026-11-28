import { describe, expect, test } from 'vitest';
import { initialState, next, prev, openReel, showReel, toggleCaption, toggleFollow, goTo } from './steps.js';

// 따로 적지 않으면 발표 흐름상 이미 팔로우한 상태다.
const at = (screen, index = 0, captionOpen = false, following = true) => ({ screen, index, captionOpen, following });
const unfollowed = at('profile', 0, false, false);
const video = { id: 'v' };
const ad = { id: 'a', type: 'ad' };
const videos = (count) => Array.from({ length: count }, () => video);
const withAds = [video, ad, video, ad]; // 첫 영상 뒤와 맨 끝에 광고

describe('next: 버튼 하나로 발표를 진행', () => {
  test('시작은 팔로우하기 전의 프로필이다', () => {
    expect(initialState).toEqual(unfollowed);
  });

  test('첫 번째는 팔로우를 누르고 프로필에 머문다', () => {
    expect(next(initialState, videos(3))).toEqual(at('profile'));
  });

  test('팔로우한 프로필 → 탐색 → 첫 릴스', () => {
    expect(next(at('profile'), videos(3))).toEqual(at('explore'));
    expect(next(at('explore'), videos(3))).toEqual(at('reels', 0));
  });

  test('영상 다음에는 캡션을 열고, 그다음에 다음 영상으로 간다', () => {
    expect(next(at('reels', 0), videos(3))).toEqual(at('reels', 0, true));
    expect(next(at('reels', 0, true), videos(3))).toEqual(at('reels', 1));
  });

  test('마지막 캡션에서는 더 나아가지 않는다', () => {
    expect(next(at('reels', 2, true), videos(3))).toEqual(at('reels', 2, true));
  });

  test('릴스가 없으면 탐색에 머문다', () => {
    expect(next(at('explore'), videos(0))).toEqual(at('explore'));
  });
});

describe('prev: 지나온 순서를 거꾸로', () => {
  test('캡션 → 영상 → 이전 영상의 캡션', () => {
    expect(prev(at('reels', 1, true), videos(3))).toEqual(at('reels', 1));
    expect(prev(at('reels', 1), videos(3))).toEqual(at('reels', 0, true));
  });

  test('첫 영상 → 탐색 → 프로필 → 팔로우 전, 거기가 처음', () => {
    expect(prev(at('reels', 0), videos(3))).toEqual(at('explore'));
    expect(prev(at('explore'), videos(3))).toEqual(at('profile'));
    expect(prev(at('profile'), videos(3))).toEqual(unfollowed);
    expect(prev(unfollowed, videos(3))).toEqual(unfollowed);
  });

  test('next를 끝까지 간 뒤 prev로 돌아오면 같은 길을 지난다', () => {
    const forward = [initialState];
    for (let i = 0; i < 6; i += 1) forward.push(next(forward.at(-1), videos(2)));
    let state = forward.at(-1);
    for (let i = forward.length - 2; i >= 0; i -= 1) {
      state = prev(state, videos(2));
      expect(state).toEqual(forward[i]);
    }
  });
});

describe('광고: 영상 사이에 끼운 QR 화면', () => {
  test('영상의 캡션 다음에 광고가 나오고, 광고는 캡션 없이 바로 넘어간다', () => {
    expect(next(at('reels', 0, true), withAds)).toEqual(at('reels', 1));
    expect(next(at('reels', 1), withAds)).toEqual(at('reels', 2));
  });

  test('마지막 광고에서 멈춘다', () => {
    expect(next(at('reels', 3), withAds)).toEqual(at('reels', 3));
  });

  test('뒤로 갈 때도 광고에는 캡션이 없다', () => {
    expect(prev(at('reels', 2), withAds)).toEqual(at('reels', 1));
    expect(prev(at('reels', 1), withAds)).toEqual(at('reels', 0, true));
  });

  test('광고에서는 캡션이 열리지 않는다', () => {
    const state = at('reels', 1);
    expect(toggleCaption(state, withAds)).toBe(state);
  });

  test('광고가 섞여도 prev는 next가 지나온 길을 거꾸로 간다', () => {
    const forward = [initialState];
    for (let i = 0; i < 12; i += 1) {
      const state = next(forward.at(-1), withAds);
      if (JSON.stringify(state) !== JSON.stringify(forward.at(-1))) forward.push(state);
    }
    let state = forward.at(-1);
    for (let i = forward.length - 2; i >= 0; i -= 1) {
      state = prev(state, withAds);
      expect(state).toEqual(forward[i]);
    }
  });
});

describe('마우스로 직접 이동', () => {
  test('썸네일을 누르면 그 릴스가 캡션이 닫힌 채 열린다', () => {
    expect(openReel(at('explore'), 2, 3)).toEqual(at('reels', 2));
  });

  test('범위를 벗어난 번호는 처음과 끝으로 맞춘다', () => {
    expect(openReel(at('explore'), 9, 3)).toEqual(at('reels', 2));
    expect(openReel(at('explore'), -1, 3)).toEqual(at('reels', 0));
  });

  test('다른 릴스로 넘기면 캡션이 닫힌다', () => {
    expect(showReel(at('reels', 0, true), 1, 3)).toEqual(at('reels', 1));
  });

  test('같은 릴스를 다시 가리키면 캡션 상태를 유지한다', () => {
    const state = at('reels', 1, true);
    expect(showReel(state, 1, 3)).toBe(state);
  });

  test('캡션은 릴스 화면에서만 여닫는다', () => {
    expect(toggleCaption(at('reels', 0), videos(3))).toEqual(at('reels', 0, true));
    expect(toggleCaption(at('reels', 0, true), videos(3))).toEqual(at('reels', 0));
    expect(toggleCaption(at('explore'), videos(3))).toEqual(at('explore'));
  });

  test('팔로우 버튼은 누를 때마다 상태를 바꾼다', () => {
    expect(toggleFollow(unfollowed)).toEqual(at('profile'));
    expect(toggleFollow(at('profile'))).toEqual(unfollowed);
  });

  test('메뉴로 화면을 옮기거나 릴스를 열어도 팔로우 상태는 그대로다', () => {
    expect(goTo(at('reels', 2, true), 'explore')).toEqual(at('explore'));
    expect(goTo(unfollowed, 'explore')).toEqual(at('explore', 0, false, false));
    expect(openReel(unfollowed, 1, 3)).toEqual(at('reels', 1, false, false));
  });
});
