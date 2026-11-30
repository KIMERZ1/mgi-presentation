import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import Reel from './Reel.jsx';

const html = renderToStaticMarkup(
  <Reel reel={{ id: 'a', video: 'videos/a.mp4', title: '제목' }} active near captionOpen={false} muted={false}
    onMute={() => {}} onToggleCaption={() => {}} />,
);

describe('Reel', () => {
  test('영상에 반복 재생을 켜지 않는다', () => {
    expect(html).toContain('<video');
    expect(html).not.toContain('loop');
  });
});
