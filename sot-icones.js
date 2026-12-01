/* SOT — ÍCONES (v94; família própria desenhada em 29/11): o ÚNICO conjunto de ícones do app e dos programas.
   Traço 1,75 · pontas arredondadas · um detalhe (classe "a"/"af") na cor de destaque do tema: azul no claro, azul-claro no escuro;
   dentro de botão azul/aba ativa o detalhe vira a cor do texto. Os emojis coloridos viram estes ícones na tela.
   Decidido 29/11 (protótipo aprovado). ✓ ⚠ ✕ ☐ e outros símbolos de texto ficam como estão.
   Funciona sozinho: troca o emoji na TELA (não mexe no texto copiado, nem em campos de digitação, listas de opção ou títulos).
   SOTICONES.svg(nome) → <svg> · SOTICONES.trocar(no) → troca dentro de um pedaço da tela (a página chama sozinha). */
(function (G) {
'use strict';
var P = {
  "leito": "<path d=\"M3 18V7M3 13h18v5M21 13v-1a3 3 0 0 0-3-3h-7v4\"/><circle cx=\"7\" cy=\"10.5\" r=\"1.6\"/><path class=\"a\" d=\"M3 18v2M21 18v2\"/>",
  "pend": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path class=\"a\" d=\"M8 12l3 3 5-6\"/>",
  "evo": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5\"/><path class=\"a\" d=\"M8.5 14l2-2 2 2 3-3.5\"/>",
  "agenda": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"3\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/><rect class=\"af\" x=\"12.5\" y=\"13\" width=\"4\" height=\"3.5\" rx=\".8\"/>",
  "ajustes": "<path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle class=\"a\" cx=\"15\" cy=\"7\" r=\"2\"/><circle class=\"a\" cx=\"9\" cy=\"17\" r=\"2\"/>",
  "hospital": "<path d=\"M5 21V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v15M3 21h18M10 21v-4h4v4\"/><path class=\"a\" d=\"M12 7.5v5M9.5 10h5\"/>",
  "hub": "<rect x=\"3.5\" y=\"3.5\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"13.5\" y=\"3.5\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"3.5\" y=\"13.5\" width=\"7\" height=\"7\" rx=\"2\"/><rect class=\"a\" x=\"13.5\" y=\"13.5\" width=\"7\" height=\"7\" rx=\"2\"/>",
  "busca": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path class=\"a\" d=\"M15.5 15.5L21 21\"/>",
  "linhas": "<path d=\"M8 6h13M8 12h13M8 18h13\"/><path class=\"a\" d=\"M3.5 6h.01M3.5 12h.01M3.5 18h.01\"/>",
  "cards": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"7\" rx=\"2.5\"/><rect x=\"3.5\" y=\"13.5\" width=\"17\" height=\"7\" rx=\"2.5\"/><path class=\"a\" d=\"M7 7h5M7 17h5\"/>",
  "alerta": "<path d=\"M12 4l9 16H3z\"/><path class=\"a\" d=\"M12 10v4M12 17h.01\"/>",
  "reler": "<path d=\"M20 12a8 8 0 1 1-2.3-5.7\"/><path class=\"a\" d=\"M20 4v5h-5\"/>",
  "sol": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path class=\"a\" d=\"M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4\"/>",
  "lua": "<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/><path class=\"a\" d=\"M17 4v3M15.5 5.5h3\"/>",
  "contraste": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path class=\"af\" d=\"M12 3.5a8.5 8.5 0 0 1 0 17z\"/>",
  "nuvem": "<path d=\"M17 18H8a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20.8 11 3.5 3.5 0 0 1 17 18z\"/><path class=\"a\" d=\"M10 13.5l2 2 3.5-3.5\"/>",
  "semrede": "<path d=\"M17 18H8a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20.8 11 3.5 3.5 0 0 1 17 18z\"/><path class=\"a\" d=\"M3 3l18 18\"/>",
  "sair": "<path d=\"M12 3v8\"/><path class=\"a\" d=\"M17.7 6.6a8 8 0 1 1-11.4 0\"/>",
  "osso": "<path d=\"M7.2 4.3a2.4 2.4 0 0 0-3.1 3.1 2.4 2.4 0 0 0 2.7 3.4l6.4 6.4a2.4 2.4 0 0 0 3.4 2.7 2.4 2.4 0 0 0 3.1-3.1 2.4 2.4 0 0 0-2.7-3.4L10.6 7a2.4 2.4 0 0 0-3.4-2.7z\"/><path class=\"a\" d=\"M10.8 12.2l1.4-.4.2 1.4 1.4-.4\"/>",
  "gesso": "<path d=\"M8 3h8l-1 7v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V10z\"/><path class=\"a\" d=\"M8.6 8h6.8M9 12.5h6M9 16.5h6\"/>",
  "fixador": "<path d=\"M12 2v20M5 7h14M5 17h14\"/><path class=\"a\" d=\"M5 5v4M19 5v4M5 15v4M19 15v4\"/>",
  "raiox": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\"/><path d=\"M12 7.2c-.9 0-1.5.6-1.5 1.4 0 .6.4 1 .9 1.3v4.2c-.5.3-.9.7-.9 1.3 0 .8.6 1.4 1.5 1.4s1.5-.6 1.5-1.4c0-.6-.4-1-.9-1.3V9.9c.5-.3.9-.7.9-1.3 0-.8-.6-1.4-1.5-1.4z\"/><path class=\"a\" d=\"M6.5 6.5h2\"/>",
  "bisturi": "<path d=\"M14.5 3.5l6 6-9 9-6-6z\"/><path d=\"M5.5 12.5L3 21l8.5-2.5\"/><path class=\"a\" d=\"M12 6l6 6\"/>",
  "muleta": "<path d=\"M7.5 3h9M9 3l2.2 17.5M15 3l-2.2 17.5M10 21h4\"/><path class=\"a\" d=\"M9.9 10.5h4.2\"/>",
  "joelho": "<path d=\"M8.5 3v6a3.5 3.5 0 0 0 7 0V3M9.5 21v-6h5v6\"/><circle class=\"a\" cx=\"12\" cy=\"12.6\" r=\"1.4\"/>",
  "coluna": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"3\" rx=\"1\"/><rect x=\"8.5\" y=\"8\" width=\"7\" height=\"3\" rx=\"1\"/><rect x=\"8\" y=\"13\" width=\"8\" height=\"3\" rx=\"1\"/><rect x=\"8.5\" y=\"18\" width=\"7\" height=\"3\" rx=\"1\"/><path class=\"a\" d=\"M12 6v2M12 11v2M12 16v2\"/>",
  "curativo": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"8\" rx=\"4\" transform=\"rotate(-35 12 12)\"/><path class=\"a\" d=\"M10.5 11.5h.01M13.5 12.5h.01M12 10h.01M12 14h.01\"/>",
  "pulso": "<path d=\"M3 12h4l2-5 4 10 2-5h4\"/><circle class=\"af\" cx=\"21\" cy=\"12\" r=\"1.3\"/>",
  "frasco": "<path d=\"M9 3v6L4.5 19a1.5 1.5 0 0 0 1.4 2h12.2a1.5 1.5 0 0 0 1.4-2L15 9V3M8 3h8\"/><path class=\"a\" d=\"M7 15h10\"/>",
  "pilula": "<rect x=\"2.5\" y=\"8.5\" width=\"19\" height=\"7\" rx=\"3.5\" transform=\"rotate(-45 12 12)\"/><path class=\"a\" d=\"M9.5 9.5l5 5\"/>",
  "esteto": "<path d=\"M6 3v5a4 4 0 0 0 8 0V3M10 12v2a5 5 0 0 0 10 0v-2\"/><circle class=\"a\" cx=\"20\" cy=\"10\" r=\"2\"/>",
  "anexo": "<path d=\"M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.6-7.6\"/>",
  "doc": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5\"/><path class=\"a\" d=\"M8.5 13h7M8.5 16.5h4.5\"/>",
  "nota": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5\"/><path class=\"a\" d=\"M9 17l1-3 4.5-4.5 2 2L12 16z\"/>",
  "prancheta": "<rect x=\"5\" y=\"4.5\" width=\"14\" height=\"16.5\" rx=\"2.5\"/><rect x=\"9\" y=\"2.5\" width=\"6\" height=\"4\" rx=\"1.2\"/><path class=\"a\" d=\"M8.5 11h7M8.5 14.5h7M8.5 18h4\"/>",
  "camera": "<path d=\"M4 8h3l2-3h6l2 3h3v11H4z\"/><circle class=\"a\" cx=\"12\" cy=\"13\" r=\"3.2\"/>",
  "impressora": "<path d=\"M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3\"/><rect x=\"7\" y=\"14\" width=\"10\" height=\"7\" rx=\"1\"/><path class=\"a\" d=\"M17 12h.01\"/>",
  "lapis": "<path d=\"M15.5 4.5l4 4L8 20H4v-4z\"/><path class=\"a\" d=\"M13 7l4 4\"/>",
  "caneta": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/><path class=\"a\" d=\"M15 5l3 3\"/>",
  "lixo": "<path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13\"/><path class=\"a\" d=\"M10 11v6M14 11v6\"/>",
  "pino": "<path d=\"M12 16v5M8.5 3.5h7l-1 6 3 3.5h-11l3-3.5z\"/><path class=\"a\" d=\"M10 9.5h4\"/>",
  "cadeado": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/><path class=\"a\" d=\"M12 15v2\"/>",
  "chave": "<circle cx=\"7.5\" cy=\"15.5\" r=\"4\"/><path d=\"M10.5 12.5L20 3\"/><path class=\"a\" d=\"M17 6l3 3M14.5 8.5l2 2\"/>",
  "mapa": "<path d=\"M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z\"/><path d=\"M9 4v13.5M15 6.5V20\"/><circle class=\"af\" cx=\"12\" cy=\"11\" r=\"1.4\"/>",
  "kanban": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M9 4v16M15 4v16\"/><path class=\"a\" d=\"M5.5 8h2M11 8h2M11 11.5h2M17 8h2\"/>",
  "girar": "<path d=\"M20 12a8 8 0 1 1-2.3-5.7\"/><path class=\"a\" d=\"M20 4v5h-5\"/>",
  "celular": "<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"2.5\"/><path class=\"a\" d=\"M11 18h2\"/>",
  "calculadora": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2.5\"/><path class=\"a\" d=\"M8.5 7h7\"/><path d=\"M9 11h.01M12 11h.01M15 11h.01M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 18h.01M12 18h3\"/>",
  "pasta": "<path d=\"M3.5 7V5.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v10.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z\"/><path class=\"a\" d=\"M3.5 10h17\"/>",
  "imagem": "<rect x=\"3.5\" y=\"4\" width=\"17\" height=\"16\" rx=\"3\"/><path d=\"M20.5 15l-5-5-10 10\"/><circle class=\"a\" cx=\"9\" cy=\"9.5\" r=\"1.6\"/>",
  "ok": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path class=\"a\" d=\"M8 12l3 3 5-6\"/>",
  "mao": "<path d=\"M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.5 0-4-1-5.5-2.8L3 15.4a1.5 1.5 0 0 1 2.3-1.9L8 16\"/><path class=\"a\" d=\"M8 13V9.5\"/>",
  "recibo": "<path d=\"M5 3v18l2.3-1.5 2.4 1.5 2.3-1.5 2.3 1.5 2.4-1.5L19 21V3l-2.3 1.5L14.3 3 12 4.5 9.7 3 7.3 4.5z\"/><path class=\"a\" d=\"M8.5 9h7M8.5 12.5h7M8.5 16h4\"/>",
  "fala": "<path d=\"M20.5 14.5a2 2 0 0 1-2 2H8l-4.5 4V5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z\"/><path class=\"a\" d=\"M8 9h8M8 12.5h5\"/>",
  "coracao": "<path d=\"M19.5 13.5c1.4-1.4 2-3 2-4.5A5 5 0 0 0 12 6.2 5 5 0 0 0 2.5 9c0 1.5.6 3.1 2 4.5L12 21z\"/><path class=\"a\" d=\"M7 11h2.5l1.5-2.5 2 5 1.5-2.5H17\"/>",
  "protese": "<path d=\"M12 2.5v6.5l-3.5 4.5v8M12 9l3.5 4.5v8\"/><circle class=\"a\" cx=\"12\" cy=\"9\" r=\"1.6\"/>",
  "fio": "<path d=\"M4.5 10.5a7.5 7.5 0 0 0 15 0V7\"/><path d=\"M4.5 10.5l-.8-2.3\"/><circle cx=\"19.5\" cy=\"5.6\" r=\".9\"/><path class=\"a\" d=\"M19.5 4.7C18 2 14.5 2.3 13.5 4.6s1 4.6-1.6 5.4-4-1.4-4-1.4\"/>",
  "tesoura": "<circle cx=\"6\" cy=\"6.5\" r=\"2.8\"/><circle cx=\"6\" cy=\"17.5\" r=\"2.8\"/><path d=\"M8.3 8.3L20 19M8.3 15.7L20 5\"/><path class=\"a\" d=\"M13.5 12h.01\"/>",
  "mapapino": "<path d=\"M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z\"/><circle class=\"a\" cx=\"12\" cy=\"10\" r=\"2.3\"/>"
  };
var DOT = function (c) { return '<circle cx="12" cy="12" r="6" fill="' + c + '" stroke="none"/>'; };
var EMOJI = {"📅": "agenda", "📎": "anexo", "📄": "doc", "📝": "nota", "🏥": "hospital", "🚩": "pend", "✏": "lapis", "☁": "nuvem", "📷": "camera", "📸": "camera", "🧪": "frasco", "📋": "prancheta", "🌙": "lua", "☀": "sol", "🌓": "contraste", "⚙": "ajustes", "🔎": "busca", "🔪": "bisturi", "📴": "semrede", "📱": "celular", "🗺": "mapa", "📌": "pino", "🧮": "calculadora", "🔒": "cadeado", "🔑": "chave", "🦴": "osso", "🖨": "impressora", "🛏": "leito", "♻": "girar", "🔄": "girar", "🗑": "lixo", "🖼": "imagem", "🩻": "raiox", "🗂": "pasta", "💊": "pilula", "✅": "ok", "✍": "caneta", "✋": "mao", "🧾": "recibo", "🗣": "fala", "🩺": "esteto", "🫀": "coracao", "🦿": "protese", "✂": "tesoura", "🧵": "fio", "🔴": "#c93636", "🟠": "#e07b20", "🟡": "#d9a400"};
function svg(n, cls) {
  var d = n.charAt(0) === '#' ? DOT(n) : P[n]; if (!d) return '';
  return '<svg class="' + (cls || 'sot-ic') + '" viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.15em;flex:none">' + d + '</svg>';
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
// títulos de seção que ganham ícone de ortopedia (Condutas, Exame…)
var TITULOS = { 'Região acometida': 'osso', 'Solicitações e medicação': 'pilula', 'Visto · resultado dos exames': 'raiox', 'Realizado · procedimentos no PS': 'gesso',
  'Cuidados de coluna': 'coluna', 'Discussão e assinatura': 'caneta', 'Material externo (FK, fixador, tração)': 'fixador', 'Ferida operatória': 'curativo', 'Ferimentos': 'curativo' };
function titulos(no) {
  if (!no.querySelectorAll) return;
  var L = [].slice.call(no.querySelectorAll('h2,h3')); if (/^H[23]$/.test(no.nodeName)) L.push(no);
  L.forEach(function (h) {
    if (h.querySelector('.sot-ic')) return;
    var t = (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild.nodeValue : h.textContent).trim(), n = TITULOS[t];
    if (n) h.insertAdjacentHTML('afterbegin', svg(n) + ' ');
  });
}
function trocar(no) {
  if (!no) return;
  if (no.nodeType === 3) { trocarTexto(no); return; }
  if (no.nodeType !== 1 || PULA[no.nodeName]) return;
  titulos(no);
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
var CSS = '.sot-ic .a,.ico .a{stroke:var(--acc,var(--accent,#1f6fce))}.sot-ic .af,.ico .af{fill:var(--acc,var(--accent,#1f6fce));stroke:none}'
  + 'html.escuro .sot-ic .a,html.escuro .ico .a{stroke:var(--acc,#5aa2ff)}html.escuro .sot-ic .af,html.escuro .ico .af{fill:var(--acc,#5aa2ff)}'
  + ':is(.primary,.pri,.btn.pri,.sb-copiar,.btn-pri,[aria-pressed="true"].chip,.on.primary,.tabs .on,.p) :is(.sot-ic,.ico) :is(.a,.af){stroke:currentColor}'
  + ':is(.primary,.pri,.btn.pri,.sb-copiar,.btn-pri,[aria-pressed="true"].chip,.tabs .on,.p) :is(.sot-ic,.ico) .af{fill:currentColor}'
  + '.top :is(.sot-ic,.ico) .a{stroke:#8cc0ff}.top :is(.sot-ic,.ico) .af{fill:#8cc0ff}';
if (typeof document !== 'undefined') { var st0 = document.createElement('style'); st0.textContent = CSS; (document.head || document.documentElement).appendChild(st0); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar(); }
G.SOTICONES = { svg: svg, trocar: trocar, EMOJI: EMOJI, NOMES: Object.keys(P) };
})(typeof window !== 'undefined' ? window : globalThis);
