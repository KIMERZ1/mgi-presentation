import { profile } from '../data.js';
import Avatar from './Avatar.jsx';
import QrCode from './QrCode.jsx';

// 릴스 사이에 끼우는 광고. 청중이 휴대폰으로 찍는 QR 코드를 크게 보여 준다.
export default function AdReel({ ad }) {
  return (
    <section className="reel">
      <div className="ad-card">
        <div className="ad-author">
          <Avatar name={profile.teamName} image={profile.image} size={40} />
          <div><b>{profile.username}</b><span className="ad-label">광고</span></div>
        </div>
        <h2>{ad.title}</h2>
        <QrCode className="ad-qr" value={ad.url} label={`${ad.title} QR 코드`} />
        <p>{ad.message}</p>
      </div>
    </section>
  );
}
