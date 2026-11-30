/* SOT — IMOBILIZAÇÕES (v92): nomes, por segmento, por região e quais pedem anticoagulação. Num lugar só.
   Antes ficava dentro das Condutas (PS). Usado por: Condutas (lista e regra da heparina) e pelos testes que conferem
   as imobilizações das luxações. O Evoluir tem o seu vocabulário de leitura (com abreviações: tala AP, ABP, IM, bota…)
   em sot-frases.js (SOTFRASES.IMOB) — ABREV abaixo liga as abreviações aos nomes daqui.
   SOTIMOB.IMOB {MMSS, MMII, COLUNA} · SOTIMOB.IMOB_REG {região: [...]} · SOTIMOB.TEV (membro inferior que pede heparina) · SOTIMOB.nome(txt) */
(function (G) {
'use strict';
const IMOB={
 MMSS:['TIPOIA SIMPLES','VELPEAU','TALA AXILOPALMAR','GESSO AXILOPALMAR','TALA ANTEBRAQUIOPALMAR','GESSO ANTEBRAQUIOPALMAR','GESSO PINÇA DE CONFEITEIRO','LUVA GESSADA','TALA GESSADA EM GOTEIRA ULNAR','GESSO COM INCLUSÃO DO POLEGAR (SPICA)','TALA METÁLICA','ESPARADRAPAGEM','TALA INTRINSIC PLUS'],
 MMII:['TALA SUROPODÁLICA','GESSO SUROPODÁLICO (BOTA GESSADA)','BOTA GESSADA COM SALTO','TALA INGUINOMALEOLAR','GESSO INGUINOMALEOLAR','GESSO INGUINOPODÁLICO','IMOBILIZADOR DE JOELHO','BOTA IMOBILIZADORA','ENFAIXAMENTO COMPRESSIVO','ESPARADRAPAGEM'],
 COLUNA:['COLAR PHILADELPHIA','COLETE TLSO','COLETE DE JEWETT']
};
// COMPATIBILIDADE região → o que pode aparecer (tabela do serviço, 25/11/2026). Sem região marcada: tudo, por segmento.
const IMOB_REG={
 ombro:['TIPOIA SIMPLES','VELPEAU'],
 braco:['VELPEAU','TIPOIA SIMPLES','GESSO PINÇA DE CONFEITEIRO','TALA AXILOPALMAR'],
 cotovelo:['TALA AXILOPALMAR','GESSO AXILOPALMAR','TIPOIA SIMPLES','VELPEAU'],
 antebraco:['TALA AXILOPALMAR','GESSO AXILOPALMAR','TALA ANTEBRAQUIOPALMAR','GESSO ANTEBRAQUIOPALMAR','GESSO PINÇA DE CONFEITEIRO'],
 punho:['TALA ANTEBRAQUIOPALMAR','GESSO ANTEBRAQUIOPALMAR','LUVA GESSADA','TALA AXILOPALMAR','GESSO AXILOPALMAR','GESSO COM INCLUSÃO DO POLEGAR (SPICA)'],
 mao:['LUVA GESSADA','TALA GESSADA EM GOTEIRA ULNAR','GESSO COM INCLUSÃO DO POLEGAR (SPICA)','TALA METÁLICA','ESPARADRAPAGEM','TALA ANTEBRAQUIOPALMAR','TALA INTRINSIC PLUS'],
 pelve:[], quadril:[], coxa:[],
 joelho:['IMOBILIZADOR DE JOELHO','TALA INGUINOMALEOLAR','GESSO INGUINOMALEOLAR'],
 perna:['TALA INGUINOMALEOLAR','GESSO INGUINOPODÁLICO','TALA SUROPODÁLICA','GESSO SUROPODÁLICO (BOTA GESSADA)'],
 tornozelo:['TALA SUROPODÁLICA','GESSO SUROPODÁLICO (BOTA GESSADA)','BOTA GESSADA COM SALTO','BOTA IMOBILIZADORA','ENFAIXAMENTO COMPRESSIVO'],
 pe:['TALA SUROPODÁLICA','GESSO SUROPODÁLICO (BOTA GESSADA)','BOTA IMOBILIZADORA','ESPARADRAPAGEM','ENFAIXAMENTO COMPRESSIVO'],
 cervical:['COLAR PHILADELPHIA'], toracica:['COLETE TLSO','COLETE DE JEWETT'], lombar:['COLETE TLSO','COLETE DE JEWETT']
};
// imobilizações de membro inferior que pedem anticoagulação profilática na alta (esparadrapagem e enfaixamento ficam de fora)
const IMOB_MMII_TEV=IMOB.MMII.filter(x=>!/ESPARADRAPAGEM|ENFAIXAMENTO/.test(x));
// abreviações usadas nas evoluções → nome por extenso
const ABREV = { 'TALA AP': 'TALA AXILOPALMAR', 'GESSO AP': 'GESSO AXILOPALMAR', 'TALA ABP': 'TALA ANTEBRAQUIOPALMAR', 'GESSO ABP': 'GESSO ANTEBRAQUIOPALMAR',
  'TALA IM': 'TALA INGUINOMALEOLAR', 'TALA BOTA': 'TALA SUROPODÁLICA', 'BOTA GESSADA': 'GESSO SUROPODÁLICO (BOTA GESSADA)', 'TIPOIA': 'TIPOIA SIMPLES' };
// v93: reconhecer a imobilização num texto (ficha do PS → molde do retorno). Primeiro os nomes de sempre (mesmo resultado de antes),
// depois os da lista das Condutas que antes passavam batido (luva gessada, spica, tala metálica, esparadrapagem, colar, colete…).
const ANTIGOS = 'GESSO (?:AXILOPALMAR|ANTEBRAQUIOPALMAR|LUVA(?: COM INCLUS[AÃ]O DO POLEGAR)?|SUROPOD[AÁ]LICO|INGUINOPOD[AÁ]LICO|INGUINOMALEOLAR|PELVIPOD[AÁ]LICO|TIPO SARMIENTO)|BOTA GESSADA|TALA (?:AXILOPALMAR|ANTEBRAQUIOPALMAR|LUVA|SUROPOD[AÁ]LICA|INGUINOPOD[AÁ]LICA|INGUINOMALEOLAR|BOTA|DIGITAL|DE STACK|GESSADA)|PIN[CÇ]A DE CONFEITEIRO|BOTA IMOBILIZADORA|BRACE(?: ARTICULADO)?(?: DE JOELHO)?|TIPOIA(?: AMERICANA)?|VELPEAU|IMOBILIZADOR DE (?:OMBRO|JOELHO)';
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const NOVOS = [].concat(IMOB.MMSS, IMOB.MMII, IMOB.COLUNA).filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => b.length - a.length).map(escRe).join('|');
const RE = new RegExp('\\b(' + ANTIGOS + '|' + NOVOS + ')');
function achar(txt) { return (String(txt || '').match(RE) || [])[1] || ''; }
// tipo: 'tala' · 'gesso' · 'outra' (para "cuidado com a tala / o gesso / a imobilização")
function tipo(n) { return /^TALA|PIN[CÇ]A/.test(n) ? 'tala' : /^GESSO|^BOTA GESSADA|^LUVA GESSADA/.test(n) ? 'gesso' : n ? 'outra' : ''; }
function nome(t) { const u = String(t || '').trim().toUpperCase(); return ABREV[u] || u; }
G.SOTIMOB = { IMOB: IMOB, IMOB_REG: IMOB_REG, TEV: IMOB_MMII_TEV, ABREV: ABREV, nome: nome, achar: achar, tipo: tipo, RE: RE };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTIMOB;
})(typeof window !== 'undefined' ? window : globalThis);
