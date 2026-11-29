/* SOT — MECANISMO DO TRAUMA (v92): a lista da Anamnese e o reconhecimento no texto, num lugar só.
   Antes: a Anamnese tinha a lista (MECH) e o motor da ficha só reconhecia "QUEDA…/ACIDENTE DE…/ATROPELAMENTO…" — perdia
   "acidente motociclístico", "esmagamento", "ferimento por arma de fogo", "mordedura" que a própria Anamnese escreve.
   O Novo Paciente tem outra lista (rótulos curtos da linha do internograma) e o Evoluir só pergunta "isto é um evento?": ficam lá.
   SOTMEC.LISTA (frases da Anamnese) · SOTMEC.achar(texto) → o mecanismo como está escrito no texto, ou '' */
(function (G) {
'use strict';
var LISTA = ['queda da própria altura', 'queda de altura', 'acidente motociclístico', 'acidente automobilístico', 'atropelamento', 'acidente de bicicleta', 'trauma esportivo', 'acidente de trabalho', 'agressão física', 'esmagamento', 'ferimento por arma de fogo', 'ferimento por arma branca', 'mordedura'];
var B = G.SOTBASE || require('./sot-base.js');
var GERAL = /\b(QUEDA DA PROPRIA ALTURA|QUEDA DE [A-Z ]{3,30}?|ACIDENTE (?:DE|COM) [A-Z ]{3,30}?|ATROPELAMENTO|AGRESSAO|ENTORSE|TRAUMA (?:DIRETO|TORCIONAL)|COLISAO [A-Z ]{3,30}?)(?=[,.;]|\s+(?:HA|EM|NO|NA|DIA|EVOLUINDO|COM)\b|$)/;
var POR_TAM = LISTA.map(function (x) { return B.A(x); }).sort(function (a, b) { return b.length - a.length; });
function achar(texto) {
  var u = B.A(texto), ini = -1, tam = 0;
  POR_TAM.forEach(function (x) { var re = new RegExp('\\b' + x + '\\b'), m = u.match(re); if (m && (ini < 0 || m.index < ini)) { ini = m.index; tam = x.length; } });
  var g = u.match(GERAL); if (g && (ini < 0 || g.index < ini)) { ini = u.indexOf(g[1], g.index); tam = g[1].length; }
  return ini < 0 ? '' : String(texto).slice(ini, ini + tam).toUpperCase();
}
G.SOTMEC = { LISTA: LISTA, achar: achar };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTMEC;
})(typeof window !== 'undefined' ? window : globalThis);
