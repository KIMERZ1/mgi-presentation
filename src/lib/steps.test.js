import { describe, expect, test } from 'vitest';
import { initialState, next, prev, openReel, showReel, toggleCaption, toggleFollow, goTo } from './steps.js';

// 따로 적지 않으면 발표 흐름상 이미 팔로우한 상태다.
const at = (screen, index = 0, captionOpen = false, following = true) => ({ screen, index, captionOpen, following });
const unfollowed = at('profile', 0, false, false);

describe('next: 버튼 하나로 발표를 진행', () => {
  test('시작은 팔로우하기 전의 프로필이다', () => {
    expect(initialState).toEqual(unfollowed);
  });

  test('첫 번째는 팔로우를 누르고 프로필에 머문다', () => {
    expect(next(initialState, 3)).toEqual(at('profile'));
  });

  test('팔로우한 프로필 → 탐색 → 첫 릴스', () => {
    expect(next(at('profile'), 3)).toEqual(at('explore'));
    expect(next(at('explore'), 3)).toEqual(at('reels', 0));
  });

  test('영상 다음에는 캡션을 열고, 그다음에 다음 영상으로 간다', () => {
    expect(next(at('reels', 0), 3)).toEqual(at('reels', 0, true));
    expect(next(at('reels', 0, true), 3)).toEqual(at('reels', 1));
  });

  test('마지막 캡션에서는 더 나아가지 않는다', () => {
    expect(next(at('reels', 2, true), 3)).toEqual(at('reels', 2, true));
  });

  test('릴스가 없으면 탐색에 머문다', () => {
    expect(next(at('explore'), 0)).toEqual(at('explore'));
  });
});

describe('prev: 지나온 순서를 거꾸로', () => {
  test('캡션 → 영상 → 이전 영상의 캡션', () => {
    expect(prev(at('reels', 1, true))).toEqual(at('reels', 1));
    expect(prev(at('reels', 1))).toEqual(at('reels', 0, true));
  });

  test('첫 영상 → 탐색 → 프로필 → 팔로우 전, 거기가 처음', () => {
    expect(prev(at('reels', 0))).toEqual(at('explore'));
    expect(prev(at('explore'))).toEqual(at('profile'));
    expect(prev(at('profile'))).toEqual(unfollowed);
    expect(prev(unfollowed)).toEqual(unfollowed);
  });

  test('next를 끝까지 간 뒤 prev로 돌아오면 같은 길을 지난다', () => {
    const forward = [initialState];
    for (let i = 0; i < 6; i += 1) forward.push(next(forward.at(-1), 2));
    let state = forward.at(-1);
    for (let i = forward.length - 2; i >= 0; i -= 1) {
      state = prev(state);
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
    expect(toggleCaption(at('reels', 0))).toEqual(at('reels', 0, true));
    expect(toggleCaption(at('reels', 0, true))).toEqual(at('reels', 0));
    expect(toggleCaption(at('explore'))).toEqual(at('explore'));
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
