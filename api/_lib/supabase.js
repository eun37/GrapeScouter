import { createClient } from '@supabase/supabase-js';

let client;

// service_role 키는 서버에서만 사용한다. (절대 VITE_ 접두사로 노출하지 말 것)
export function getSupabase() {
  client ??= createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
  return client;
}
