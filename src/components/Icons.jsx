// 직접 그린 선 아이콘. 인스타그램의 로고나 원본 아이콘 파일은 쓰지 않는다.
const Svg = ({ children, size = 24, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Mark = () => <Svg><path d="M12 3l9 9-9 9-9-9z" /></Svg>;
export const Home = ({ active }) => (
  <Svg><path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z" fill={active ? 'currentColor' : 'none'} /></Svg>
);
export const Reels = () => <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M10 8.5l6 3.5-6 3.5z" /></Svg>;
export const Send = () => <Svg><path d="M3 4h18l-8 17-2.5-8z" /><path d="M10.5 13L21 4" /></Svg>;
export const Search = ({ active, size }) => (
  <Svg size={size}><g strokeWidth={active ? 3 : 2}><circle cx="10.5" cy="10.5" r="7.5" /><path d="M16 16l5 5" /></g></Svg>
);
export const Heart = () => <Svg><path d="M12 20.5C6 16 3 12.8 3 9a4.6 4.6 0 019-1.4A4.6 4.6 0 0121 9c0 3.800-3 7-9 11.500z" /></Svg>;
export const Plus = () => <Svg><path d="M12 4v16M4 12h16" /></Svg>;
export const Menu = () => <Svg><path d="M3 5h18M3 12h18M3 19h18" /></Svg>;
export const Apps = () => (
  <Svg><rect x="8.500" y="3" width="7" height="6" rx="1" /><rect x="3" y="15" width="7" height="6" rx="1" /><rect x="14" y="15" width="7" height="6" rx="1" /><path d="M12 9v3M6.500 15v-3h11v3" /></Svg>
);
export const Comment = () => <Svg><path d="M21 21l-1.500-5A9 9 0 1016 19.500z" /></Svg>;
export const Repost = () => <Svg><path d="M4 11V8a2 2 0 012-2h13l-3-3M20 13v3a2 2 0 01-2 2H5l3 3" /></Svg>;
export const Save = () => <Svg><path d="M5 3h14v18l-7-6-7 6z" /></Svg>;
export const More = () => <Svg><path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3" /></Svg>;
export const Close = () => <Svg><path d="M4 4l16 16M20 4L4 20" /></Svg>;
export const Up = () => <Svg><path d="M5 15l7-7 7 7" /></Svg>;
export const Down = () => <Svg><path d="M5 9l7 7 7-7" /></Svg>;
export const Muted = () => (
  <Svg size={14}><path d="M3 9v6h4l5 5V4L7 9z" fill="currentColor" /><path d="M16 9l6 6M22 9l-6 6" /></Svg>
);
export const Sound = () => (
  <Svg size={14}><path d="M3 9v6h4l5 5V4L7 9z" fill="currentColor" /><path d="M16 8.500a5 5 0 010 7M19 5.500a9 9 0 010 13" /></Svg>
);
export const Play = () => <Svg size={30} fill="currentColor"><path d="M7 4l13 8-13 8z" /></Svg>;
export const Pause = () => <Svg size={30} fill="currentColor"><path d="M7 4h3v16H7zM15 4h3v16h-3z" /></Svg>;
export const Grid = () => <Svg><path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" /></Svg>;
export const Tagged = () => <Svg><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M6.500 21a6 6 0 0111 0" /></Svg>;
export const Badge = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" fill="#fff" />
    <path d="M10 8l6 4-6 4z" fill="#262626" />
  </svg>
);
export const Chevron = () => <Svg size={12}><path d="M4 9l8 8 8-8" strokeWidth="3" /></Svg>;
