/* SOT — DATAS: leitura e formatação de data num lugar só (dd/mm[/aa[aa]] ⇄ aaaa-mm-dd).
   v92: + p2, hojeBR, brDe(Date) e isoDe(Date) — antes cada programa tinha a sua cópia. */
(function (G) {
'use strict';
function p2(n) { return ('0' + n).slice(-2); }
function hojeISO() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
// "13/11", "13/11/26", "13-11-2026" → aaaa-mm-dd (ano que falta = ano de referência)
function isoDeBR(s, ref) {
  var m = String(s || '').match(/(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?/); if (!m) return '';
  var y = m[3] ? (m[3].length === 2 ? '20' + m[3] : m[3]) : String(ref || hojeISO()).slice(0, 4);
  return y + '-' + p2(m[2]) + '-' + p2(m[1]);
}
function isoDe(d) { d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }   // Date → aaaa-mm-dd (dia local)
function brDe(d) { d = d || new Date(); return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear(); }   // Date → dd/mm/aaaa
function hojeBR() { return brDe(new Date()); }
function br(iso) { if (!iso) return ''; var p = String(iso).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
function brCurto(iso) { if (!iso) return ''; var p = String(iso).slice(0, 10).split('-'); return p[2] + '/' + p[1]; }
function addDia(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function diasEntre(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); }
// v100 (30/11): data escrita com traço ou ponto → com barras, para os leitores entenderem. Regra ESTRITA (conferida em 139 textos reais):
//   "9-11-2026" / "09-11-2026" (ano com 4 dígitos)  ·  "09-11-26" (dia e mês com 2 dígitos E ano 20–39)  ·  "09.11.2026" (ponto: dia e mês com 2 dígitos e ano de 4).
// Nunca: diferencial do hemograma "(1-2-48)", "(0-0-0-75)", "(1-1-10-64)"; "C5-C6", "L4-L5", "6-8 SEMANAS", "Hb 9.5", "9,5", "1.21.255"; dia > 31 ou mês > 12.
function barras(s) {
  return String(s == null ? '' : s).replace(/(^|[^\d\/.\-])(?:(\d{1,2})-(\d{1,2})-((?:19|20)\d{2})|(\d{2})-(\d{2})-([23]\d)|(\d{2})\.(\d{2})\.((?:19|20)\d{2}))(?![\d\/]|[.\-,]\d)/g, function (m, a, d1, m1, y1, d2, m2, y2, d3, m3, y3) {
    var d = d1 || d2 || d3, mo = m1 || m2 || m3, y = y1 || y2 || y3;
    if (+d < 1 || +d > 31 || +mo < 1 || +mo > 12) return m; return a + d + '/' + mo + '/' + y;
  });
}
G.SOTDATA = { barras: barras, p2: p2, hojeISO: hojeISO, hojeBR: hojeBR, isoDe: isoDe, brDe: brDe, isoDeBR: isoDeBR, br: br, brCurto: brCurto, addDia: addDia, diasEntre: diasEntre };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTDATA;
})(typeof window !== 'undefined' ? window : globalThis);
