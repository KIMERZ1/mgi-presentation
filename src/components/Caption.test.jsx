import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import Caption from './Caption.jsx';

const render = (reel) => renderToStaticMarkup(<Caption reel={reel} open onToggle={() => {}} />);

describe('Caption', () => {
  test('side와 근거를 적으면 보여 준다', () => {
    const html = render({ title: '제목', side: '반대', points: ['첫 근거'] });
    expect(html).toContain('side side-con');
    expect(html).toContain('<li>첫 근거</li>');
  });

  test('side와 근거가 없으면 제목만 보여 준다', () => {
    const html = render({ title: '인트로' });
    expect(html).toContain('인트로');
    expect(html).not.toContain('class="side');
    expect(html).not.toContain('<ul');
  });
});
