import { reels } from '../data.js';
import { asset } from '../lib/asset.js';
import { videoEntries } from '../lib/feed.js';
import { Badge } from './Icons.jsx';

export default function PostGrid({ onOpen }) {
  return (
    <div className="grid">
      {videoEntries(reels).map(({ reel, index }, position) => (
        <button type="button" className="tile" key={reel.id} data-target={`tile-${position}`}
          onClick={() => onOpen(index)} aria-label={[reel.side, reel.title].filter(Boolean).join(': ')}>
          {reel.poster
            ? <img src={asset(reel.poster)} alt="" />
            : <video src={`${asset(reel.video)}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} />}
          <span className="tile-badge"><Badge /></span>
        </button>
      ))}
    </div>
  );
}
