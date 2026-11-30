// 릴스 목록(feed)에는 영상과 광고({ type: 'ad' })가 섞여 있다.
export const isAd = (item) => item.type === 'ad';

// 프로필과 탐색에는 영상만 보인다. index는 릴스에서 열 위치다.
export const videoEntries = (feed) =>
  feed.map((reel, index) => ({ reel, index })).filter(({ reel }) => !isAd(reel));

// 캡션의 쪽 수. 찬반(sides)은 한 쪽씩 넘긴다.
export const captionPages = (item) => item.sides?.length || 1;
