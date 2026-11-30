import { motion } from 'motion/react';
import { useEffect, useReducer, useRef, useState } from 'react';
import { profile, settings } from '../data.js';
import { asset } from '../lib/asset.js';
import { glowFade, playPulse, GLOW_FROM, GLOW_TO } from '../lib/igMotion.js';
import { idle, isPlaying, playback } from '../lib/playback.js';
import Avatar from './Avatar.jsx';
import Caption from './Caption.jsx';
import { Comment, Heart, More, Muted, Pause, Play, Repost, Save, Send, Sound } from './Icons.jsx';

export default function Reel({ reel, active, near, captionOpen, captionPage, muted, onMute, onToggleCaption }) {
  const video = useRef(null);
  const glow = useRef(null);
  const [play, dispatch] = useReducer(playback, idle);
  const [pulse, setPulse] = useState(0);
  const [missing, setMissing] = useState(false);
  const playing = isPlaying(play, { active, captionPause: captionOpen && settings.pauseOnCaption });

  useEffect(() => {
    if (active) return;
    dispatch('leave');
    setPulse(0);
    if (video.current) video.current.currentTime = 0;
  }, [active]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = muted;
    if (!playing) {
      element.pause();
      return;
    }
    element.play().catch((error) => {
      // 소리가 있는 자동 재생을 브라우저가 막으면 음소거로 다시 시도한다.
      if (error.name === 'NotAllowedError' && !element.muted) onMute(true);
    });
  }, [playing, muted, onMute]);

  // 첫 장면을 작게 그려 흐리게 깔아 둔다.
  const paintGlow = () => {
    const context = glow.current?.getContext('2d');
    if (context) context.drawImage(video.current, 0, 0, glow.current.width, glow.current.height);
  };

  return (
    <section className="reel">
      <div className="reel-frame">
        {active && (
          <motion.div className="reel-glow-wrap" initial={{ opacity: GLOW_FROM }} animate={{ opacity: GLOW_TO }}
            transition={glowFade} />
        )}
        <canvas ref={glow} className="reel-glow" width="18" height="32" style={{ opacity: active ? GLOW_TO : 0 }} />
        <div className="reel-video" onClick={() => { dispatch('press'); setPulse((value) => value + 1); }}>
          <video ref={video} src={asset(reel.video)} poster={reel.poster ? asset(reel.poster) : undefined}
            preload={near ? 'auto' : 'metadata'} playsInline muted={muted}
            onEnded={() => { dispatch('end'); setPulse(0); }}
            onLoadedData={paintGlow} onError={() => setMissing(true)} />
          {missing && <p className="reel-missing">영상 파일을 열 수 없습니다<br />public/{reel.video}</p>}
          {pulse > 0 && (
            <motion.span key={pulse} className="reel-pulse" initial={{ opacity: 0 }}
              animate={{ scale: [1, 1.05, 1, 1], opacity: [1, 1, 1, play.held ? 1 : 0] }} transition={playPulse}>
              {play.held ? <Play /> : <Pause />}
            </motion.span>
          )}
          <button type="button" className="reel-mute" aria-label={muted ? '소리 켜기' : '소리 끄기'}
            onClick={(event) => { event.stopPropagation(); onMute(!muted); }}>
            {muted ? <Muted /> : <Sound />}
          </button>
        </div>
        <Caption reel={reel} open={active && captionOpen} page={captionPage} onToggle={onToggleCaption} />
        <div className="rail" aria-hidden="true">
          <Heart /><Comment /><Repost /><Send /><Save /><More />
          <span className="rail-audio"><Avatar name={profile.teamName} image={profile.image} size={24} /></span>
        </div>
      </div>
    </section>
  );
}
