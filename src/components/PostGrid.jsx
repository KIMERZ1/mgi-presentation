import { reels } from '../data.js';
import { asset } from '../lib/asset.js';
import { Badge } from './Icons.jsx';

export default function PostGrid({ onOpen }) {
  return (
    <div className="grid">
      {reels.map((reel, index) => (
        <button type="button" className="tile" key={reel.id} data-target={`tile-${index}`}
          onClick={() => onOpen(index)} aria-label={`${reel.side}: ${reel.title}`}>
          {reel.poster
            ? <img src={asset(reel.poster)} alt="" />
            : <video src={`${asset(reel.video)}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} />}
          <span className="tile-badge"><Badge /></span>
        </button>
      ))}
    </div>
  );
}
