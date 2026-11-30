// 발표 내용은 이 파일만 고치면 된다. 고친 뒤 `npm test`로 빠진 파일을 확인한다.
// 영상과 이미지 경로는 public/ 폴더 기준이다. (예: 'videos/a.mp4' → public/videos/a.mp4)

export const profile = {
  username: 'JONG_GANG_HA_GO_SIP_JO', // 프로필 맨 위의 계정 이름
  teamName: '문기인 1조',
  bio: '유전자 조작 치료는 인간의 고유성을 훼손하는가?', // 한 줄. 길면 끝이 …으로 잘린다
  image: 'images/profile.jpg', // 비우면 조 이름 첫 글자를 보여 준다
};

// 팀원은 프로필의 하이라이트 원으로 보인다. 인원은 자유롭게 늘리고 줄인다.
// side: '찬성' | '반대'를 적으면 원 안에 파랑·빨강으로 보여 준다. image(사진)를 적으면 사진이 우선이다.
export const members = [
  { name: '양한얼', side: '찬성' },
  { name: '차승효', side: '찬성' },
  { name: '현다연', side: '찬성' },
  { name: '김지우', side: '반대' },
  { name: '이규림', side: '반대' },
  { name: '조성권', side: '반대' },
];

// 릴스는 적은 순서대로 재생된다. 항목을 추가, 삭제, 이동하면 프로필·탐색·릴스에 모두 반영된다.
// 캡션에는 title과 points(주장·근거를 한 줄씩), tags가 보인다. side: '찬성' | '반대'를 적으면 제목 앞에 표시한다.
// poster(썸네일 이미지)는 선택이며, 없으면 영상의 첫 장면을 쓴다.
// type: 'ad'인 항목은 광고다. 그 순서에서 url의 QR 코드를 크게 보여 주며, 프로필과 탐색에는 보이지 않는다.
export const reels = [
  {
    id: 'intro',
    video: 'videos/1-intro.mp4',
    title: '유전자 조작 치료는 인간의 고유성을 훼손하는가?',
    points: [],
    tags: [],
  },
  {
    type: 'ad',
    id: 'ad-pre',
    title: '사전설문',
    message: '카메라로 QR 코드를 찍어 참여해 주세요',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdJUh9TVhRjqhLNIkgmMZ3WxUC5-Yp5kV01e3ozZtcTiwf7MA/viewform?usp=publish-editor',
  },
  {
    id: 'issue-1',
    video: 'videos/2-issue-1.mp4',
    title: '쟁점 1',
    points: [],
    tags: [],
  },
  {
    id: 'issue-2',
    video: 'videos/3-issue-2.mp4',
    title: '쟁점 2',
    points: [],
    tags: [],
  },
  {
    id: 'issue-3',
    video: 'videos/4-issue-3.mp4',
    title: '쟁점 3',
    points: [],
    tags: [],
  },
  {
    id: 'ending',
    video: 'videos/5-ending.mp4',
    title: '엔딩',
    points: [],
    tags: [],
  },
  {
    type: 'ad',
    id: 'ad-post',
    title: '사후설문',
    message: '카메라로 QR 코드를 찍어 참여해 주세요',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeNcTh03idX3ipDzG_IwrbASTsvidkSmzAdHaJxj4dOOwGxsQ/viewform?usp=publish-editor',
  },
];

// 참고문헌. 발표 마지막에 검색창을 누르면 "최근 검색 항목"처럼 보여 준다. 적은 순서대로 보인다.
// title: 자료 제목, source: 저자·발행처·연도, url: 선택(적으면 눌러서 새 창으로 연다)
export const references = [
  { title: '참고문헌 1의 제목', source: '저자 · 발행처 · 발행 연도', url: '' },
  { title: '참고문헌 2의 제목', source: '저자 · 발행처 · 발행 연도', url: '' },
  { title: '참고문헌 3의 제목', source: '저자 · 발행처 · 발행 연도', url: '' },
];

export const settings = {
  autoCursor: true, // 키보드·리모컨으로 화면을 넘길 때 가상 커서가 눌러 보이기
  pauseOnCaption: true, // 캡션을 열면 영상 일시정지
  startMuted: false, // true면 소리를 끈 채 시작
  cursorSize: 72, // 마우스 커서와 가상 커서의 높이(px). 최대 128
};
