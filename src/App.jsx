import { useCallback, useEffect, useReducer, useState } from 'react';
import Cursor from './components/Cursor.jsx';
import Explore from './components/Explore.jsx';
import { Send } from './components/Icons.jsx';
import Profile from './components/Profile.jsx';
import ReelViewer from './components/ReelViewer.jsx';
import Sidebar from './components/Sidebar.jsx';
import { reels, settings } from './data.js';
import { bigCursor } from './lib/bigCursor.js';
import { goTo, initialState, next, openReel, prev, showReel, toggleCaption, toggleFollow } from './lib/steps.js';
import { useVirtualCursor } from './lib/useVirtualCursor.js';

const count = reels.length;
// 실제 마우스 커서도 발표에서 보이도록 키운다.
document.documentElement.style.setProperty('--big-cursor', bigCursor(settings.cursorSize).css);

function reducer(state, action) {
  switch (action.type) {
    case 'next': return next(state, reels);
    case 'prev': return prev(state, reels);
    case 'open': return openReel(state, action.index, count);
    case 'show': return showReel(state, action.index, count);
    case 'caption': return toggleCaption(state, reels);
    case 'follow': return toggleFollow(state);
    case 'go': return goTo(state, action.screen);
    case 'reset': return initialState;
    default: return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [muted, setMuted] = useState(settings.startMuted);
  const { cursor, hover, pointed, click, cancel } = useVirtualCursor();
  const { screen, index, captionOpen, page, following } = state;

  const go = useCallback((name) => dispatch({ type: 'go', screen: name }), []);
  const open = useCallback((i) => dispatch({ type: 'open', index: i }), []);
  const show = useCallback((i) => dispatch({ type: 'show', index: i }), []);

  const advance = useCallback(() => {
    const advanceState = () => dispatch({ type: 'next' });
    if (!settings.autoCursor) advanceState();
    else if (screen === 'profile' && !following) click('follow', advanceState, { aim: 0.66 });
    else if (screen === 'profile') click('reels', advanceState, { sidebar: true, leave: true });
    // 마지막 릴스 다음에는 닫기를 누르고, 탐색에서는 검색창을 눌러 검색기록을 연다.
    else if (screen === 'reels' && next(state, reels).screen === 'explore') click('viewer-close', advanceState);
    else if (screen === 'explore') click('search-bar', advanceState, { aim: 0.8, leave: true });
    else advanceState();
  }, [state, screen, following, click]);

  useEffect(() => {
    const keys = {
      ArrowRight: advance, PageDown: advance, Space: advance, Enter: advance,
      ArrowLeft: () => { cancel(); dispatch({ type: 'prev' }); },
      PageUp: () => { cancel(); dispatch({ type: 'prev' }); },
      ArrowDown: () => screen === 'reels' && show(index + 1),
      ArrowUp: () => screen === 'reels' && show(index - 1),
      Escape: () => (screen === 'reels' || screen === 'search') && go('explore'),
      Home: () => { cancel(); dispatch({ type: 'reset' }); },
      KeyC: () => dispatch({ type: 'caption' }),
      KeyM: () => setMuted((value) => !value),
      KeyF: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()),
    };
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const handler = keys[event.code];
      if (!handler) return;
      // 탐색·프로필에서는 위아래 키로 화면을 스크롤할 수 있게 둔다.
      if (screen !== 'reels' && (event.code === 'ArrowUp' || event.code === 'ArrowDown')) return;
      event.preventDefault();
      if (!event.repeat) handler();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [advance, cancel, go, show, screen, index]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  return (
    <>
      <Sidebar screen={screen} forced={hover} onHome={() => go('profile')} onExplore={() => go('explore')}
        onReels={() => open(0)} />
      {/* 릴스를 닫으면 탐색 화면이 그대로 남아 있도록 아래에 유지한다. */}
      {screen === 'profile'
        ? <Profile following={following} pointed={pointed} onFollow={() => dispatch({ type: 'follow' })} onOpen={open} />
        : <Explore searching={screen === 'search'} pointed={pointed} onOpen={open}
            onSearch={() => go(screen === 'search' ? 'explore' : 'search')} />}
      <div className="messages" aria-hidden="true"><Send /><span>메시지</span></div>
      {screen === 'reels' && (
        <ReelViewer index={index} captionOpen={captionOpen} captionPage={page} muted={muted} pointed={pointed}
          onMute={setMuted} onShow={show}
          onToggleCaption={() => dispatch({ type: 'caption' })} onClose={() => go('explore')} />
      )}
      {cursor && <Cursor {...cursor} />}
    </>
  );
}
