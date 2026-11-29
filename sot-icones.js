/* SOT — ÍCONES (v94): os emojis coloridos viram ícones de traço, iguais em todo celular e na cor do tema. Num lugar só.
   Decidido 29/11 (protótipo aprovado). ✓ ⚠ ✕ ☐ e outros símbolos de texto ficam como estão.
   Funciona sozinho: troca o emoji na TELA (não mexe no texto copiado, nem em campos de digitação, listas de opção ou títulos).
   SOTICONES.svg(nome) → <svg> · SOTICONES.trocar(no) → troca dentro de um pedaço da tela (a página chama sozinha). */
(function (G) {
'use strict';
var P = {
  agenda: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  anexo: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  nota: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  hospital: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v5M9.5 9.5h5M10 21v-4h4v4"/>',
  bandeira: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  lapis: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  nuvem: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  frasco: '<path d="M9 2v6L4 20a1 1 0 0 0 .9 1.5h14.2a1 1 0 0 0 .9-1.5L15 8V2M8 2h8"/>',
  prancheta: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  lua: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  contraste: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
  engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  bisturi: '<path d="M3 21l7-7M14 4l6 6-8 8-6-6z"/>',
  semrede: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M3 3l18 18"/>',
  celular: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  mapa: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  pino: '<path d="M12 17v5M9 10.76V3h6v7.76l2 3.24H7z"/>',
  calculadora: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>',
  cadeado: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  chave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M18 5l3 3M15 8l2 2"/>',
  osso: '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  impressora: '<path d="M6 9V2h12v7"/><rect x="2" y="9" width="20" height="9" rx="2"/><path d="M6 14h12v8H6z"/>',
  leito: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  girar: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
  lixo: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  imagem: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  raiox: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 6v12M9 8h6M8 11h8M9 14h6"/>',
  pasta: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  pilula: '<path d="M10.5 20.5a7.07 7.07 0 0 1-10-10l10-10a7.07 7.07 0 0 1 10 10z" transform="translate(1.5 1.5) scale(.86)"/><path d="M8.5 8.5l7 7"/>',
  ok: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
  caneta: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  mao: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  recibo: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-3 2-3-2-3 2-3-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  fala: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  esteto: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
  coracao: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  protese: '<path d="M12 2v7l-3 4v9M12 9l3 4v9"/>',
  tesoura: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>'
};
var DOT = function (c) { return '<circle cx="12" cy="12" r="6" fill="' + c + '" stroke="none"/>'; };
var EMOJI = { '📅': 'agenda', '📎': 'anexo', '📄': 'doc', '📝': 'nota', '🏥': 'hospital', '🚩': 'bandeira', '✏': 'lapis', '☁': 'nuvem', '📷': 'camera', '📸': 'camera',
  '🧪': 'frasco', '📋': 'prancheta', '🌙': 'lua', '☀': 'sol', '🌓': 'contraste', '⚙': 'engrenagem', '🔎': 'busca', '🔪': 'bisturi', '📴': 'semrede', '📱': 'celular',
  '🗺': 'mapa', '📌': 'pino', '🧮': 'calculadora', '🔒': 'cadeado', '🔑': 'chave', '🦴': 'osso', '🖨': 'impressora', '🛏': 'leito', '♻': 'girar', '🔄': 'girar',
  '🗑': 'lixo', '🖼': 'imagem', '🩻': 'raiox', '🗂': 'pasta', '💊': 'pilula', '✅': 'ok', '✍': 'caneta', '✋': 'mao', '🧾': 'recibo', '🗣': 'fala', '🩺': 'esteto',
  '🫀': 'coracao', '🦿': 'protese', '✂': 'tesoura', '🔴': '#c93636', '🟠': '#e07b20', '🟡': '#d9a400' };
function svg(n) {
  var d = n.charAt(0) === '#' ? DOT(n) : P[n]; if (!d) return '';
  return '<svg class="sot-ic" viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.15em;flex:none">' + d + '</svg>';
}
var chaves = Object.keys(EMOJI).sort(function (a, b) { return b.length - a.length; });
var RE = new RegExp('(' + chaves.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')️?', 'g');
var TESTE = new RegExp(RE.source);
var PULA = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, PRE: 1, CODE: 1, NOSCRIPT: 1 };
function trocarTexto(t) {
  var p = t.parentNode; if (!p || PULA[p.nodeName] || (p.closest && p.closest('[contenteditable],[data-sem-icone],.sot-ic'))) return;
  var v = t.nodeValue; if (!TESTE.test(v)) return;
  var span = document.createElement('span'); span.className = 'sot-ic-txt';
  span.innerHTML = v.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(RE, function (m, e) { return svg(EMOJI[e]) || m; });
  p.replaceChild(span, t);
  while (span.firstChild) p.insertBefore(span.firstChild, span); p.removeChild(span);
}
function trocar(no) {
  if (!no) return;
  if (no.nodeType === 3) { trocarTexto(no); return; }
  if (no.nodeType !== 1 || PULA[no.nodeName]) return;
  if (!TESTE.test(no.textContent || '')) return;   // rápido: nada para trocar
  var w = document.createTreeWalker(no, 4, null), L = [], n; while ((n = w.nextNode())) if (TESTE.test(n.nodeValue)) L.push(n);
  L.forEach(trocarTexto);
}
var fila = [], marcado = false;
function rodar() { marcado = false; var F = fila; fila = []; F.forEach(trocar); }
function iniciar() {
  trocar(document.body);
  new MutationObserver(function (M) {
    M.forEach(function (m) { if (m.type === 'characterData') fila.push(m.target); else m.addedNodes.forEach(function (x) { fila.push(x); }); });
    if (fila.length && !marcado) { marcado = true; (G.requestAnimationFrame || setTimeout)(rodar); }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar(); }
G.SOTICONES = { svg: svg, trocar: trocar, EMOJI: EMOJI };
})(typeof window !== 'undefined' ? window : globalThis);
