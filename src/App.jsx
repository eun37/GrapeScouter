import { useEffect, useState } from 'react';
import Article from './components/Article';
import Converter from './components/Converter';
import Footer from './components/Footer';
import Header from './components/Header';
import PatchNotes from './components/PatchNotes';
import useArticleNav from './hooks/useArticleNav';
import { formatKorean, getReferencePowers } from './api';

const PAGES = [
  { id: 'intro', title: '업데이트 로그', content: <PatchNotes /> },
  {
    id: 'podo',
    title: '포도 환산기',
    ref: '1포도',
    refKey: 'podo',
    content: <Converter id="podo" unit="포도" referenceKey="podo" aliases={{ 황금맛포도: '똥포도' }} />,
  },
  {
    id: 'bean',
    title: '콩 환산기',
    ref: '1콩',
    refKey: 'bean',
    content: <Converter id="bean" unit="콩" referenceKey="bean" />,
  },
];

export default function App() {
  const { shownId, active, dimmed, open, close } = useArticleNav();
  const [preload, setPreload] = useState(true);
  const [reference, setReference] = useState({ podo: '', bean: '' });

  // 첫 로드 인트로 애니메이션
  useEffect(() => {
    let timer;
    const start = () => {
      timer = setTimeout(() => setPreload(false), 100);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, []);

  // 1포도 / 1콩 기준 전투력 (DB에 저장된 값)
  useEffect(() => {
    getReferencePowers()
      .then(({ podo, bean }) => setReference({ podo: formatKorean(podo), bean: formatKorean(bean) }))
      .catch(() => {});
  }, []);

  // ESC로 닫기
  useEffect(() => {
    const onKeyUp = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keyup', onKeyUp);
    return () => window.removeEventListener('keyup', onKeyUp);
  }, [close]);

  // 화면이 바뀌면 맨 위로
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [shownId]);

  const home = shownId === null;

  return (
    // 바깥 영역 클릭 시 닫기 (article 안쪽 클릭은 Article에서 전파를 막음)
    <div className={`app${preload ? ' is-preload' : ''}${dimmed ? ' is-article-visible' : ''}`} onClick={close}>
      <div className="wrapper">
        <Header hidden={!home} pages={PAGES} reference={reference} onOpen={open} />
        <main hidden={home}>
          {PAGES.map(({ id, title, content }) => (
            <Article key={id} title={title} hidden={shownId !== id} active={active && shownId === id} onClose={close}>
              {content}
            </Article>
          ))}
        </main>
        <Footer hidden={!home} />
      </div>
      <div className="bg" />
    </div>
  );
}
