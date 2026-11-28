// 발표 진행 상태: { screen: 'profile' | 'explore' | 'reels', index, captionOpen, following }
// feed는 릴스 목록이다. 영상에는 캡션 단계가 있고 광고에는 없다.
import { isAd } from './feed.js';

export const initialState = { screen: 'profile', index: 0, captionOpen: false, following: false };

// 화면이 바뀌어도 팔로우 상태는 이어진다.
export const goTo = (state, screen) => ({ screen, index: 0, captionOpen: false, following: state.following });
const reel = (state, index, captionOpen = false) => ({ ...state, screen: 'reels', index, captionOpen });
const clamp = (index, count) => Math.min(Math.max(index, 0), count - 1);

export function toggleFollow(state) {
  return { ...state, following: !state.following };
}

export function next(state, feed) {
  if (state.screen === 'profile') return state.following ? goTo(state, 'explore') : toggleFollow(state);
  if (feed.length === 0) return state;
  if (state.screen === 'explore') return reel(state, 0);
  if (!state.captionOpen && !isAd(feed[state.index])) return reel(state, state.index, true);
  if (state.index >= feed.length - 1) return state;
  return reel(state, state.index + 1);
}

export function prev(state, feed) {
  if (state.screen === 'profile') return state.following ? toggleFollow(state) : state;
  if (state.screen === 'explore') return goTo(state, 'profile');
  if (state.captionOpen) return reel(state, state.index);
  if (state.index === 0) return goTo(state, 'explore');
  return reel(state, state.index - 1, !isAd(feed[state.index - 1]));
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
