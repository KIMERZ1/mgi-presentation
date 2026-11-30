// 키보드·리모컨으로 넘길 때, 마우스로 누른 것처럼 커서가 이동해 누르는 모습을 보여 준다.
import { useCallback, useEffect, useRef, useState } from 'react';
import { CURSOR_TRAVEL } from '../components/Cursor.jsx';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function useVirtualCursor() {
  const [cursor, setCursor] = useState(null);
  const [hover, setHover] = useState(null); // 가상 커서가 올라간 사이드바 항목
  const [pointed, setPointed] = useState(null); // 그 밖에 가상 커서가 올라간 버튼 { id, pressed }
  const run = useRef(0);
  const pending = useRef(null); // 커서가 도착하면 실행할 동작
  const last = useRef(null);

  // 커서를 치우고, 아직 누르지 않은 동작은 버린다.
  const cancel = useCallback(() => {
    run.current += 1;
    pending.current = null;
    last.current = null;
    setCursor(null);
    setHover(null);
    setPointed(null);
  }, []);

  // 커서를 치우되, 누르려던 동작은 바로 실행한다.
  const finish = useCallback(() => {
    const action = pending.current;
    cancel();
    action?.();
  }, [cancel]);

  // 실제 마우스를 움직이면 가상 커서는 물러난다. 넘기기는 잃지 않는다.
  useEffect(() => {
    window.addEventListener('pointermove', finish);
    return () => window.removeEventListener('pointermove', finish);
  }, [finish]);

  // target 요소로 가서 누른 뒤 action을 실행한다. 대상이 없으면 바로 실행한다.
  // aim은 대상 폭에서 누를 위치의 비율. 큰 커서가 글자를 가리지 않게 오른쪽을 누를 때 쓴다.
  const click = useCallback(async (target, action, { sidebar = false, leave = false, aim = 0.5 } = {}) => {
    // 이동 중에 한 번 더 누르면 기다리지 않고 넘어간다.
    if (pending.current) {
      finish();
      return;
    }
    const element = document.querySelector(`[data-target="${target}"]`);
    if (!element) {
      action();
      return;
    }
    pending.current = action;
    run.current += 1;
    const id = run.current;
    const alive = () => run.current === id;
    const box = element.getBoundingClientRect();
    const to = sidebar
      ? { x: box.left + 24, y: box.top + box.height / 2 }
      : { x: box.left + box.width * aim, y: box.top + box.height / 2 };
    if (!last.current) {
      setCursor({ x: window.innerWidth / 2, y: window.innerHeight * 0.7, pressed: false });
      await sleep(30);
      if (!alive()) return;
    }
    last.current = to;
    if (!sidebar) setHover(null);
    setPointed(null);
    setCursor({ ...to, pressed: false });
    await sleep(CURSOR_TRAVEL * 1000 * 0.9);
    if (!alive()) return;
    if (sidebar) setHover(target);
    else setPointed({ id: target, pressed: false });
    await sleep(450);
    if (!alive()) return;
    setCursor({ ...to, pressed: true });
    if (!sidebar) setPointed({ id: target, pressed: true });
    await sleep(120);
    if (!alive()) return;
    setCursor({ ...to, pressed: false });
    if (!sidebar) setPointed({ id: target, pressed: false });
    pending.current = null;
    action();
    if (leave) {
      last.current = null;
      setCursor(null);
      setHover(null);
      setPointed(null);
    }
  }, [finish]);

  return { cursor, hover, pointed, click, cancel };
}
