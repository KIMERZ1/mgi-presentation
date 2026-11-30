import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { profile } from '../data.js';
import { captionScale } from '../lib/captionScale.js';
import { captionExpand, CAPTION_CLOSED_HEIGHT, CAPTION_OPEN_HEIGHT } from '../lib/igMotion.js';
import { useViewport } from '../lib/useViewport.js';
import Avatar from './Avatar.jsx';

export default function Caption({ reel, open, onToggle }) {
  const box = useRef(null);
  const scale = useViewport(captionScale);
  useEffect(() => {
    if (!open && box.current) box.current.scrollTop = 0;
  }, [open]);

  return (
    // 오른쪽 아래(영상 쪽)를 고정한 채 키운다.
    <motion.div ref={box} className={`caption${open ? ' is-open' : ''}`} initial={false}
      style={{ scale, originX: 1, originY: 1 }}
      animate={{ maxHeight: open ? CAPTION_OPEN_HEIGHT : CAPTION_CLOSED_HEIGHT }} transition={captionExpand}
      onClick={onToggle} role="button" aria-expanded={open}>
      <div className="caption-author">
        <Avatar name={profile.teamName} image={profile.image} size={32} />
        <b>{profile.username}</b>
        <span className="caption-follow">팔로잉</span>
      </div>
      <div className="caption-text">
        <p className="caption-title">
          {reel.side && (
            <span className={`side ${reel.side === '찬성' ? 'side-pro' : 'side-con'}`}>{reel.side}</span>
          )}
          {reel.title}
        </p>
        {reel.points?.length > 0 && (
          <ul>
            {reel.points.map((point, index) => <li key={index}>{point}</li>)}
          </ul>
        )}
        {reel.tags?.length > 0 && <p className="caption-tags">{reel.tags.map((tag) => `#${tag}`).join(' ')}</p>}
      </div>
      {!open && <span className="caption-more">… 더 보기</span>}
    </motion.div>
  );
}
