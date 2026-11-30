import { members, profile, reels } from '../data.js';
import { videoEntries } from '../lib/feed.js';
import { profileScale, PROFILE_WIDTH } from '../lib/profileScale.js';
import { useViewport } from '../lib/useViewport.js';
import Avatar from './Avatar.jsx';
import FollowButton from './FollowButton.jsx';
import Highlight from './Highlight.jsx';
import { Grid, Plus, Reels, Repost, Tagged } from './Icons.jsx';
import PostGrid from './PostGrid.jsx';

export default function Profile({ following, pointed, onFollow, onOpen }) {
  const scale = useViewport(profileScale);

  return (
    <main className="profile">
      {/* 첫 화면은 머리말을 가운데, 탭을 맨 아래에 둔다. 게시물은 스크롤하면 나온다. */}
      <div className="profile-first">
        <div className="profile-center">
          <div className="profile-hero" style={{ width: PROFILE_WIDTH, zoom: scale }}>
            <header className="profile-header">
              <div className="profile-top">
                <div className="profile-photo"><Avatar name={profile.teamName} image={profile.image} size={150} /></div>
                <div className="profile-info">
                  <h1>{profile.username}</h1>
                  <p className="profile-name">{profile.teamName}</p>
                  <p className="profile-stats">
                    <span>게시물 <b>{videoEntries(reels).length}</b></span>
                    <span>팀원 <b>{members.length}</b></span>
                  </p>
                  <p className="profile-bio">{profile.bio}</p>
                </div>
              </div>
              <div className="profile-actions">
                <FollowButton following={following} hovered={pointed?.id === 'follow'}
                  pressed={pointed?.id === 'follow' && pointed.pressed} onClick={onFollow} />
                <span className="button">메시지 보내기</span>
                <span className="button button-icon"><Plus /></span>
              </div>
              <ul className="highlights">
                {members.map((member, index) => <Highlight key={`${member.name}-${index}`} member={member} />)}
              </ul>
            </header>
          </div>
        </div>
        <div className="profile-tabs" style={{ width: PROFILE_WIDTH, zoom: scale }} aria-hidden="true">
          <span className="is-active"><Grid /></span>
          <span><Reels /></span>
          <span><Repost /></span>
          <span><Tagged /></span>
        </div>
      </div>
      <div className="profile-grid" style={{ width: PROFILE_WIDTH * scale }}>
        <PostGrid onOpen={onOpen} />
      </div>
    </main>
  );
}
