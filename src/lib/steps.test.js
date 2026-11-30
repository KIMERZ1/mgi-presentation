import { describe, expect, test } from 'vitest';
import { initialState, next, prev, openReel, showReel, toggleCaption, toggleFollow, goTo } from './steps.js';

// 따로 적지 않으면 발표 흐름상 이미 팔로우한 상태다.
const at = (screen, index = 0, captionOpen = false, following = true, page = 0) => (
  { screen, index, captionOpen, page, following }
);
const unfollowed = at('profile', 0, false, false);
const video = { id: 'v' };
const ad = { id: 'a', type: 'ad' };
const videos = (count) => Array.from({ length: count }, () => video);
const withAds = [video, ad, video, ad]; // 첫 영상 뒤와 맨 끝에 광고
const debate = { id: 'd', sides: [{ side: '찬성' }, { side: '반대' }] }; // 캡션이 두 쪽
const debates = [debate, debate];
// 릴스의 캡션 page쪽이 열린 상태
const open = (index, page) => at('reels', index, true, true, page);

describe('next: 버튼 하나로 발표를 진행', () => {
  test('시작은 팔로우하기 전의 프로필이다', () => {
    expect(initialState).toEqual(unfollowed);
  });

  test('첫 번째는 팔로우를 누르고 프로필에 머문다', () => {
    expect(next(initialState, videos(3))).toEqual(at('profile'));
  });

  test('팔로우한 프로필 다음은 탐색을 거치지 않고 첫 릴스다', () => {
    expect(next(at('profile'), videos(3))).toEqual(at('reels', 0));
  });

  test('영상 다음에는 캡션을 열고, 그다음에 다음 영상으로 간다', () => {
    expect(next(at('reels', 0), videos(3))).toEqual(at('reels', 0, true));
    expect(next(at('reels', 0, true), videos(3))).toEqual(at('reels', 1));
  });

  test('마지막 캡션 다음에는 릴스를 닫고 탐색으로 간다', () => {
    expect(next(at('reels', 2, true), videos(3))).toEqual(at('explore'));
  });

  test('탐색 다음에는 검색창을 눌러 검색기록을 열고, 거기가 끝이다', () => {
    expect(next(at('explore'), videos(3))).toEqual(at('search'));
    expect(next(at('search'), videos(3))).toEqual(at('search'));
  });

  test('릴스가 없으면 프로필에서 바로 탐색으로 간다', () => {
    expect(next(at('profile'), videos(0))).toEqual(at('explore'));
    expect(prev(at('explore'), videos(0))).toEqual(at('profile'));
  });
});

describe('prev: 지나온 순서를 거꾸로', () => {
  test('검색기록 → 탐색 → 마지막 릴스의 캡션', () => {
    expect(prev(at('search'), videos(3))).toEqual(at('explore'));
    expect(prev(at('explore'), videos(3))).toEqual(at('reels', 2, true));
  });

  test('캡션 → 영상 → 이전 영상의 캡션', () => {
    expect(prev(at('reels', 1, true), videos(3))).toEqual(at('reels', 1));
    expect(prev(at('reels', 1), videos(3))).toEqual(at('reels', 0, true));
  });

  test('첫 영상 → 프로필 → 팔로우 전, 거기가 처음', () => {
    expect(prev(at('reels', 0), videos(3))).toEqual(at('profile'));
    expect(prev(at('profile'), videos(3))).toEqual(unfollowed);
    expect(prev(unfollowed, videos(3))).toEqual(unfollowed);
  });
});

// next로 끝까지 간 길을 돌려준다.
function walk(feed) {
  const path = [initialState];
  for (;;) {
    const state = next(path.at(-1), feed);
    if (JSON.stringify(state) === JSON.stringify(path.at(-1))) return path;
    path.push(state);
  }
}

describe('광고: 영상 사이에 끼운 QR 화면', () => {
  test('영상의 캡션 다음에 광고가 나오고, 광고는 캡션 없이 바로 넘어간다', () => {
    expect(next(at('reels', 0, true), withAds)).toEqual(at('reels', 1));
    expect(next(at('reels', 1), withAds)).toEqual(at('reels', 2));
  });

  test('마지막 광고 다음에는 탐색으로 간다', () => {
    expect(next(at('reels', 3), withAds)).toEqual(at('explore'));
    expect(prev(at('explore'), withAds)).toEqual(at('reels', 3));
  });

  test('뒤로 갈 때도 광고에는 캡션이 없다', () => {
    expect(prev(at('reels', 2), withAds)).toEqual(at('reels', 1));
    expect(prev(at('reels', 1), withAds)).toEqual(at('reels', 0, true));
  });

  test('광고에서는 캡션이 열리지 않는다', () => {
    const state = at('reels', 1);
    expect(toggleCaption(state, withAds)).toBe(state);
  });
});

describe('전체 발표 순서', () => {
  test('팔로우 → 릴스 → 탐색 → 검색기록', () => {
    expect(walk(withAds).map(({ screen, index, captionOpen }) => (
      screen === 'reels' ? `${index}${captionOpen ? ' 캡션' : ''}` : screen
    ))).toEqual(['profile', 'profile', '0', '0 캡션', '1', '2', '2 캡션', '3', 'explore', 'search']);
  });

  test.each([['영상만', videos(2)], ['광고 포함', withAds], ['찬반 캡션', [debate, ad, video, debate]]])('%s: prev는 next가 지나온 길을 거꾸로 간다', (_, feed) => {
    const path = walk(feed);
    let state = path.at(-1);
    for (let i = path.length - 2; i >= 0; i -= 1) {
      state = prev(state, feed);
      expect(state).toEqual(path[i]);
    }
  });
});

describe('찬반 캡션: 한 쪽씩 넘긴다', () => {
  test('영상 → 찬성 → 반대 → 다음 영상', () => {
    expect(next(at('reels', 0), debates)).toEqual(open(0, 0));
    expect(next(open(0, 0), debates)).toEqual(open(0, 1));
    expect(next(open(0, 1), debates)).toEqual(at('reels', 1));
  });

  test('뒤로 가면 반대 → 찬성 → 영상 → 이전 영상의 반대', () => {
    expect(prev(open(1, 1), debates)).toEqual(open(1, 0));
    expect(prev(open(1, 0), debates)).toEqual(at('reels', 1));
    expect(prev(at('reels', 1), debates)).toEqual(open(0, 1));
    expect(prev(at('explore'), debates)).toEqual(open(1, 1));
  });

  test('캡션을 누르거나 C를 누르면 찬성 → 반대 → 닫힘', () => {
    expect(toggleCaption(at('reels', 0), debates)).toEqual(open(0, 0));
    expect(toggleCaption(open(0, 0), debates)).toEqual(open(0, 1));
    expect(toggleCaption(open(0, 1), debates)).toEqual(at('reels', 0));
  });

  test('다른 릴스로 넘기면 첫 쪽부터 다시 시작한다', () => {
    expect(showReel(open(0, 1), 1, 2)).toEqual(at('reels', 1));
    expect(goTo(open(0, 1), 'explore')).toEqual(at('explore'));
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
    expect(toggleCaption(at('search'), videos(3))).toEqual(at('search'));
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
