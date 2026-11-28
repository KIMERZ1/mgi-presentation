import qrcode from 'qrcode-generator';

// 글자를 QR 코드의 흑백 격자로 바꾼다. true가 검은 칸이다.
export function qrModules(text) {
  const code = qrcode(0, 'M'); // 0: 크기 자동, M: 15%까지 가려져도 읽힌다
  code.addData(text);
  code.make();
  const size = code.getModuleCount();
  return Array.from({ length: size }, (_, row) => Array.from({ length: size }, (_, col) => code.isDark(row, col)));
}
