// 2026-11-27 인스타그램 PC 웹에서 측정한 값. (document.getAnimations()와 프레임별 scrollTop)
// 화면 전환(프로필 ↔ 탐색 ↔ 릴스 열기·닫기)에는 애니메이션이 없어 즉시 바뀐다.

export const sidebarBackground = { duration: 0.1, ease: [0.33, 0.33, 0.33, 1] };
export const navRowBackground = { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }; // CSS `ease`
export const navIconScale = { duration: 0.15, ease: [0.17, 0.17, 0, 1] };
export const NAV_ICON_HOVER_SCALE = 1.05;

// 릴스를 열면 배경의 은은한 빛만 서서히 켜진다.
export const glowFade = { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] };
export const GLOW_FROM = 0.1;
export const GLOW_TO = 0.3;

// 다음 릴스로 넘기는 스크롤. 측정한 프레임에 맞춘 곡선이다.
export const reelScroll = { duration: 0.24, ease: [0.3, 0.25, 0.35, 0.85] };

// 캡션 펼치기. 살짝 튀는 곡선이다.
export const captionExpand = { duration: 0.35, ease: [0.34, 1.56, 0.64, 1] };
export const CAPTION_CLOSED_HEIGHT = 110;
export const CAPTION_OPEN_HEIGHT = 475;

// 영상 가운데의 재생·일시정지 표시
export const playPulse = { duration: 0.6, ease: 'linear' };

// 팔로우 버튼(2026-11-28 측정): 누르는 동안 0.98배, 손을 떼면 로딩 표시가 돌고 약 660ms 뒤 "팔로잉".
export const FOLLOW_LOADING_MS = 660;
