import { NexonError, fetchCharacterImage, fetchCombatPower, fetchOcid } from './_lib/nexon.js';

// GET /api/character?name=캐릭터명 → { power, image }
export default async function handler(req, res) {
  const name = String(req.query.name ?? '').trim();
  if (!name || name.length > 30) return res.status(400).json({ error: 'invalid_name' });

  try {
    const ocid = await fetchOcid(name);
    if (!ocid) return res.status(404).json({ error: 'not_found' });

    const [power, image] = await Promise.all([fetchCombatPower(ocid), fetchCharacterImage(ocid)]);
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json({ power, image });
  } catch (err) {
    // Nexon 은 존재하지 않는 캐릭터명에 400 을 돌려준다.
    const notFound = err instanceof NexonError && err.status === 400;
    if (!notFound) console.error('[api/character]', err);
    return res.status(notFound ? 404 : 502).json({ error: notFound ? 'not_found' : 'upstream_error' });
  }
}
