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
// v99 (30/11): linhas especiais da conduta, entendidas igual por todos (ficha, Atendimento, Novo Paciente, AMB Internação):
// subCd → subtítulo por região ("CONDUTA COLUNA", "CONDUTA FÊMUR", "CONDUTA ÚMERO DIREITO"); residente → "R1 NOME" / "R1 X + R2 Y" (vai antes do ASS)
var RE_SUBCD = /^\s*(?:[-–—•·]\s+)?(?:CONDUTA|CD)\s+(?:(?:DE|DO|DA|DOS|DAS)\s+)?(?:COLUNA|CERVICAL|TORACICA|TORACOLOMBAR|LOMBAR|SACR\w*|COCCIX|BACIA|PELVE|ACETABULO|QUADRIL|FEMUR|COXA|JOELHO|PATELA|PLATO|TIBIA|FIBULA|PERNA|PILAO|TORNOZELO|MALEOLO|PES?|CALCANEO|TALUS|HALUX|OMBRO|CLAVICULA|ESCAPULA|UMERO|BRACO|COTOVELO|OLECRANO|RADIO|ULNA|ANTEBRACO|PUNHO|ESCAFOIDE|MAOS?|DEDOS?|POLEGAR|METACARP\w*|METATARS\w*|FALANGE\w*|MMSS|MMII|MSD|MSE|MID|MIE|MEMBRO\b[^:]{0,20})\b[A-Z /\-]{0,30}:?\s*$/;
var RE_RES = /^\s*(?:[-–—•·]\s+)?R[1-6]\s*[:\-]?\s+[A-Z]/;
function subCd(l) { return RE_SUBCD.test(A(l)) && String(l).trim().length <= 50; }
function residente(l) { return RE_RES.test(A(l)) && String(l).trim().length <= 60; }
G.SOTBASE = { semAcento: semAcento, A: A, low: low, esc: esc, juntarPorId: juntarPorId, subCd: subCd, residente: residente };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTBASE;
})(typeof window !== 'undefined' ? window : globalThis);
