import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import Highlight from './Highlight.jsx';

const render = (member) => renderToStaticMarkup(<Highlight member={member} />);

describe('Highlight: 팀원 하이라이트', () => {
  test('찬성은 파란 원에 "찬성"을 보여 주고 아래에 이름을 적는다', () => {
    const html = render({ name: '가', side: '찬성' });
    expect(html).toContain('highlight-side side-pro');
    expect(html).toContain('>찬성<');
    expect(html).toContain('>가<');
  });

  test('반대는 빨간 원에 "반대"를 보여 준다', () => {
    const html = render({ name: '나', side: '반대' });
    expect(html).toContain('highlight-side side-con');
    expect(html).toContain('>반대<');
  });

  test('side가 없으면 이름 첫 글자를 보여 준다', () => {
    const html = render({ name: '다람' });
    expect(html).toContain('avatar-initial');
    expect(html).not.toContain('highlight-side');
  });

  test('사진을 적으면 사진이 우선이다', () => {
    const html = render({ name: '라', side: '찬성', image: 'images/a.jpg' });
    expect(html).toContain('<img');
    expect(html).not.toContain('highlight-side');
  });
});
