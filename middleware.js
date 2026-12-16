// Vercel server lock: launch se pehle APK ka direct link bhi band.
// LAUNCH_AT wohi rakhein jo index.html mein hai.
const LAUNCH_AT = Date.parse("2026-12-18T17:00:00Z");

export const config = { matcher: "/thbapay.apk" };

export default function middleware() {
  if (Date.now() < LAUNCH_AT) {
    return new Response("THBAPay has not launched yet. Please wait for the countdown to end.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
}
