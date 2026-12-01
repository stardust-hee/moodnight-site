/*! © 2026 무드나잇 (moodnight.co.kr). All rights reserved. 무단 복제·배포·재사용 금지. */
/* 동창회 페이지 음악 버튼: 잔잔한 로파이 2곡 반복. 기본은 꺼짐 (소리 놀람 방지), 켜면 다음 방문에도 유지.
 * 음원은 사이트에 이미 있는 Pixabay 곡 (Pixabay Content License, 상업적 이용 가능, 출처 표시 불필요)
 *  - /music/snowy-window-lofi.mp3: Turning_Pages (455028)
 *  - /music/last-table-by-the-window.mp3: OpenMindAudio (628307)
 * 사용: <script src="/reunion/player.js" defer></script> */
(function () {
  const TRACKS = ["/music/snowy-window-lofi.mp3", "/music/last-table-by-the-window.mp3"];
  const KEY = "reunion_music";
  let idx = 0, on = false, fails = 0;
  const audio = new Audio(); audio.preload = "none"; audio.volume = 0.5; audio.setAttribute("playsinline", "");

  const css = document.createElement("style");
  css.textContent = `.rn-music{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border:0;border-radius:999px;background:#fff;color:#416b84;font:inherit;font-size:16px;font-weight:700;box-shadow:0 3px 12px rgba(43,58,74,.28);cursor:pointer}
.rn-music b{font-size:18px}.rn-music.on{background:#cf7f3e;color:#fff}
.rn-music.on b{display:inline-block;animation:rnBop 1s ease-in-out infinite}@keyframes rnBop{50%{transform:translateY(-3px) rotate(-8deg)}}`;
  document.head.appendChild(css);

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "rn-music";
  const paint = () => { btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on ? "true" : "false"); btn.innerHTML = on ? "<b>♪</b>음악 끄기" : "<b>♪</b>음악 켜기"; };
  const play = () => { audio.src = TRACKS[idx % TRACKS.length]; audio.play().catch(() => { on = false; paint(); }); };
  audio.addEventListener("ended", () => { idx++; if (on) play(); });
  audio.addEventListener("playing", () => { fails = 0; });
  audio.addEventListener("error", () => { if (!on) return; if (++fails >= TRACKS.length) { on = false; paint(); return; } idx++; play(); });
  const save = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  btn.onclick = () => {
    if (on) { on = false; paint(); audio.pause(); save("off"); }
    else { on = true; paint(); save("on"); if (audio.src && !audio.ended) audio.play().catch(() => { on = false; paint(); }); else play(); }
  };
  paint();
  // 지난번에 켜 두었다면 화면을 처음 누르는 순간 다시 재생 (브라우저가 자동 재생을 막기 때문)
  let pref = null; try { pref = localStorage.getItem(KEY); } catch (e) {}
  if (pref === "on") {
    const first = e => {
      removeEventListener("pointerup", first, true); removeEventListener("keydown", first, true);
      if (e.target && e.target.closest && e.target.closest(".rn-music")) return;
      if (!on) { on = true; paint(); play(); }
    };
    addEventListener("pointerup", first, true); addEventListener("keydown", first, true);
  }
  const mount = () => document.body.appendChild(btn);
  document.body ? mount() : document.addEventListener("DOMContentLoaded", mount);
})();
