import { asset } from '../lib/asset.js';

export default function Avatar({ name, image, size }) {
  const style = { width: size, height: size, fontSize: size * 0.4 };
  if (image) return <img className="avatar" style={style} src={asset(image)} alt={name} />;
  return <span className="avatar avatar-initial" style={style} aria-label={name}>{[...name.trim()][0]}</span>;
}
