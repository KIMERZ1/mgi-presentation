import { animate } from 'motion';
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { reels } from '../data.js';
import { isAd } from '../lib/feed.js';
import { createReelScroller } from '../lib/reelScroller.js';
import AdReel from './AdReel.jsx';
import { Close, Down, Up } from './Icons.jsx';
import Reel from './Reel.jsx';

export default function ReelViewer({
  index, captionOpen, captionPage, muted, pointed, onMute, onShow, onToggleCaption, onClose,
}) {
  const list = useRef(null);
  const scroller = useRef(null);
  const shown = useRef(null); // 지금 스크롤 위치가 가리키는 릴스

  useLayoutEffect(() => {
    scroller.current = createReelScroller(list.current, animate);
    shown.current = null;
    return () => scroller.current.stop();
  }, []);

  useLayoutEffect(() => {
    if (shown.current === index) return; // 직접 스크롤해서 이미 도착했다
    const opening = shown.current === null;
    shown.current = index;
    // 열 때는 바로 그 위치에서 시작하고, 이후에는 인스타처럼 미끄러지듯 넘긴다.
    if (opening) scroller.current.jump(index);
    else scroller.current.glide(index);
  }, [index]);

  useEffect(() => {
    const onResize = () => scroller.current.jump(shown.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleScroll = useCallback(() => {
    if (scroller.current.isMoving()) return;
    const element = list.current;
    const current = Math.round(element.scrollTop / element.clientHeight);
    if (current === shown.current) return;
    shown.current = current;
    onShow(current);
  }, [onShow]);

  return (
    <div className="viewer">
      <div className="viewer-scroll" ref={list} onScroll={handleScroll}>
        {reels.map((reel, i) => (isAd(reel)
          ? <AdReel key={reel.id} ad={reel} />
          : (
            <Reel key={reel.id} reel={reel} active={i === index} near={Math.abs(i - index) <= 1}
              captionOpen={captionOpen} captionPage={captionPage} muted={muted} onMute={onMute}
              onToggleCaption={onToggleCaption} />
          )
        ))}
      </div>
      <button type="button" className={`viewer-close${pointed?.id === 'viewer-close' ? ' is-pointed' : ''}`}
        data-target="viewer-close" onClick={onClose} aria-label="닫기"><Close /></button>
      <div className="viewer-arrows">
        <button type="button" onClick={() => onShow(index - 1)} aria-label="이전 릴스"
          style={{ visibility: index === 0 ? 'hidden' : 'visible' }}><Up /></button>
        <button type="button" onClick={() => onShow(index + 1)} aria-label="다음 릴스"
          style={{ visibility: index === reels.length - 1 ? 'hidden' : 'visible' }}><Down /></button>
      </div>
    </div>
  );
}
