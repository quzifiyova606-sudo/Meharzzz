export const config = { runtime: 'edge' };

// Vercel visitor ki location headers ke zariye batata hai: country, city, timezone, lat/lon
// aur server ka asli time (taake koi device ka time badal kar countdown na tod sake).
export default function handler(request) {
  const h = request.headers;
  let city = h.get('x-vercel-ip-city') || '';
  try { city = decodeURIComponent(city); } catch (e) {}
  return new Response(
    JSON.stringify({
      country: h.get('x-vercel-ip-country') || '',
      city,
      tz: h.get('x-vercel-ip-timezone') || '',
      lat: h.get('x-vercel-ip-latitude') || '',
      lon: h.get('x-vercel-ip-longitude') || '',
      now: Date.now()
    }),
    {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'no-store'
      }
    }
  );
}
