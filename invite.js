/* THBPay invite helper: main website ke Download APK buttons ke saath invite code copy karta hai */
(function () {
  var KEY = "thba_invite";
  var code = "";

  try {
    var m = location.search.match(/[?&]c=([A-Za-z0-9]{4,8})/);
    if (m) {
      code = m[1].toUpperCase();
      localStorage.setItem(KEY, code);
    } else {
      var s = localStorage.getItem(KEY);
      if (s && /^[A-Za-z0-9]{4,8}$/.test(s)) {
        code = s.toUpperCase();
      }
    }
  } catch (e) {}

  if (!code) { return; }

  function fallback() {
    var t = document.createElement("textarea");
    t.value = "THBAPAY-INVITE:" + code;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }

  function copyCode() {
    var text = "THBAPAY-INVITE:" + code;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(fallback);
        return;
      }
    } catch (e) {}
    fallback();
  }

  // koi bhi "Download APK" / .apk wala button ya link dabe to code copy ho
  document.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el !== document) {
      var tag = el.tagName;
      if (tag === "A" || tag === "BUTTON") {
        var href = (el.getAttribute("href") || "").toLowerCase();
        var txt = (el.textContent || "").toLowerCase();
        if (href.indexOf(".apk") > -1 || txt.indexOf("download apk") > -1 || txt.indexOf("download app") > -1) {
          copyCode();
          return;
        }
      }
      el = el.parentNode;
    }
  }, true);

  function badge() {
    var d = document.createElement("div");
    d.textContent = "Invitation code: " + code;
    d.style.cssText = "position:fixed;left:12px;bottom:12px;background:#111;color:#fff;padding:8px 12px;border-radius:10px;font:14px Arial,sans-serif;z-index:99999;opacity:.92";
    document.body.appendChild(d);
  }
  if (document.body) { badge(); } else { document.addEventListener("DOMContentLoaded", badge); }
})();
