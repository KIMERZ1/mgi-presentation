// 프로필 첫 화면의 확대 배율. 머리말(폭 680)과 탭이 이 크기의 화면에 꼭 맞는 배치다.
export const PROFILE_FRAME = { width: 868, height: 489 };
export const PROFILE_WIDTH = 680;

export const profileScale = (width, height) => Math.min(width / PROFILE_FRAME.width, height / PROFILE_FRAME.height);
