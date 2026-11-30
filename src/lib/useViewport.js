import { useSyncExternalStore } from 'react';

const subscribe = (onChange) => {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
};

// 화면 크기로 계산한 값. 화면이 바뀌면 다시 계산한다. compute(폭, 높이)는 숫자를 돌려준다.
export const useViewport = (compute) =>
  useSyncExternalStore(subscribe, () => compute(window.innerWidth, window.innerHeight), () => 1);
