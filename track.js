/*! © 2026 무드나잇 (moodnight.co.kr). All rights reserved. 무단 복제·배포·재사용 금지. */
/* 무드나잇 방문·공유 기록 (관리자 페이지 숫자용)
 * 어떤 페이지를 열었는지와 기기 구분 값(무작위 문자열)만 남겨요. 이름, 메시지 같은 내용은 안 보내요.
 * 공유 버튼은 window.mnTrack("share", "kakao") 처럼 불러요.
 * 광고 링크는 ?ref=ig 처럼 붙여요. 방문 기록에 ref가 남고, 관리실 "광고.exe"에서 그 방문자가 방을 만들었는지 볼 수 있어요.
 * 만들기·참여는 mnTrack("create", "santa"|"mansion"), mnTrack("act", "gift"|"movein"|"note"|"lantern"|"tile"|"bonnoe") */
(function () {
  const URL = "https://gbmlkyfguktjtroczqfw.supabase.co/rest/v1/rpc/log_event";
  const KEY = "sb_publishable_RO92ntdlSM5_Urctc5FD9w_4OHcZQzf";
  const p = location.pathname;
  if (/\/demo\//.test(p) || /^\/admin/.test(p)) { window.mnTrack = () => {}; return; }
  const page = p === "/" || p === "/index.html" ? "home" : p.startsWith("/blog") ? "blog"
    : p.startsWith("/santa/r/") ? "santa_r" : p.startsWith("/santa") ? "santa"
    : p.startsWith("/mansion/r/") ? "mansion_r" : p.startsWith("/mansion") ? "mansion"
    : p.startsWith("/sansa") ? "sansa" : p.startsWith("/smash") ? "smash" : p.startsWith("/tray") ? "tray" : p.startsWith("/camp") ? "camp" : p.startsWith("/test") ? "test" : p.startsWith("/bakery/r/") ? "bakery_r" : p.startsWith("/bakery") ? "bakery" : "other";
  const device = (() => {
    const make = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => (b % 36).toString(36)).join("") + Date.now().toString(36);
    try { let d = localStorage.getItem("mn_device"); if (!d || !/^[a-z0-9]{16,40}$/.test(d)) { d = make(); localStorage.setItem("mn_device", d); } return d; } catch (e) { return null; }
  })();
  const ref = (() => { try { const r = (new URLSearchParams(location.search).get("ref") || "").toLowerCase(); return /^[a-z0-9_-]{1,20}$/.test(r) ? r : null; } catch (e) { return null; } })();
  const send = (kind, detail) => {
    try {
      fetch(URL, { method: "POST", keepalive: true, headers: { apikey: KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_kind: kind, p_page: page, p_detail: detail || null, p_device: device }) }).catch(() => {});
    } catch (e) {}
  };
  window.mnTrack = (kind, detail) => send(kind, detail);
  send("visit", ref);
  /* 읽을거리 글별 기록: 어떤 글을 열었는지(p_글주소), 끝까지 읽었는지(d_글주소)만 남겨요. 글 주소는 공개된 글 이름이에요. 한 기기당 글마다 한 번씩만 보내요 */
  if (page === "blog") {
    const m = p.match(/^\/blog\/([a-z0-9-]{1,18})(?:\.html|\/)?$/);
    const slug = m && m[1] !== "index" ? m[1] : null;
    if (slug) {
      const once = k => { try { const key = "mn_blog_" + k; if (sessionStorage.getItem(key)) return false; sessionStorage.setItem(key, "1"); return true; } catch (e) { return true; } };
      if (once("p_" + slug)) send("act", "p_" + slug);
      let done = false;
      const check = () => {
        if (done) return;
        const h = document.documentElement, total = h.scrollHeight - innerHeight;
        if (total > 200 && (scrollY || h.scrollTop) / total >= 0.8) { done = true; removeEventListener("scroll", check); if (once("d_" + slug)) send("act", "d_" + slug); }
      };
      addEventListener("scroll", check, { passive: true });
    }
  }
})();
