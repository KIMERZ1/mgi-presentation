import { useEffect, useState } from 'react';
import { FOLLOW_LOADING_MS } from '../lib/igMotion.js';
import { Chevron } from './Icons.jsx';
import Spinner from './Spinner.jsx';

// 인스타 순서: 누르는 동안 살짝 작아짐 → 파란 버튼에 로딩 표시 → 회색 "팔로잉"
export default function FollowButton({ following, hovered, pressed, onClick }) {
  const [settled, setSettled] = useState(following);

  useEffect(() => {
    if (!following) {
      setSettled(false);
      return undefined;
    }
    const timer = setTimeout(() => setSettled(true), FOLLOW_LOADING_MS);
    return () => clearTimeout(timer);
  }, [following]);

  const done = following && settled;
  const loading = following && !settled;
  const classes = ['button', 'follow', done && 'is-following', loading && 'is-loading',
    hovered && 'is-hovered', pressed && 'is-pressed'].filter(Boolean).join(' ');

  return (
    <button type="button" className={classes} data-target="follow" onClick={onClick} aria-busy={loading}>
      <span className="follow-label">{done ? <>팔로잉<Chevron /></> : '팔로우'}</span>
      {loading && <Spinner />}
    </button>
  );
}
