/* SOT — BASE: funções pequenas usadas por todos os programas, num lugar só (v92).
   Antes: "tirar acento" escrito em ~30 lugares e a proteção de HTML em 16 (duas cópias não protegiam as aspas).
   SOTBASE.semAcento(s) · SOTBASE.A(s) (sem acento, MAIÚSCULAS) · SOTBASE.low(s) (sem acento, minúsculas) · SOTBASE.esc(s) (HTML).
   Datas ficam no sot-datas.js (SOTDATA). Carregar ANTES dos outros motores. */
(function (G) {
'use strict';
function semAcento(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function A(s) { return semAcento(s).toUpperCase(); }
function low(s) { return semAcento(s).toLowerCase(); }
var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ESC[c]; }); }
// junta duas listas pelo id: vale a mudança mais nova (campo em; apagar é uma mudança). Usado por moldes e mini-kanban.
function juntarPorId(a, b) {
  var M = {};
  [].concat(a || [], b || []).forEach(function (x) { if (!x || !x.id) return; var y = M[x.id]; if (!y || (x.em || 0) > (y.em || 0)) M[x.id] = x; });
  return Object.keys(M).map(function (k) { return M[k]; });
}
G.SOTBASE = { semAcento: semAcento, A: A, low: low, esc: esc, juntarPorId: juntarPorId };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTBASE;
})(typeof window !== 'undefined' ? window : globalThis);
