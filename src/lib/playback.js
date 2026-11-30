// 릴스 하나의 재생 상태. 영상은 한 번만 재생하고, 끝나면 마지막 장면에 멈춰 있는다.
export const idle = { held: false, done: false }; // held: 눌러서 멈춤, done: 끝까지 재생함

export function playback(state, action) {
  if (action === 'end') return { held: false, done: true };
  if (action === 'press') return state.done ? idle : { ...state, held: !state.held };
  if (action === 'leave') return idle; // 화면에서 벗어나면 다음에 처음부터
  return state;
}

export const isPlaying = (state, { active, captionPause }) =>
  active && !state.held && !state.done && !captionPause;
