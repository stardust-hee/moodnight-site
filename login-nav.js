/*! © 2026 무드나잇 (moodnight.co.kr). All rights reserved. 무단 복제·배포·재사용 금지. */
/* 무드나잇 상단 로그인 버튼: 한밤맨션·산타의 선물가게 맨 위 줄에 로그인(또는 이름)을 보여줘요.
 * 로그인하면 내 선물가게·내 맨션으로 가거나 로그아웃할 수 있어요. 로그인 정보는 두 서비스가 함께 써요. */
(function () {
  const light = !window.supabase;   // 로그인 라이브러리가 없는 페이지는 가벼운 모드(상단 작은 띠 + 링크)로 보여요
  const EN = window.LANG === "en", T = (ko, en) => (EN ? en : ko);
  const KEYNAME = "sb-gbmlkyfguktjtroczqfw-auth-token";
  const readLocal = () => { try { const j = JSON.parse(localStorage.getItem(KEYNAME) || "null"); return j && j.user && (!j.expires_at || j.expires_at * 1000 > Date.now() - 86400000) ? j : null; } catch (e) { return null; } };
  const sb = light ? null : supabase.createClient("https://gbmlkyfguktjtroczqfw.supabase.co", "sb_publishable_RO92ntdlSM5_Urctc5FD9w_4OHcZQzf", { auth: { autoRefreshToken: false, detectSessionInUrl: false } });
  const inSanta = /^\/santa\b/.test(location.pathname), back = location.origin + (inSanta ? "/santa/" : "/mansion/");
  const css = document.createElement("style");
  css.textContent = `.mn-topbar{position:relative;z-index:9000;box-sizing:border-box;width:100%;display:flex;justify-content:flex-end;gap:6px;align-items:center;padding:6px max(10px,env(safe-area-inset-right,0px)) 6px max(10px,env(safe-area-inset-left,0px));padding-top:max(6px,env(safe-area-inset-top,0px));background:#0E1624;border-bottom:1px solid rgba(255,255,255,.14);--night2:#0E1624;--snow:#FFF4DE;--edge:#3A4A6A;--amber:#F6A94A}
.mn-topbar.float{position:fixed;top:0;right:0;left:auto;width:auto;background:none;border:0}
.mn-topbar .mn-login-pop{right:max(10px,env(safe-area-inset-right,0px))}
.mn-topbar .mn-tb{border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(14,22,36,.86);color:#FFF4DE;font:600 12px/1.2 system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:6px 11px;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.mn-topbar .mn-tb:hover{background:rgba(14,22,36,.96)}.mn-topbar .mn-login-pop{font-family:system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}
.mn-topbar .mn-fb-btn,.mn-topbar .mn-login-btn{margin:0!important}
.site-nav{position:relative}.mn-login-btn{order:2;margin-left:auto!important;font-weight:700}.mn-login-btn+.lang-btn{margin-left:0!important}.mn-fb-btn{order:2;margin-left:auto!important}.mn-fb-btn+.mn-login-btn{margin-left:0!important}
.mn-login-pop{position:absolute;right:0;top:calc(100% + 6px);z-index:40;min-width:210px;display:grid;gap:6px;padding:10px;background:var(--night2,var(--cream,#fff));color:var(--snow,var(--ink,#222));box-shadow:0 0 0 2px var(--edge,var(--line,#999)),4px 4px 0 rgba(0,0,0,.35);font-size:.85rem}
.mn-login-pop[hidden]{display:none}.mn-login-pop p{margin:0 0 2px;opacity:.85;line-height:1.5}
.mn-login-pop button,.mn-login-pop a{display:block;text-align:center;font:inherit;font-weight:700;padding:8px 10px;border:0;cursor:pointer;text-decoration:none;background:var(--amber,#F6A94A);color:#2A1608}
.mn-login-pop .k{background:#FEE500;color:#191919}.mn-login-pop .g{background:#fff;color:#222}.mn-login-pop .o{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px currentColor}`;
  document.head.appendChild(css);
  const mount = () => {
    let nav = document.querySelector(".site-nav"), bar = false;
    if (!nav) { if (document.querySelector(".mn-topbar")) return; nav = document.createElement("div"); nav.className = "mn-topbar" + (/^\/sansa\/?$/.test(location.pathname) ? " float" : ""); document.body.insertBefore(nav, document.body.firstChild); bar = true; }
    if (nav.querySelector(".mn-login-btn")) return;
    const cls = bar ? "mn-tb" : "lang-btn";
    const btn = document.createElement("button"); btn.type = "button"; btn.className = cls + " mn-login-btn"; btn.setAttribute("aria-haspopup", "true"); btn.setAttribute("aria-expanded", "false");
    const pop = document.createElement("div"); pop.className = "mn-login-pop"; pop.hidden = true;
    const lang = bar ? null : nav.querySelector(".lang-btn"); nav.insertBefore(btn, lang && lang !== btn ? lang : null); nav.appendChild(pop);
    // 의견함 버튼: 페이지 맨 아래까지 안 내려가도 의견을 남길 수 있게 로그인 버튼 옆에 둬요
    {
      const fb = document.createElement("button"); fb.type = "button"; fb.className = cls + " mn-fb-btn"; fb.textContent = T("💌 의견", "💌 Feedback"); fb.setAttribute("aria-haspopup", "dialog");
      fb.onclick = () => {
        if (window.mnFeedback) return window.mnFeedback.open();
        if (!document.getElementById("mn-no-float")) { const h = document.createElement("div"); h.id = "mn-no-float"; h.hidden = true; document.body.appendChild(h); }
        const sc = document.createElement("script"); sc.src = "/feedback.js"; sc.dataset.inline = "#mn-no-float"; sc.onload = () => { if (window.mnFeedback) window.mnFeedback.open(); }; document.head.appendChild(sc);
      };
      nav.insertBefore(fb, btn);
    }
    const open = v => { pop.hidden = !v; btn.setAttribute("aria-expanded", String(v)); };
    btn.onclick = e => { e.stopPropagation(); open(pop.hidden); };
    document.addEventListener("click", e => { if (!pop.contains(e.target) && e.target !== btn) open(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
    const show = session => {
      if (!session) {
        btn.textContent = T("로그인", "Log in");
        if (light) {
          pop.innerHTML = `<p>${T("로그인은 한밤맨션이나 산타의 선물가게에서 할 수 있어요.", "You can log in from the Mansion or Santa's Gift Shop.")}</p>
            <button type="button" id="mnM">${T("한밤맨션에서 로그인", "Log in at the Mansion")}</button><button type="button" class="o" id="mnS">${T("선물가게에서 로그인", "Log in at the Gift Shop")}</button>`;
          pop.querySelector("#mnM").onclick = () => { location.href = "/mansion/"; };
          pop.querySelector("#mnS").onclick = () => { location.href = "/santa/"; };
          return;
        }
        pop.innerHTML = `<p>${T("로그인하면 내 선물가게와 내 맨션을 볼 수 있어요.", "Log in to see your gift shop and your mansion.")}</p>
          <button type="button" class="k" id="mnK">${T("카카오로 로그인", "Continue with Kakao")}</button><button type="button" class="g" id="mnG">${T("구글로 로그인", "Continue with Google")}</button><a class="o" href="/mansion/memories/">${T("📔 추억함 (로그인 없이 내 방)", "📔 Memory box (my room, no login)")}</a>`;
        pop.querySelector("#mnK").onclick = () => sb.auth.signInWithOAuth({ provider: "kakao", options: { redirectTo: back, scopes: "profile_nickname profile_image" } });
        pop.querySelector("#mnG").onclick = () => sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back } });
      } else {
        const m = session.user.user_metadata || {}, nm = (m.name || m.full_name || m.nickname || "").trim().split(/\s+/)[0] || T("내 계정", "Account");
        btn.textContent = nm.slice(0, 8) + " ▾";
        pop.innerHTML = `<button type="button" id="mnS">${T("내 선물가게", "My gift shop")}</button><button type="button" id="mnM">${T("내 맨션", "My mansion")}</button><button type="button" id="mnB">${T("📔 추억함", "📔 Memory box")}</button><button type="button" class="o" id="mnOut">${T("로그아웃", "Log out")}</button>`;
        pop.querySelector("#mnS").onclick = () => { location.href = "/santa/" + (EN ? "en" : ""); };
        pop.querySelector("#mnM").onclick = () => { location.href = "/mansion/" + (EN ? "en" : ""); };
        pop.querySelector("#mnB").onclick = () => { location.href = "/mansion/memories/"; };
        pop.querySelector("#mnOut").onclick = async () => { try { if (sb) await sb.auth.signOut(); else localStorage.removeItem(KEYNAME); } catch (e) {} location.reload(); };
      }
    };
    show(null);
    if (sb) sb.auth.getSession().then(r => { if (r.data && r.data.session) show(r.data.session); }).catch(() => {});
    else { const j = readLocal(); if (j) show(j); }
  };
  document.querySelector(".site-nav") ? mount() : document.addEventListener("DOMContentLoaded", mount);
})();
