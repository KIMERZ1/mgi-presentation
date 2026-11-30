// 발표 진행 상태: { screen: 'profile' | 'reels' | 'explore' | 'search', index, captionOpen, following }
// 순서: 프로필(팔로우) → 릴스 → 탐색 → 검색기록(참고문헌)
// feed는 릴스 목록이다. 영상에는 캡션 단계가 있고 광고에는 없다.
import { isAd } from './feed.js';

export const initialState = { screen: 'profile', index: 0, captionOpen: false, following: false };

// 화면이 바뀌어도 팔로우 상태는 이어진다.
export const goTo = (state, screen) => ({ screen, index: 0, captionOpen: false, following: state.following });
const reel = (state, index, captionOpen = false) => ({ ...state, screen: 'reels', index, captionOpen });
const clamp = (index, count) => Math.min(Math.max(index, 0), count - 1);

// 뒤로 가서 도착하는 릴스의 마지막 단계. 영상은 캡션이 열린 상태다.
const lastStepOf = (state, feed, index) => reel(state, index, !isAd(feed[index]));

export function toggleFollow(state) {
  return { ...state, following: !state.following };
}

export function next(state, feed) {
  if (state.screen === 'profile') {
    if (!state.following) return toggleFollow(state);
    return feed.length ? reel(state, 0) : goTo(state, 'explore');
  }
  if (state.screen === 'explore') return goTo(state, 'search');
  if (state.screen === 'search') return state;
  if (!state.captionOpen && !isAd(feed[state.index])) return reel(state, state.index, true);
  if (state.index >= feed.length - 1) return goTo(state, 'explore');
  return reel(state, state.index + 1);
}

export function prev(state, feed) {
  if (state.screen === 'profile') return state.following ? toggleFollow(state) : state;
  if (state.screen === 'search') return goTo(state, 'explore');
  if (state.screen === 'explore') return feed.length ? lastStepOf(state, feed, feed.length - 1) : goTo(state, 'profile');
  if (state.captionOpen) return reel(state, state.index);
  if (state.index === 0) return goTo(state, 'profile');
  return lastStepOf(state, feed, state.index - 1);
}

export function openReel(state, index, count) {
  if (count === 0) return state;
  return reel(state, clamp(index, count));
}

export function showReel(state, index, count) {
  const target = clamp(index, count);
  if (state.screen === 'reels' && state.index === target) return state;
  return openReel(state, target, count);
}

export function toggleCaption(state, feed) {
  if (state.screen !== 'reels' || isAd(feed[state.index])) return state;
  return reel(state, state.index, !state.captionOpen);
}
