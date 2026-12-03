import { getReferencePowers } from './_lib/reference.js';

// GET /api/reference → { podo: number|null, bean: number|null }
export default async function handler(req, res) {
  try {
    const powers = await getReferencePowers();
    res.setHeader('Cache-Control', 'public, s-maxage=30');
    return res.status(200).json(powers);
  } catch (err) {
    console.error('[api/reference]', err);
    return res.status(502).json({ error: 'db_error' });
  }
}
