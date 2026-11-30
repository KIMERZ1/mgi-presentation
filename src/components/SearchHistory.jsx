import { Close, Search } from './Icons.jsx';

// 인스타의 "최근 검색 항목" 모양으로 보여 주는 참고문헌. 링크가 있는 항목은 누르면 새 창으로 연다.
export default function SearchHistory({ items }) {
  return (
    <div className="history">
      <div className="history-head">
        <b>최근 검색 항목</b>
        <span aria-hidden="true">모두 지우기</span>
      </div>
      <ul>
        {items.map((item, index) => {
          const Row = item.url ? 'a' : 'div';
          const link = item.url ? { href: item.url, target: '_blank', rel: 'noreferrer' } : {};
          return (
            <li key={index}>
              <Row className="history-row" {...link}>
                <span className="history-icon"><Search size={24} /></span>
                <span className="history-text">
                  <b>{item.title}</b>
                  {item.source && <span>{item.source}</span>}
                </span>
                <span className="history-remove" aria-hidden="true"><Close /></span>
              </Row>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
