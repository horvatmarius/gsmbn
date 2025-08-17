export async function wooGet(path: string, init?: RequestInit) {
  const api = process.env.WC_API_URL;
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!api || !key || !secret) {
    throw new Error('Missing Woo env vars. Set WC_API_URL, WC_CONSUMER_KEY, WC_CONSUMER_SECRET.');
  }
  const sep = path.includes('?') ? '&' : '?';
  const url = `${api}${path}${sep}consumer_key=${encodeURIComponent(key)}&consumer_secret=${encodeURIComponent(secret)}`;
  const res = await fetch(url, { cache: 'no-store', ...(init || {}) });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Woo API error ${res.status}: ${txt}`);
  }
  return res.json();
}
