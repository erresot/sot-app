/* SOT — RETORNO NO AMBULATÓRIO (v104): a linha do retorno num lugar só.
   Padrão do serviço (o das Condutas do PS, combinado em 30/11):
     RETORNO ÀS 3ª FEIRAS EM AMBULATÓRIO ORTOPEDIA GESSO (dd/mm/aaaa) PARA REAVALIAÇÃO + RADIOGRAFIA DE CONTROLE
     RETORNO EM 7 DIAS EM AMBULATÓRIO ORTOPEDIA PARA REAVALIAÇÃO
   A data entre parênteses é opcional. Usado pelas Condutas (PS), Condutas Pós-Operatórias e Evolução Ambulatorial.
   SOTRETORNO.linha(o) · AMBS · PARA (ordem do texto) · ORD (2ª…6ª) · ler(linha) → o (para trocar só a linha do retorno). */
(function (G) {
'use strict';
var AMBS = ['', 'GESSO', 'CURATIVO', 'PÉ E TORNOZELO', 'MÃO', 'OMBRO E COTOVELO', 'QUADRIL', 'JOELHO', 'COLUNA', 'PEDIÁTRICA', 'TUMOR', 'TRAUMA'];
var PARA = ['REAVALIAÇÃO', 'RADIOGRAFIA DE CONTROLE', 'AVALIAÇÃO DE PARTES MOLES', 'TROCA DE CURATIVO', 'TROCA DE IMOBILIZAÇÃO', 'RETIRADA DE IMOBILIZAÇÃO',
  'RETIRADA DE PONTOS', 'AVALIAÇÃO DE MARCHA', 'CONTROLE ÁLGICO', 'AVALIAR TOMOGRAFIA', 'AVALIAR RESSONÂNCIA', 'AVALIAR ULTRASSONOGRAFIA',
  'AVALIAR EXAMES LABORATORIAIS', 'AVALIAR RESULTADO DE PUNÇÃO', 'AVALIAR CULTURA', 'AVALIAR RESULTADO DE ANATOMOPATOLÓGICO',
  'DISCUTIR COM ASSISTENTE', 'DISCUTIR COM EQUIPE', 'DISCUTIR CONDUTA CIRÚRGICA'];
var ORD = ['', '2ª', '3ª', '4ª', '5ª', '6ª'];
var LACUNA = '___';
var A = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim(); };
/* ambulatório: "ORTOPEDIA CURATIVO", "DE CURATIVO", "curativo" → "CURATIVO" */
function amb(x) {
  var t = String(x || '').toUpperCase().replace(/^\s*(?:AMBULAT[OÓ]RIO|AMBUL\.?|AMB\.?)\s*/, '').replace(/^(?:D[EOA]\s+)?(?:ORTOPEDIA\s*)?(?:[-–]\s*)?/, '').trim();
  var k = AMBS.filter(function (a) { return a && A(a) === A(t); })[0];   // "curativo", "pe e tornozelo" → como na lista
  return k || t;
}
/* o.dia 1–5 (2ª–6ª) · o.em prazo (número ou texto) + o.un ('DIAS'|'SEMANAS') · o.prazo: exige o prazo quando não há dia (lacuna)
   o.fora (fora do dia do assistente) · o.amb · o.data 'dd/mm/aaaa' · o.comData (padrão: sim) · o.para [...] · o.apos ("APÓS ALTA, ") */
var SING = { DIAS: 'DIA', SEMANAS: 'SEMANA', MESES: 'MÊS' };
/* prazo escrito de qualquer jeito: "21", "21 dias", "3 semanas", "3s", "1 mês", "2m" → [número, unidade] */
function prazo(em, un) {
  var t = A(em); if (!t || t === '0') return null;
  var m = t.match(/(\d{1,3})\s*(DIAS?|D|SEMANAS?|SEM|S|MES(?:ES)?|M)?\b/); if (!m) return t === LACUNA ? [LACUNA, un || 'DIAS'] : null;
  var u = m[2] ? (/^D/.test(m[2]) ? 'DIAS' : /^S/.test(m[2]) ? 'SEMANAS' : 'MESES') : (un || 'DIAS');
  return [m[1], u];
}
function linha(o) {
  o = o || {};
  var t = (o.apos ? 'APÓS ALTA, ' : '') + 'RETORNO', d = +o.dia || 0, pz = prazo(o.em, o.un);
  if (pz) t += ' EM ' + pz[0] + ' ' + (pz[0] === '1' ? SING[pz[1]] : pz[1]);
  else if (!d && o.prazo) t += ' EM ' + LACUNA + ' ' + (o.un || 'DIAS');
  if (d) t += ' ÀS ' + ORD[d] + ' FEIRAS';
  if (d && o.fora) t += ' (FORA DO DIA DO ASSISTENTE)';
  var a = amb(o.amb);
  t += ' EM AMBULATÓRIO ORTOPEDIA' + (a ? ' ' + a : '');
  if (o.data && o.comData !== false) t += ' (' + o.data + ')';
  var p = ordenar(o.para || []);
  if (p.length) t += ' PARA ' + p.join(' + ');
  return t;
}
/* "PARA …" sempre na ordem do serviço (REAVALIAÇÃO primeiro); o que não está na lista fica no fim, como veio */
function ordenar(p) {
  var idx = function (y) { var u = A(y); for (var i = 0; i < PARA.length; i++) if (u === A(PARA[i]) || u.indexOf(A(PARA[i]) + ' ') === 0) return i; return 999; };
  return p.map(function (y, i) { return [y, idx(y), i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; }).map(function (x) { return x[0]; });
}
/* lê uma linha de retorno escrita de qualquer jeito (abreviações, sem acento, minúsculas, fora de ordem) para reescrevê-la no padrão.
   O que não reconhece no "PARA" fica como estava (no fim). */
var DIAS_EXT = { SEG: 1, TER: 2, QUA: 3, QUI: 4, SEX: 5 };
var SIN = [[/^(RX|RAIO\s*-?\s*X|RADIOGRAFIAS?)(\s+(DE\s+)?CONTROLE)?$/, 'RADIOGRAFIA DE CONTROLE'], [/^(TROCA\s+DE\s+|TROCAR\s+)?CURATIVOS?$/, 'TROCA DE CURATIVO'],
  [/^(RETIRADA\s+D[EOA]S?|RETIRAR|TIRAR)\s+(OS\s+)?PONTOS$/, 'RETIRADA DE PONTOS'], [/^(REAVALIACAO|REAVALIAR|AVALIACAO|REAVALIACAO CLINICA)$/, 'REAVALIAÇÃO'],
  [/^(RETIRADA\s+D[EOA]|RETIRAR|TIRAR)\s+(O\s+|A\s+)?(GESSO|TALA|IMOBILIZACAO|BOTA|ROBOFOOT)$/, 'RETIRADA DE IMOBILIZAÇÃO'], [/^(TROCA\s+D[EOA]|TROCAR)\s+(O\s+|A\s+)?(GESSO|TALA|IMOBILIZACAO)$/, 'TROCA DE IMOBILIZAÇÃO'],
  [/^(AVALIAR|VER)\s+(TC|TOMOGRAFIA)$/, 'AVALIAR TOMOGRAFIA'], [/^(AVALIAR|VER)\s+(RM|RNM|RESSONANCIA)$/, 'AVALIAR RESSONÂNCIA'], [/^(AVALIAR|VER)\s+(LABS?|EXAMES(\s+LABORATORIAIS)?)$/, 'AVALIAR EXAMES LABORATORIAIS']];
function ler(l) {
  var lU = String(l || '').toUpperCase().replace(/\bC\//g, 'COM ').replace(/\bP\//g, 'PARA ').replace(/\s+/g, ' ');
  var u = A(lU); if (!/\bRETORN[OA]\b/.test(u)) return null;
  var o = { dia: 0, em: '', un: 'DIAS', amb: '', data: '', para: [], apos: /APOS (A )?ALTA/.test(u) };
  var m = u.match(/\b([2-6])\s*[ªAO°º]?\s*-?\s*FEIRAS?\b/); if (m) o.dia = +m[1] - 1;
  if (!o.dia) { m = u.match(/\b(SEG|TER|QUA|QUI|SEX)(?:UNDA|CA|RTA|NTA|TA)?S?(?:\s*-?\s*FEIRAS?)?\b/); if (m) o.dia = DIAS_EXT[m[1]]; }
  m = u.match(/(?:^|[^\d\/])(\d{1,3})\s*(DIAS?|D|SEMANAS?|SEM|MES(?:ES)?)\b(?!\s*\/)/); if (m) { o.em = m[1]; o.un = /^D/.test(m[2]) ? 'DIAS' : /^S/.test(m[2]) ? 'SEMANAS' : 'MESES'; }
  m = u.match(/(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/); if (m) o.data = m[1];
  m = u.match(/\b(?:AMBULATORIOS?|AMBUL\.?|AMB\.?)\s+(?:D[EOA]\s+)?(?:ORTOPEDIA\s*)?(?:[-–]\s*)?([A-Z ]+?)(?=\s+(?:EM|AS|PARA|COM|NO|NA|DIA|DAQUI|ATE)\b|\s*[\(,.;]|\s+\d|\s*$)/);
  if (m) { var x = m[1].trim(); var k = AMBS.filter(function (a) { return a && (x === A(a) || x.indexOf(A(a) + ' ') === 0); })[0]; o.amb = k || (x && x !== 'ORTOPEDIA' && x.split(' ').length <= 3 ? x : ''); }
  var paras = [];
  if (/\bCOM\s+(RX|RAIO|RADIOGRAFIA)/.test(u)) paras.push('RADIOGRAFIA DE CONTROLE');
  var ip = lU.search(/\bPARA\b/);
  if (ip >= 0) lU.slice(ip + 4).replace(/[.;]\s*$/, '').split(/\s*\+\s*|\s*,\s*|\s+E\s+(?=[A-ZÀ-Ú])/).forEach(function (x) {
    x = x.trim(); if (!x) return; var n = A(x), k = PARA.filter(function (q) { return A(q) === n; })[0];
    if (!k) SIN.some(function (s) { if (s[0].test(n)) { k = s[1]; return true; } return false; });
    var v = k || x; if (paras.every(function (y) { return A(y) !== A(v); })) paras.push(v);
  });
  o.para = paras;
  return o;
}
G.SOTRETORNO = { AMBS: AMBS, PARA: PARA, ORD: ORD, linha: linha, ordenar: ordenar, amb: amb, ler: ler, prazo: prazo };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTRETORNO;
})(typeof window !== 'undefined' ? window : globalThis);
