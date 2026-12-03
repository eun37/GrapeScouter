import { fetchCombatPower } from './nexon.js';
import { getSupabase } from './supabase.js';

export const TTL_MS = 3 * 60 * 1000;

// 기준 전투력({ podo, bean })을 DB에서 읽는다.
// TTL이 지난 항목이 있으면 요청 하나가 대표로 Nexon에서 새 값을 받아 DB에 저장한다.
export async function getReferencePowers() {
  const db = getSupabase();
  const { data: rows, error } = await db.from('reference_power').select('key, ocid, power, updated_at');
  if (error) throw error;

  const now = Date.now();
  const cutoff = new Date(now - TTL_MS).toISOString();
  const stale = rows.filter((row) => new Date(row.updated_at).getTime() < now - TTL_MS);

  await Promise.all(
    stale.map(async (row) => {
      // 잠금: updated_at 을 먼저 갱신한다. 여전히 오래된 행만 갱신되므로,
      // 동시에 들어온 요청 중 하나만 성공하고 나머지는 Nexon 을 호출하지 않는다.
      const { data: locked, error: lockError } = await db
        .from('reference_power')
        .update({ updated_at: new Date().toISOString() })
        .eq('key', row.key)
        .lt('updated_at', cutoff)
        .select('key');
      if (lockError) {
        console.error('[reference] lock failed:', row.key, lockError);
        return;
      }
      if (!locked?.length) return;

      try {
        const power = await fetchCombatPower(row.ocid);
        const { error: saveError } = await db.from('reference_power').update({ power }).eq('key', row.key);
        if (saveError) throw saveError;
        row.power = power;
      } catch (err) {
        // Nexon 장애 시 이전 값을 그대로 쓴다. (updated_at 이 갱신됐으므로 다음 시도는 TTL 뒤)
        console.error('[reference] refresh failed:', row.key, err);
      }
    }),
  );

  return Object.fromEntries(rows.map(({ key, power }) => [key, power]));
}
