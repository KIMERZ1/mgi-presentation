// 12개의 살이 한 칸씩 도는 로딩 표시
const spokes = Array.from({ length: 12 }, (_, index) => index);

export default function Spinner() {
  return (
    <svg className="spinner" viewBox="0 0 100 100" role="progressbar" aria-label="처리 중">
      {spokes.map((index) => (
        <rect key={index} x="47" y="4" width="6" height="24" rx="3" fill="currentColor"
          opacity={(index + 1) / 12} transform={`rotate(${index * 30} 50 50)`} />
      ))}
    </svg>
  );
}
