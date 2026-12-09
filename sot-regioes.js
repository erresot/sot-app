/* SOT — REGIÕES DO CORPO (v92): nome, gênero, lado, segmento e como cada programa chama cada região. Num lugar só.
   Antes: Condutas (REG), Anamnese (REG_L/REG_M), motor da ficha (REGS/LAT + tabelas de tradução) e Montar evolução (FEM/REGN)
   tinham cada um a sua lista. Exame, Pós-op e Descrição cirúrgica têm regiões mais finas (3D, ADM) e usam as traduções daqui.
   Região nova: pôr AQUI (o teste t_red89 confere que existe nos programas).
   C   = regiões das Condutas (a chave "oficial"), na ORDEM de reconhecimento no texto:
         k, n (como sai no texto das Condutas), g ('m'/'f'), seg (MMSS/MMII/COLUNA), lat (tem lado), e (chave no Exame), re (reconhecer no texto), enf (nome no Montar evolução, se diferente)
   AN_L / AN_M = regiões da Anamnese (com lado / sem lado), como estavam lá: [chave, nome, feminino]; ANc / ANe = tradução Anamnese → Condutas / Exame. */
(function (G) {
'use strict';
var C = [
  { k: 'cervical', n: 'COLUNA CERVICAL', g: 'f', seg: 'COLUNA', lat: false, re: /COLUNA CERVICAL|\bCERVICAL\b/ },
  { k: 'toracica', n: 'COLUNA TORÁCICA', g: 'f', seg: 'COLUNA', lat: false, re: /COLUNA TORACICA|\bTORACICA\b/ },
  { k: 'lombar', n: 'COLUNA LOMBAR', g: 'f', seg: 'COLUNA', lat: false, re: /COLUNA LOMBAR|\bLOMBAR\b/ },
  { k: 'pelve', n: 'BACIA', g: 'f', seg: 'MMII', lat: false, e: 'bacia', enf: 'pelve', re: /\bBACIA\b|\bPELVE\b/ },
  { k: 'ombro', n: 'OMBRO', g: 'm', seg: 'MMSS', lat: true, re: /\bOMBRO\b|CLAVICULA|ESCAPULA|HILL[\s-]*SACHS/ },
  { k: 'braco', n: 'BRAÇO', g: 'm', seg: 'MMSS', lat: true, re: /\bBRACO\b|\bUMERO\b(?! PROXIMAL| DISTAL)/ },
  { k: 'cotovelo', n: 'COTOVELO', g: 'm', seg: 'MMSS', lat: true, re: /\bCOTOVELO\b/ },
  { k: 'antebraco', n: 'ANTEBRAÇO', g: 'm', seg: 'MMSS', lat: true, re: /\bANTEBRACO\b/ },
  { k: 'punho', n: 'PUNHO', g: 'm', seg: 'MMSS', lat: true, re: /\bPUNHO\b|RADIO DISTAL/ },
  { k: 'mao', n: 'MÃO', g: 'f', seg: 'MMSS', lat: true, re: /\bMAO\b|\bDEDOS? DA MAO\b|METACARP|FALANGE/ },
  { k: 'quadril', n: 'QUADRIL', g: 'm', seg: 'MMII', lat: true, re: /\bQUADRIL\b|FEMUR PROXIMAL|COLO DO FEMUR|TRANSTROCANT|PROXIMAL DO FEMUR|PIPKIN/ },
  { k: 'coxa', n: 'COXA', g: 'f', seg: 'MMII', lat: true, re: /\bCOXA\b|DIAFISE DO FEMUR/ },
  { k: 'joelho', n: 'JOELHO', g: 'm', seg: 'MMII', lat: true, re: /\bJOELHO\b|\bPATELA\b|PLATO TIBIAL/ },
  { k: 'perna', n: 'PERNA', g: 'f', seg: 'MMII', lat: true, re: /\bPERNA\b|DIAFISE DA TIBIA/ },
  { k: 'tornozelo', n: 'TORNOZELO', g: 'm', seg: 'MMII', lat: true, re: /\bTORNOZELO\b|MALEOL/ },
  { k: 'pe', n: 'PÉ', g: 'm', seg: 'MMII', lat: true, e: 'pe_medio', re: /\bPES?\b|\bHALUX\b|CALCANEO|METATARS|CUBOIDE|CUNEIFORME/ }
];
var POR = {}; C.forEach(function (r) { POR[r.k] = r; });
// Anamnese (igual à lista que estava na anamnese.html)
var AN_L = [['ombro', 'ombro', 0], ['clavicula', 'clavícula', 1], ['escapula', 'escápula', 1], ['braco', 'braço', 0], ['cotovelo', 'cotovelo', 0], ['antebraco', 'antebraço', 0], ['punho', 'punho', 0], ['mao', 'mão', 1], ['dedosmao', 'dedos da mão', 1],
  ['quadril', 'quadril', 0], ['coxa', 'coxa', 1], ['joelho', 'joelho', 0], ['perna', 'perna', 1], ['tornozelo', 'tornozelo', 0], ['pe', 'pé', 0], ['halux', 'hálux', 0], ['dedospe', 'dedos do pé', 0]];
var AN_M = [['cranio', 'crânio'], ['face', 'face'], ['cerv', 'coluna cervical'], ['torac', 'coluna torácica'], ['lomb', 'coluna lombar'], ['sacro', 'sacro / cóccix'], ['pelve', 'pelve'], ['torax', 'tórax'], ['abd', 'abdome']];
// Anamnese → Condutas e → Exame (sacro/cóccix → pelve/bacia, decidido 27/11)
var ANc = { clavicula: 'ombro', escapula: 'ombro', dedosmao: 'mao', halux: 'pe', dedospe: 'pe', cerv: 'cervical', torac: 'toracica', lomb: 'lombar', sacro: 'pelve' };
var ANe = { clavicula: 'clavicula', escapula: 'escapula', halux: 'pe_ante', dedospe: 'pe_ante', sacro: 'bacia' };
function mapas() {
  var an2c = {}, an2e = {}, c2e = {};
  AN_L.concat(AN_M).forEach(function (a) {
    var k = a[0], c = ANc[k] || (POR[k] ? k : null); if (!c) return;   // crânio, face, tórax, abdome: sem região nas Condutas
    an2c[k] = c; an2e[k] = ANe[k] || POR[c].e || c;
  });
  C.forEach(function (r) { if (r.e) c2e[r.k] = r.e; });
  return { an2c: an2c, an2e: an2e, c2e: c2e };
}
// dados da região para as Condutas: {n, g, seg, lat}
function cd(k) { var r = POR[k]; return { n: r.n, g: r.g, seg: r.seg, lat: r.lat }; }
// nome em letras normais com o lado ("mão esquerda", "pé direito"); onde = 'enf' usa o nome do Montar evolução
function nome(k, side, onde) {
  var r = POR[k]; if (!r) return k;
  var n = (onde === 'enf' && r.enf) || r.n.toLowerCase();
  if (side !== 'D' && side !== 'E') return n;
  var f = r.g === 'f';
  return n + (side === 'D' ? (f ? ' direita' : ' direito') : (f ? ' esquerda' : ' esquerdo'));
}
G.SOTREG = { C: C, POR: POR, AN_L: AN_L, AN_M: AN_M, mapas: mapas, cd: cd, nome: nome };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTREG;
})(typeof window !== 'undefined' ? window : globalThis);
