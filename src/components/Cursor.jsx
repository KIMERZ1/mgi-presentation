import { motion } from 'motion/react';
import { settings } from '../data.js';
import { bigCursor, CURSOR_PATH, CURSOR_VIEWBOX } from '../lib/bigCursor.js';

export const CURSOR_TRAVEL = 0.6; // 초
const { width, height, tip } = bigCursor(settings.cursorSize);
const travel = { duration: CURSOR_TRAVEL, ease: [0.4, 0, 0.2, 1] };

export default function Cursor({ x, y, pressed }) {
  return (
    <motion.div className="cursor" aria-hidden="true" initial={false}
      animate={{ x: x - tip, y: y - tip, scale: pressed ? 0.8 : 1 }}
      transition={{ x: travel, y: travel, scale: { duration: 0.1 } }}
      style={{ transformOrigin: `${tip}px ${tip}px` }}>
      <svg width={width} height={height} viewBox={CURSOR_VIEWBOX}>
        <path d={CURSOR_PATH} fill="#000" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}
