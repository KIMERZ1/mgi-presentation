import { motion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile } from '../data.js';
import { captionScale } from '../lib/captionScale.js';
import { captionExpand, CAPTION_CLOSED_HEIGHT, CAPTION_OPEN_HEIGHT } from '../lib/igMotion.js';
import { useViewport } from '../lib/useViewport.js';
import Avatar from './Avatar.jsx';

const PADDING = 32; // .caption의 위아래 여백
const LONG_BOX_WIDTH = 376; // .caption.is-long의 폭 344 + 좌우 여백

export default function Caption({ reel, open, page = 0, onToggle }) {
  const box = useRef(null);
  const content = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);
  const side = reel.sides?.[open ? page : 0];
  const tags = side ? side.tags : reel.tags;
  const long = Boolean(reel.sides || reel.body);

  // 본문이나 찬반이 있는 캡션은 길어서, 펼친 내용의 높이를 재고 스크롤 없이 다 보이도록 맞춘다.
  useLayoutEffect(() => {
    if (open && long) setContentHeight(content.current.offsetHeight);
  }, [open, page, long, reel]);

  const openHeight = open && long ? Math.max(CAPTION_OPEN_HEIGHT, contentHeight) : CAPTION_OPEN_HEIGHT;
  const scale = useViewport((width, height) => captionScale(width, height, long
    ? { width: LONG_BOX_WIDTH, openHeight: openHeight + PADDING }
    : undefined));

  useEffect(() => {
    if (box.current) box.current.scrollTop = 0;
  }, [open, page]);

  return (
    // 오른쪽 아래(영상 쪽)를 고정한 채 키운다.
    <motion.div ref={box} className={`caption${open ? ' is-open' : ''}${long ? ' is-long' : ''}`}
      initial={false} style={{ originX: 1, originY: 1 }}
      animate={{ scale, maxHeight: open ? openHeight : CAPTION_CLOSED_HEIGHT }} transition={captionExpand}
      onClick={onToggle} role="button" aria-expanded={open}>
      <div ref={content} className="caption-content">
        <div className="caption-author">
          <Avatar name={profile.teamName} image={profile.image} size={32} />
          <b>{profile.username}</b>
          <span className="caption-follow">팔로잉</span>
        </div>
        <div className="caption-text">
          <p className="caption-title">{reel.title}</p>
          {reel.body && (
            <div className="caption-body">
              {reel.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          )}
          {side && (
            <>
              <p className="caption-side">
                <span className={`side ${side.side === '찬성' ? 'side-pro' : 'side-con'}`}>{side.side}</span>
                <b>{side.speaker}</b>
              </p>
              <ol>
                {side.points.map((point, index) => <li key={index}>{point}</li>)}
              </ol>
            </>
          )}
          {tags?.length > 0 && (
            <p className="caption-tags">{tags.map((tag) => <span key={tag}>#{tag}</span>)}</p>
          )}
        </div>
        {!open && <span className="caption-more">… 더 보기</span>}
      </div>
    </motion.div>
  );
}
