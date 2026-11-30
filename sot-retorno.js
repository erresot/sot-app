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
function amb(x) { return String(x || '').toUpperCase().replace(/^\s*(?:AMBULAT[OÓ]RIO\s+)?(?:DE\s+)?(?:ORTOPEDIA\s*)?(?:-\s*)?/, '').trim(); }
/* o.dia 1–5 (2ª–6ª) · o.em prazo (número ou texto) + o.un ('DIAS'|'SEMANAS') · o.prazo: exige o prazo quando não há dia (lacuna)
   o.fora (fora do dia do assistente) · o.amb · o.data 'dd/mm/aaaa' · o.comData (padrão: sim) · o.para [...] · o.apos ("APÓS ALTA, ") */
function linha(o) {
  o = o || {};
  var t = (o.apos ? 'APÓS ALTA, ' : '') + 'RETORNO', d = +o.dia || 0, un = o.un || 'DIAS';
  if (o.em) t += ' EM ' + o.em + ' ' + (String(o.em) === '1' ? un.slice(0, -1) : un);
  else if (!d && o.prazo) t += ' EM ' + LACUNA + ' ' + un;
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
/* lê uma linha de retorno já escrita (qualquer um dos jeitos antigos) para poder reescrevê-la no padrão */
var DIAS_EXT = { SEGUNDA: 1, TERCA: 2, QUARTA: 3, QUINTA: 4, SEXTA: 5 };
function ler(l) {
  var u = A(l); if (!/\bRETORNO\b/.test(u)) return null;
  var o = { dia: 0, em: '', un: 'DIAS', amb: '', data: '', para: [], apos: /APOS (A )?ALTA/.test(u) };
  var m = u.match(/\bAS\s+([2-6])[ªA]?\s*(?:-\s*)?FEIRAS?\b/) || u.match(/\b([2-6])[ªA]\s*(?:-\s*)?FEIRAS?\b/); if (m) o.dia = +m[1] - 1;
  if (!o.dia) { m = u.match(/\b(SEGUNDA|TERCA|QUARTA|QUINTA|SEXTA)S?(?:\s*-?\s*FEIRAS?)?\b/); if (m) o.dia = DIAS_EXT[m[1]]; }
  m = u.match(/\bEM\s+(\d{1,3})\s+(DIAS?|SEMANAS?|MES(?:ES)?)\b/); if (m) { o.em = m[1]; o.un = /SEMANA/.test(m[2]) ? 'SEMANAS' : /MES/.test(m[2]) ? 'MESES' : 'DIAS'; }
  m = u.match(/AMBULATORIO\s+(?:DE\s+)?(?:ORTOPEDIA\s*)?(?:-\s*)?([A-Z ]+?)(?=\s+(?:EM|AS|PARA|COM|\()|\s*$|[.,;])/);
  if (m) { var x = m[1].trim(); var k = AMBS.filter(function (a) { return a && A(a) === x; })[0]; o.amb = k || (x && x !== 'ORTOPEDIA' ? x : ''); }
  m = u.match(/\((\d{1,2}\/\d{1,2}\/\d{2,4})\)/); if (m) o.data = m[1];
  m = u.match(/\bPARA\s+(.+?)\s*\.?$/); if (m) o.para = m[1].split(/\s*\+\s*|\s*,\s*|\s+E\s+(?=[A-Z])/).map(function (x) { return x.trim(); }).filter(Boolean)
    .map(function (x) { var k = PARA.filter(function (p) { return A(p) === x; })[0]; return k || x.replace(/^RX\s+(DE\s+)?CONTROLE$/, 'RADIOGRAFIA DE CONTROLE').replace(/^CURATIVO$/, 'TROCA DE CURATIVO'); });
  return o;
}
G.SOTRETORNO = { AMBS: AMBS, PARA: PARA, ORD: ORD, linha: linha, ordenar: ordenar, amb: amb, ler: ler };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTRETORNO;
})(typeof window !== 'undefined' ? window : globalThis);
