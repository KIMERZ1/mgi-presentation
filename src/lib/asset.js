// data.js의 public/ 기준 경로를 배포 주소에 맞게 바꾼다.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
