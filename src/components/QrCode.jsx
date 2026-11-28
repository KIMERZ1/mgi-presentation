import { useMemo } from 'react';
import { qrModules } from '../lib/qr.js';

const MARGIN = 4; // 읽기에 필요한 흰 여백(칸)

export default function QrCode({ value, label, className }) {
  const { side, path } = useMemo(() => {
    const modules = qrModules(value);
    return {
      side: modules.length + MARGIN * 2,
      path: modules.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x + MARGIN} ${y + MARGIN}h1v1h-1z` : '')))
        .join(''),
    };
  }, [value]);

  return (
    <svg className={className} viewBox={`0 0 ${side} ${side}`} shapeRendering="crispEdges" role="img" aria-label={label}>
      <rect width={side} height={side} rx="1" fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
