// 발표 진행 상태: { screen: 'profile' | 'reels' | 'explore' | 'search', index, captionOpen, page, following }
// page는 열린 캡션의 몇 번째 쪽인지(찬반 캡션은 두 쪽).
// 순서: 프로필(팔로우) → 릴스 → 탐색 → 검색기록(참고문헌)
// feed는 릴스 목록이다. 영상에는 캡션 단계가 있고 광고에는 없다.
import { captionPages, isAd } from './feed.js';

export const initialState = { screen: 'profile', index: 0, captionOpen: false, page: 0, following: false };

// 화면이 바뀌어도 팔로우 상태는 이어진다.
export const goTo = (state, screen) => ({ ...initialState, screen, following: state.following });
const reel = (state, index, captionOpen = false, page = 0) => ({ ...state, screen: 'reels', index, captionOpen, page });
const clamp = (index, count) => Math.min(Math.max(index, 0), count - 1);

// 뒤로 가서 도착하는 릴스의 마지막 단계. 영상은 캡션의 마지막 쪽이 열린 상태다.
const lastStepOf = (state, feed, index) => (isAd(feed[index])
  ? reel(state, index)
  : reel(state, index, true, captionPages(feed[index]) - 1));

// 열린 캡션에 다음 쪽이 있는지
const hasNextPage = (state, feed) => state.captionOpen && state.page < captionPages(feed[state.index]) - 1;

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
  if (hasNextPage(state, feed)) return reel(state, state.index, true, state.page + 1);
  if (state.index >= feed.length - 1) return goTo(state, 'explore');
  return reel(state, state.index + 1);
}

export function prev(state, feed) {
  if (state.screen === 'profile') return state.following ? toggleFollow(state) : state;
  if (state.screen === 'search') return goTo(state, 'explore');
  if (state.screen === 'explore') return feed.length ? lastStepOf(state, feed, feed.length - 1) : goTo(state, 'profile');
  if (state.captionOpen && state.page > 0) return reel(state, state.index, true, state.page - 1);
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
  if (hasNextPage(state, feed)) return reel(state, state.index, true, state.page + 1);
  return reel(state, state.index, !state.captionOpen);
}
