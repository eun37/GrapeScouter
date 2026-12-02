const BASE_URL = 'https://open.api.nexon.com/maplestory/v1';

export class NexonError extends Error {
  constructor(status) {
    super(`Nexon API ${status}`);
    this.status = status;
  }
}

async function request(path, params) {
  const res = await fetch(`${BASE_URL}${path}?${new URLSearchParams(params)}`, {
    headers: { 'x-nxopen-api-key': process.env.NEXON_API_KEY },
  });
  if (!res.ok) throw new NexonError(res.status);
  return res.json();
}

export async function fetchOcid(name) {
  const { ocid } = await request('/id', { character_name: name });
  return ocid;
}

export async function fetchCombatPower(ocid) {
  const { final_stat: stats } = await request('/character/stat', { ocid });
  const stat = stats.find((s) => s.stat_name === '전투력') ?? stats[42];
  return Number(stat.stat_value);
}

export async function fetchCharacterImage(ocid) {
  try {
    const data = await request('/character/basic', { ocid });
    return data.character_image ?? '';
  } catch {
    return '';
  }
}
