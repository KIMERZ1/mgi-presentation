import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import Caption from './Caption.jsx';

const render = (reel, props) => renderToStaticMarkup(<Caption reel={reel} open onToggle={() => {}} {...props} />);

const debate = {
  title: '쟁점',
  sides: [
    { side: '찬성', speaker: '가', points: ['찬성 근거'], tags: ['첫 태그', '둘째'] },
    { side: '반대', speaker: '나', points: ['반대 근거'] },
  ],
};

describe('Caption', () => {
  test('첫 쪽에는 찬성의 발표자, 근거, 태그만 보여 준다', () => {
    const html = render(debate);
    expect(html).toContain('side side-pro');
    expect(html).toContain('<b>가</b>');
    expect(html).toContain('<ol><li>찬성 근거</li></ol>');
    expect(html).toContain('#첫 태그');
    expect(html).toContain('#둘째');
    expect(html).not.toContain('반대 근거');
  });

  test('둘째 쪽에는 반대를 보여 주고, 태그가 없으면 비운다', () => {
    const html = render(debate, { page: 1 });
    expect(html).toContain('side side-con');
    expect(html).toContain('<b>나</b>');
    expect(html).toContain('<li>반대 근거</li>');
    expect(html).not.toContain('찬성 근거');
    expect(html).not.toContain('caption-tags');
  });

  test('접으면 어느 쪽이었든 첫 쪽으로 돌아간다', () => {
    expect(render(debate, { open: false, page: 1 })).toContain('찬성 근거');
  });

  test('body를 적으면 문단과 태그를 보여 준다', () => {
    const html = render({ title: '소개', body: ['첫 문단', '둘째 문단'], tags: ['태그'] });
    expect(html).toContain('<p>첫 문단</p><p>둘째 문단</p>');
    expect(html).toContain('#태그');
    expect(html).toContain('is-long');
  });

  test('sides와 body가 없으면 제목만 보여 준다', () => {
    const html = render({ title: '인트로' });
    expect(html).toContain('인트로');
    expect(html).not.toContain('class="side');
    expect(html).not.toContain('<ol');
    expect(html).not.toContain('is-long');
  });
});
