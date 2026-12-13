// 每天叫醒一次 Supabase，避免免費方案閒置 7 天後自動暫停，導致會員登不進去
import { createClient } from '@supabase/supabase-js';

export default async () => {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return new Response('missing env', { status: 200 });
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await db.from('members').select('id', { count: 'exact', head: true });
  console.log('keepalive', error ? 'error: ' + error.message : 'ok');
  return new Response(error ? 'error' : 'ok');
};

export const config = { schedule: '17 3 * * *' };
