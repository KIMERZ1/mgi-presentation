// 발표 내용은 이 파일만 고치면 된다. 고친 뒤 `npm test`로 빠진 파일을 확인한다.
// 영상과 이미지 경로는 public/ 폴더 기준이다. (예: 'videos/a.mp4' → public/videos/a.mp4)

export const profile = {
  username: 'team_name', // 프로필 맨 위의 계정 이름
  teamName: '조 이름',
  bio: '주제: 여기에 토론 주제를 적습니다\n찬성과 반대의 주장을 릴스로 살펴봅니다',
  image: '', // 비우면 조 이름 첫 글자를 보여 준다
};

// 팀원은 프로필의 하이라이트 원으로 보인다. 인원은 자유롭게 늘리고 줄인다.
export const members = [
  { name: '팀원 1', image: '' },
  { name: '팀원 2', image: '' },
];

// 릴스는 적은 순서대로 재생된다. 항목을 추가, 삭제, 이동하면 프로필·탐색·릴스에 모두 반영된다.
// poster(썸네일 이미지)는 선택이며, 없으면 영상의 첫 장면을 쓴다.
// type: 'ad'인 항목은 광고다. 그 순서에서 url의 QR 코드를 크게 보여 주며, 프로필과 탐색에는 보이지 않는다.
export const reels = [
  {
    id: 'pro-1',
    side: '찬성',
    video: 'videos/sample-1.mp4',
    title: '찬성 주장 1의 제목',
    points: ['근거를 한 줄씩 적습니다', '근거는 몇 개든 추가할 수 있습니다'],
    tags: ['찬성', '근거'],
  },
  {
    type: 'ad',
    id: 'ad-pre',
    title: '사전설문',
    message: '카메라로 QR 코드를 찍어 참여해 주세요',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdJUh9TVhRjqhLNIkgmMZ3WxUC5-Yp5kV01e3ozZtcTiwf7MA/viewform?usp=publish-editor',
  },
  {
    id: 'con-1',
    side: '반대',
    video: 'videos/sample-2.mp4',
    title: '반대 주장 1의 제목',
    points: ['근거를 한 줄씩 적습니다', '긴 설명은 캡션 안에서 스크롤됩니다'],
    tags: ['반대'],
  },
  {
    id: 'pro-2',
    side: '찬성',
    video: 'videos/sample-3.mp4',
    title: '찬성 주장 2의 제목',
    points: ['근거를 한 줄씩 적습니다'],
    tags: [],
  },
  {
    id: 'con-2',
    side: '반대',
    video: 'videos/sample-4.mp4',
    title: '반대 주장 2의 제목',
    points: ['근거를 한 줄씩 적습니다'],
    tags: [],
  },
  {
    id: 'pro-3',
    side: '찬성',
    video: 'videos/sample-5.mp4',
    title: '찬성 주장 3의 제목',
    points: ['근거를 한 줄씩 적습니다'],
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

export const settings = {
  autoCursor: true, // 키보드·리모컨으로 화면을 넘길 때 가상 커서가 눌러 보이기
  pauseOnCaption: true, // 캡션을 열면 영상 일시정지
  startMuted: false, // true면 소리를 끈 채 시작
  cursorSize: 72, // 마우스 커서와 가상 커서의 높이(px). 최대 128
};
