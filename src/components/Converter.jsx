import { useRef, useState } from 'react';
import { fetchCharacter, formatKorean, getReferencePowers } from '../api';

const IDLE = { type: 'idle' };

export default function Converter({ id, unit, referenceKey, aliases = {} }) {
  const [name, setName] = useState('');
  const [result, setResult] = useState(IDLE);
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const lastFound = useRef(''); // 마지막으로 조회에 성공한 캐릭터명 (같은 이름 재조회 방지)
  const requestId = useRef(0); // 늦게 도착한 이전 응답이 최신 결과를 덮어쓰지 않도록

  const showMessage = (text) => {
    lastFound.current = '';
    setResult({ type: 'message', text });
    setImage('');
  };

  const lookup = async () => {
    const query = name.trim();
    const current = ++requestId.current;
    setLoading(false);

    if (!query) {
      showMessage('캐릭터명을 입력해주세요!');
      return;
    }
    if (query === lastFound.current) return;
    setLoading(true);

    try {
      const [character, powers] = await Promise.all([fetchCharacter(query), getReferencePowers()]);
      if (current !== requestId.current) return;
      const reference = powers[referenceKey];
      if (!reference) throw new Error('reference power is not ready');
      lastFound.current = query;
      setResult({ type: 'ok', query, power: character.power, ratio: character.power / reference });
      setImage(character.image);
    } catch {
      if (current === requestId.current) showMessage('조회할 수 없습니다.');
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    lookup();
  };

  const ok = result.type === 'ok';

  const alias = ok && aliases[result.query];

  return (
    <form className={`converter ${id}`} onSubmit={onSubmit}>
      <label htmlFor={`${id}-name`}>캐릭터명</label>
      <div className="search">
        <input
          type="text"
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="캐릭터명을 입력하세요"
          autoComplete="off"
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? '조회 중…' : '확인'}
        </button>
      </div>
      <div className="result" aria-live="polite">
        {result.type === 'message' ? (
          <p className="msg">{result.text}</p>
        ) : (
          <>
            {image && (
              <div className="avatar">
                <img src={image} alt="캐릭터 이미지" />
              </div>
            )}
            <div className="readout">
              <span className="ratio">
                {ok ? result.ratio.toFixed(1) : '-'}
                <small>{alias ? <span className="poop">{alias}</span> : unit}</small>
              </span>
              <span className="power">전투력 {ok ? formatKorean(result.power) : '-'}</span>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
