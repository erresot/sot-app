/* SOT — BARRA DE BAIXO PADRÃO (v94): "Ver texto · Copiar" igual em todos os programas que geram texto (decidido 29/11).
   A página diz qual é o seu botão de copiar: <html data-barra-copiar="#copy">. A barra usa esse botão (o texto copiado é o
   mesmo de sempre) e o "Ver texto" leva até ele. Programas que já têm a barra (Anamnese, Condutas, Atendimento) não usam este arquivo. */
(function (G) {
'use strict';
function iniciar() {
  var de = document.documentElement, sel = de.getAttribute('data-barra-copiar'); if (!sel) return;
  try { if (/atendimento\.html$/.test(G.parent.location.pathname)) return; } catch (e) {}   // dentro do Atendimento: a barra é a dele
  var orig = document.querySelector(sel); if (!orig || document.querySelector('.sot-barra')) return;
  var b = document.createElement('div'); b.className = 'sot-barra'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Copiar o texto');
  b.innerHTML = '<span class="st" aria-live="polite">Pronto para copiar</span><button type="button" class="sb-ver">Ver texto</button><button type="button" class="sb-copiar">Copiar</button>';
  document.body.appendChild(b); document.body.classList.add('com-sot-barra');
  var st = b.querySelector('.st');
  b.querySelector('.sb-ver').onclick = function () { var alvo = orig.closest('section,.card,.panel,.out,.saida,main') || orig; alvo.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  b.querySelector('.sb-copiar').onclick = function () {
    if (orig.disabled) { st.textContent = 'Nada para copiar ainda'; return; }
    orig.click(); st.textContent = 'Copiado'; setTimeout(function () { st.textContent = 'Pronto para copiar'; }, 1800);
  };
}
var css = '.sot-barra{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;gap:8px;align-items:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));'
  + 'background:var(--card,var(--surface,#fff));border-top:1px solid var(--line,var(--border,#d7dfea));box-shadow:0 -6px 18px -12px rgba(18,48,79,.35)}'
  + '.sot-barra .st{flex:1;font-size:13px;color:var(--mut,var(--muted,#56677d))}'
  + '.sot-barra button{min-height:44px;border-radius:12px;padding:0 16px;font:600 14px "IBM Plex Sans",system-ui,sans-serif;border:1px solid var(--line,var(--border,#d7dfea));background:var(--card,var(--surface,#fff));color:var(--ink,var(--text,#12304f));cursor:pointer}'
  + '.sot-barra .sb-copiar{background:var(--acc,var(--accent,#1f6fce));border-color:var(--acc,var(--accent,#1f6fce));color:#fff}'
  + 'body.com-sot-barra{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))!important}@media print{.sot-barra{display:none}}';
if (typeof document !== 'undefined') {
  var s = document.createElement('style'); s.textContent = css; (document.head || document.documentElement).appendChild(s);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
}
G.SOTBARRA = { iniciar: iniciar };
})(typeof window !== 'undefined' ? window : globalThis);
