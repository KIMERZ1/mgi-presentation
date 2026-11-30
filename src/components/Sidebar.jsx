import { motion } from 'motion/react';
import { useState } from 'react';
import { profile } from '../data.js';
import { navIconScale, navRowBackground, sidebarBackground, NAV_ICON_HOVER_SCALE } from '../lib/igMotion.js';
import Avatar from './Avatar.jsx';
import { Apps, Heart, Home, Mark, Menu, Plus, Reels, Search, Send } from './Icons.jsx';

function Item({ id, label, icon, active, expanded, forced, onClick }) {
  const [over, setOver] = useState(false);
  const hovered = over || forced === id;
  return (
    <button type="button" className={`nav-item${active ? ' is-active' : ''}`} data-target={id} onClick={onClick}
      aria-label={label} onPointerEnter={() => setOver(true)} onPointerLeave={() => setOver(false)}>
      <motion.span className="nav-row" style={{ width: expanded ? 214 : 48 }} initial={false}
        animate={{ backgroundColor: hovered ? 'rgba(12, 16, 20, 0.05)' : 'rgba(12, 16, 20, 0)' }}
        transition={navRowBackground}>
        <motion.span className="nav-icon" initial={false}
          animate={{ scale: hovered ? NAV_ICON_HOVER_SCALE : 1 }} transition={navIconScale}>
          {icon}
        </motion.span>
        {expanded && <span className="nav-label">{label}</span>}
      </motion.span>
    </button>
  );
}

export default function Sidebar({ screen, forced, onHome, onExplore, onReels }) {
  const [over, setOver] = useState(false);
  const expanded = over || forced !== null;
  const shared = { expanded, forced };
  const searching = screen === 'explore' || screen === 'search';
  return (
    <motion.nav className="sidebar" style={{ width: expanded ? 238 : 72 }} initial={false}
      animate={{ backgroundColor: expanded ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)' }}
      transition={sidebarBackground}
      onPointerEnter={() => setOver(true)} onPointerLeave={() => setOver(false)}>
      <button type="button" className="nav-logo" onClick={onHome} aria-label="처음으로"><Mark /></button>
      <div className="nav-main">
        <Item {...shared} id="home" label="홈" icon={<Home />} onClick={onHome} />
        <Item {...shared} id="reels" label="릴스" icon={<Reels />} onClick={onReels} />
        <Item {...shared} id="messages" label="메시지" icon={<Send />} />
        <Item {...shared} id="search" label="검색" active={searching} icon={<Search active={searching} />}
          onClick={onExplore} />
        <Item {...shared} id="notifications" label="알림" icon={<Heart />} />
        <Item {...shared} id="create" label="만들기" icon={<Plus />} />
        <Item {...shared} id="profile" label="프로필" active={screen === 'profile'}
          icon={<Avatar name={profile.teamName} image={profile.image} size={24} />} onClick={onHome} />
      </div>
      <div className="nav-bottom">
        <Item {...shared} id="more" label="더 보기" icon={<Menu />} />
        <Item {...shared} id="apps" label="다른 앱" icon={<Apps />} />
      </div>
    </motion.nav>
  );
}
