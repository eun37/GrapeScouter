// Nexon API 호출과 API 키는 서버(/api/*)에만 있다. 브라우저는 우리 서버 함수만 호출한다.

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  return res.json();
}

// 기준 전투력({ podo, bean })은 DB에 저장된 값을 페이지당 한 번만 가져온다.
let referencePromise;
export function getReferencePowers() {
  referencePromise ??= getJson('/api/reference').catch((err) => {
    referencePromise = undefined;
    throw err;
  });
  return referencePromise;
}

// 캐릭터명 → { power: 전투력, image: 캐릭터 이미지 URL }
export function fetchCharacter(name) {
  return getJson(`/api/character?name=${encodeURIComponent(name)}`);
}

// 12억3456만7890 형태로 표기
const UNITS = ['', '만', '억', '조', '경'];
export function formatKorean(value) {
  if (!(value > 0)) return '';
  let text = '';
  UNITS.forEach((unit, i) => {
    const part = Math.floor((value % 10000 ** (i + 1)) / 10000 ** i);
    if (part > 0) text = `${part}${unit}${text}`;
  });
  return text;
}
