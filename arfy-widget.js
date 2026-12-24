/* ویجت شناور آرفی: <script src="…/arfy-widget.js" defer></script> */
(() => {
  if (window.__arfy || window.top !== window) return;
  window.__arfy = 1;
  const base = new URL('./', document.currentScript.src).href;
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    button{all:initial;cursor:pointer;position:fixed;z-index:2147483647;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#63b3ed,#805ad5,#d53f8c);box-shadow:0 6px 24px #805ad588;display:grid;place-items:center}
    button:focus-visible{outline:3px solid #63b3ed;outline-offset:3px}
    .box{position:fixed;z-index:2147483647;left:8px;bottom:calc(86px + env(safe-area-inset-bottom,0px));width:min(400px,calc(100vw - 16px));height:min(640px,calc(100vh - 110px - env(safe-area-inset-top,0px)));height:min(640px,calc(100dvh - 110px - env(safe-area-inset-top,0px)));border:1px solid #805ad5;border-radius:18px;overflow:hidden;background:#07080f;box-shadow:0 12px 48px #000a}
    .box[hidden]{display:none}
    iframe{width:100%;height:100%;border:0}
  </style>
  <div class="box" hidden></div>
  <button type="button" aria-label="آرفی" title="آرفی" aria-expanded="false">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round">
      <rect x="6" y="11" width="24" height="19" rx="7"/><path d="M18 11V6M2.5 19v4M33.5 19v4M13 25h10"/>
      <circle cx="18" cy="4.5" r="1.6" fill="#fff"/><circle cx="13.5" cy="19" r="1.6" fill="#fff"/><circle cx="22.5" cy="19" r="1.6" fill="#fff"/>
    </svg>
  </button>`;
  const box = root.querySelector('.box'), btn = root.querySelector('button');
  const toggle = open => {
    if (open && !box.firstChild) {
      const f = document.createElement('iframe');
      f.src = base; f.title = 'آرفی'; f.allow = 'clipboard-write';
      box.appendChild(f);
    }
    box.hidden = !open;
    btn.setAttribute('aria-expanded', open);
  };
  btn.onclick = () => toggle(box.hidden);
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  const mount = () => document.body.appendChild(host);
  document.body ? mount() : addEventListener('DOMContentLoaded', mount);
})();
