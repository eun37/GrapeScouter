import { useCallback, useEffect, useRef, useState } from 'react';

const DELAY = 325; // CSS transition(.325s)과 맞춤
const TICK = 25;

// 화면 전환을 URL(#hash)이 아니라 상태로만 관리한다.
// → history 항목이 쌓이지 않으므로 뒤로가기를 누르면 사이트를 벗어난다.
export default function useArticleNav() {
  const [shownId, setShownId] = useState(null); // 표시 중인 article
  const [active, setActive] = useState(false); // article 페이드인 여부
  const [dimmed, setDimmed] = useState(false); // 헤더/푸터 페이드아웃 + 배경 블러

  const dimmedRef = useRef(false);
  const lockedRef = useRef(false);
  const timers = useRef([]);

  const schedule = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = useCallback(
    (id) => {
      if (lockedRef.current || dimmedRef.current) return;
      lockedRef.current = true;
      dimmedRef.current = true;
      setDimmed(true);
      schedule(() => {
        setShownId(id);
        schedule(() => {
          setActive(true);
          schedule(() => {
            lockedRef.current = false;
          }, DELAY);
        }, TICK);
      }, DELAY);
    },
    [schedule],
  );

  const close = useCallback(() => {
    if (!dimmedRef.current) return;

    // 전환 중에 닫기를 누르면 애니메이션 없이 즉시 닫는다.
    if (lockedRef.current) {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      lockedRef.current = false;
      dimmedRef.current = false;
      setActive(false);
      setShownId(null);
      setDimmed(false);
      return;
    }

    lockedRef.current = true;
    setActive(false);
    schedule(() => {
      setShownId(null);
      schedule(() => {
        dimmedRef.current = false;
        setDimmed(false);
        schedule(() => {
          lockedRef.current = false;
        }, DELAY);
      }, TICK);
    }, DELAY);
  }, [schedule]);

  return { shownId, active, dimmed, open, close };
}
