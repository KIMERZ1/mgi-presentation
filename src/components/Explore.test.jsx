import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { references } from '../data.js';
import Explore from './Explore.jsx';
import SearchHistory from './SearchHistory.jsx';

const render = (searching) =>
  renderToStaticMarkup(<Explore searching={searching} onOpen={() => {}} onSearch={() => {}} />);

describe('탐색의 검색기록', () => {
  test('검색창을 누르기 전에는 보이지 않는다', () => {
    expect(render(false)).toContain('data-target="search-bar"');
    expect(render(false)).not.toContain('<b>참고문헌</b>');
  });

  test('검색창을 누르면 참고문헌이 적은 순서대로 보인다', () => {
    const html = render(true);
    expect(html).toContain('<b>참고문헌</b>');
    const places = references.map((item) => html.indexOf(item.title));
    expect(places.every((place) => place >= 0)).toBe(true);
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  test('링크를 적은 항목만 새 창으로 여는 링크가 된다', () => {
    const html = renderToStaticMarkup(<SearchHistory items={[
      { title: '링크 있음', source: '출처', url: 'https://example.com/a' },
      { title: '링크 없음', source: '출처', url: '' },
    ]} />);
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="https://example.com/a" target="_blank"');
  });
});
