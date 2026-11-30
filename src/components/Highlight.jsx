import Avatar from './Avatar.jsx';

// 팀원 하이라이트. 사진이 없고 side를 적었으면 원 안에 찬성(파랑)·반대(빨강)를 보여 준다.
export default function Highlight({ member }) {
  return (
    <li>
      <span className="highlight-ring">
        {!member.image && member.side ? (
          <span className={`highlight-side ${member.side === '찬성' ? 'side-pro' : 'side-con'}`}>{member.side}</span>
        ) : <Avatar name={member.name} image={member.image} size={77} />}
      </span>
      <span className="highlight-name">{member.name}</span>
    </li>
  );
}
