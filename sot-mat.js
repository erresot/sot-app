/* SOT — MATERIAL EXTERNO NO EXAME FÍSICO (v90): FK, fixadores, Ilizarov, trações. Num lugar só.
   Usado pelo Montar evolução de enfermaria (Evoluir), pelo Exame físico do PS (hub/exame.html) e pelo molde do Ambulatório. Não copiar.
   Decisões de 28/11 (protótipo v2 aprovado):
   - Materiais: FK · Fixador externo · Fixador externo circular · Ilizarov · Fixador de Colles · Fixador de Suzuki · Tração esquelética · Tração cutânea.
   - Transarticular de dois jeitos: "TRANSARTICULAR DE JOELHO ESQUERDO" ou "TRANSARTICULAR COXA ESQUERDA > PERNA ESQUERDA".
   - Tração: sem peso e sem "férula de Braun".
   - Estado e pertuitos: as frases que o Evoluir já usa.
   Um material = objeto m = { tipo, onde, trans: ''|'art'|'de', art, de, para, fio, est: [escolha por grupo], pert }.
   SOTMAT.texto(m) → frase em letras normais (quem usa põe em maiúsculas).
   SOTMAT.linha(m, onde) → "ONDE: FRASE" em maiúsculas.
   SOTMAT.chips(m, i, ondeSug) → HTML dos botões (class "mt-chip", data-mt / data-v / data-i); SOTMAT.tocar(m, dataset) aplica o toque. */
(function (G) {
'use strict';
const TIPOS = [
  { k: 'fk', t: 'FK', nome: 'FK', est: 'fk' },
  { k: 'fe', t: 'Fixador externo', nome: 'fixador externo', est: 'fix', trans: 1 },
  { k: 'fec', t: 'Fixador externo circular', nome: 'fixador externo circular', est: 'fix', trans: 1 },
  { k: 'iliz', t: 'Ilizarov', nome: 'Ilizarov', est: 'fix' },
  { k: 'colles', t: 'Fixador de Colles', nome: 'fixador de Colles', est: 'fix' },
  { k: 'suzuki', t: 'Fixador de Suzuki', nome: 'fixador de Suzuki', est: 'fix' },
  { k: 'tesq', t: 'Tração esquelética', nome: 'tração esquelética', est: 'fio', fio: 1 },
  { k: 'tcut', t: 'Tração cutânea', nome: 'tração cutânea', est: 'cut', semPert: 1 }
];
const EST = {   // cada grupo: uma escolha só
  fk: [['normoposicionados e firmes', 'normoposicionados e frouxos', 'mal posicionados e firmes', 'mal posicionados e frouxos']],
  fix: [['estável', 'instável'], ['com conexões firmes', 'com conexões frouxas']],
  fio: [['fio firme', 'fio frouxo']],
  cut: [['bem posicionada', 'mal posicionada'], ['sem lesões de pele', 'com lesões de pele']]
};
const FIO = ['transtibial', 'transcalcânea', 'supracondiliana femoral'];
const PERT = ['sem saída de secreção ativa ou passiva em seus pertuitos', 'com saída de secreção serosa em seus pertuitos', 'com saída de secreção sero-hemática em seus pertuitos', 'com saída de secreção purulenta em seus pertuitos', 'com hiperemia em seus pertuitos'];
const PERT_T = ['sem secreção', 'serosa', 'sero-hemática', 'purulenta', 'hiperemia'];
const tipo = k => TIPOS.find(t => t.k === k) || null;
const novo = k => ({ tipo: k || '', onde: '', trans: '', art: '', de: '', para: '', fio: '', est: [], pert: '' });
const tx = s => String(s == null ? '' : s).trim();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function texto(m) {
  const T = m && tipo(m.tipo); if (!T) return '';
  let s = T.nome;
  if (T.trans && m.trans === 'art' && tx(m.art)) s += ' transarticular de ' + tx(m.art);
  else if (T.trans && m.trans === 'de' && tx(m.de) && tx(m.para)) s += ' transarticular ' + tx(m.de) + ' > ' + tx(m.para);
  else if (T.trans && m.trans) s += ' transarticular';
  if (T.fio && m.fio) s += ' ' + m.fio;
  const est = (m.est || []).filter(Boolean);
  if (est.length) s += (T.est === 'fix' || T.est === 'fk' || T.est === 'cut' ? ' ' : ', ') + est.join(', ');
  if (!T.semPert && m.pert) s += ', ' + m.pert;
  return s;
}
function linha(m, onde) {
  const t = texto(m); if (!t) return '';
  const o = tx(m.onde) || tx(onde);   // m.onde (escrito no material) vale mais que o segmento do exame
  return ((o ? o + ': ' : '') + t).toUpperCase();
}
function bt(campo, v, txt, on, i) {
  return '<button type="button" class="mt-chip" data-mt="' + campo + '" data-v="' + esc(v) + '" data-i="' + i + '" aria-pressed="' + !!on + '">' + esc(txt) + '</button>';
}
function g(rot, corpo) { return '<div class="mt-g"><span class="mt-k">' + esc(rot) + '</span><span class="mt-c">' + corpo + '</span></div>'; }
function chips(m, i, ondeSug) {   // ondeSug: o segmento do exame (vale se "Onde" ficar vazio)
  i = i || 0;
  let h = g('Qual', TIPOS.map(T => bt('tipo', T.k, T.t, m.tipo === T.k, i)).join(''));
  const T = tipo(m.tipo); if (!T) return h;
  h += g('Onde', '<input class="mt-in" data-mti="onde" data-i="' + i + '" value="' + esc(m.onde) + '" placeholder="' + esc(ondeSug || 'ex.: membro inferior esquerdo') + '">');
  if (T.trans) {
    h += g('Transarticular', [['', 'Não'], ['art', 'De articulação'], ['de', 'De → para']].map(o => bt('trans', o[0], o[1], (m.trans || '') === o[0], i)).join(''));
    if (m.trans === 'art') h += g('Articulação', '<input class="mt-in" data-mti="art" data-i="' + i + '" value="' + esc(m.art) + '" placeholder="ex.: joelho esquerdo">');
    if (m.trans === 'de') h += g('De → para', '<input class="mt-in" data-mti="de" data-i="' + i + '" value="' + esc(m.de) + '" placeholder="ex.: coxa esquerda"><input class="mt-in" data-mti="para" data-i="' + i + '" value="' + esc(m.para) + '" placeholder="ex.: perna esquerda">');
  }
  if (T.fio) h += g('Fio', FIO.map(f => bt('fio', f, f[0].toUpperCase() + f.slice(1), m.fio === f, i)).join(''));
  EST[T.est].forEach((grp, gi) => { h += g(gi ? '' : 'Estado', grp.map(f => bt('est' + gi, f, f, (m.est || [])[gi] === f, i)).join('')); });
  if (!T.semPert) h += g('Pertuitos', PERT.map((f, k) => bt('pert', f, PERT_T[k], m.pert === f, i)).join(''));
  return h;
}
function tocar(m, d) {   // d = dataset do botão (mt, v) ou do campo (mti) com .valor
  if (d.mti) { m[d.mti] = d.valor || ''; return m; }
  const c = d.mt, v = d.v || '';
  if (c === 'tipo') { const n = novo(m.tipo === v ? '' : v); n.onde = m.onde || ''; Object.keys(n).forEach(k => { m[k] = n[k]; }); }
  else if (c === 'trans' || c === 'fio' || c === 'pert') m[c] = m[c] === v ? '' : v;
  else if (/^est\d$/.test(c)) { const gi = +c.slice(3), L = (m.est || []).slice(); L[gi] = L[gi] === v ? '' : v; m.est = L; }
  return m;
}
const CSS = '.mt-g{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;margin:2px 0}.mt-k{min-width:100px;font-size:12.5px;opacity:.75;padding-top:10px}.mt-c{display:flex;flex-wrap:wrap;gap:6px;flex:1}'
  + '.mt-chip{min-height:44px;border-radius:999px;padding:4px 12px;font:inherit;font-size:13px;border:1px solid var(--line,#cfd8e3);background:var(--card,var(--surface,#fff));color:inherit;cursor:pointer}'
  + '.mt-chip[aria-pressed="true"]{background:var(--accent,#1f6fce);color:#fff;border-color:var(--accent,#1f6fce);font-weight:600}'
  + '@media(max-width:520px){.mt-k{flex-basis:100%;padding-top:2px;min-width:0}}'
  + '.mt-in{min-height:44px;font:inherit;padding:0 8px;flex:1;min-width:140px;border:1px solid var(--line,#cfd8e3);border-radius:8px;background:var(--card,var(--surface,#fff));color:inherit}';
G.SOTMAT = { TIPOS, EST, FIO, PERT, tipo, novo, texto, linha, chips, tocar, CSS };
})(typeof window !== 'undefined' ? window : globalThis);
