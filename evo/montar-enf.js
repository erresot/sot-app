/* ===== v89: MONTAR EVOLUÇÃO DE ENFERMARIA (1ª evolução do internado) — dentro do Evoluir =====
   Decisões de 27/11 (protótipos v1–v4 aprovados):
   - Botão "🛏 Montar evolução de enfermaria" no cartão "1. Evolução anterior", ao lado do "Modo AMB Internação".
   - Ordem do texto: 1 cabeçalho (POI da evolução do POI colada, ou a frase do motivo da internação)
                     2 HMA · 3 AP (ficha do PS achada pelo prontuário no mini-kanban, ou colados)
                     4 NOSSA EVOLUÇÃO (motor sot-enf.js — o mesmo da Anamnese) · 5 EXAME FISICO (frases do evoluidor)
                     6 demais (radiografia, labs) · 7 conduta: no pós-op, a PROGRAMAÇÃO do POI linha por linha, com o ASS.
   - Colar a evolução do POI (cabeçalho POI + PROGRAMAÇÃO + ASS, sem HMA/exame) → o app reconhece e oferece montar com ela.
   - O ASS do POI costuma ser o dono do paciente → vai ao app como sugestão (evo-dono).
   - Nada muda no "Analisar texto": o texto montado vai para a caixa e segue analisar → revisar → salvar. */
(function () {
'use strict';
if (typeof SOTENF === 'undefined') return;
const $e = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const UP = s => String(s || '').toUpperCase();
const st = { e: SOTENF.ENF_EMPTY(), sexo: '', cab: '', poi: '', prog: '', ass: '', hma: '', ap: '', demais: '', conduta: '', seg: '', ef: [], mat: [] };
const EF_GRUPOS = ['Curativo', 'Ferida operatória', 'Pontos', 'Sinais flogísticos', 'Dreno', 'Edema', 'Mobilidade dos dedos', 'Perfusão', 'Neurovascular (curto)'];
/* v90: opções de exame pela cirurgia/diagnóstico — só mostra grupos a mais (nada vem marcado) e já abre o material externo certo */
const EF_CIR = [
  [/ARTROPLASTIA|PR[OÓ]TESE/, ['Dreno de Portovac']],
  [/ENXERTO/, ['Enxerto']], [/RETALHO/, ['Retalho']],
  [/F[EÊ]MUR|QUADRIL|ACET[AÁ]BULO|JOELHO|PATELA|T[IÍ]BIA|F[IÍ]BULA|TORNOZELO|MAL[EÉ]OLO|CALC[AÂ]NEO|T[AÁ]LUS|\bP[EÉ]\b|PERNA|COXA|PLAT[OÔ]|PIL[AÃ]O/, ['Panturrilhas', 'Pulsos']],
  [/COLUNA|CERVICAL|TOR[AÁ]CICA|LOMBAR|VERTEBR|ARTRODESE/, ['Sensibilidade', 'Motricidade']],
  [/IMOBILIZA|GESSO|TALA/, ['Imobilização (estado)']]
];
const MAT_CIR = [[/ILIZAROV/, 'iliz'], [/FIXADOR (EXTERNO )?CIRCULAR/, 'fec'], [/FIXADOR DE COLLES|\bCOLLES\b.*FIXADOR/, 'colles'], [/SUZUKI/, 'suzuki'], [/FIXADOR|FIXA[ÇC][AÃ]O EXTERNA/, 'fe'], [/KIRSCHNER|\bFK\b|FIOS? PERCUT|PINAGEM/, 'fk'], [/TRA[ÇC][AÃ]O ESQUEL/, 'tesq'], [/TRA[ÇC][AÃ]O CUT/, 'tcut']];
function ctxCir() { return UP(String(st.e.eproc || '') + ' ' + String(st.e.diag || '') + ' ' + String(st.seg || '') + ' ' + String(st.poi || '')).normalize('NFC'); }
function gruposCir() { const u = ctxCir(), o = []; EF_CIR.forEach(r => { if (r[0].test(u)) r[1].forEach(g => { if (EF_GRUPOS.indexOf(g) < 0 && o.indexOf(g) < 0) o.push(g); }); }); return o; }
function materialCir() { const u = UP(String(st.e.eproc || '') + ' ' + String(st.poi || '')); const r = MAT_CIR.find(x => x[0].test(u)); return r ? r[1] : ''; }
const FEM = { mao: 1, pelve: 1, clavicula: 1, escapula: 1, perna: 1, coxa: 1, cervical: 1, toracica: 1, lombar: 1 };   // região feminina: "mão esquerda"
const REGN = { pe: 'pé', mao: 'mão', cervical: 'coluna cervical', toracica: 'coluna torácica', lombar: 'coluna lombar', antebraco: 'antebraço', braco: 'braço', pelve: 'pelve', clavicula: 'clavícula', escapula: 'escápula' };

/* ---- reconhecer a evolução do POI colada ---- */
function lerPOI(txt) {
  const L = String(txt || '').replace(/\r/g, '').split('\n'), i0 = L.findIndex(l => l.trim());
  if (i0 < 0 || !/^\s*POI\b/i.test(L[i0])) return null;
  const u = UP(txt);
  if (!/PROGRAMA[ÇC][ÃA]O/.test(u) || /(^|\n)\s*(#\s*)?HMA\b|EXAME F[IÍ]SICO/.test(u)) return null;
  const ip = L.findIndex(l => /^\s*PROGRAMA[ÇC][ÃA]O/i.test(l));
  const prog = L.slice(ip).join('\n').trim();
  const assL = L.slice(ip).reverse().find(l => /^\s*ASS\b/i.test(l)) || '';
  const ass = assL.replace(/^\s*ASS(INATURA)?\.?\s*:?\s*(DRA?\.?\s*)?/i, '').trim();
  return { cab: L[i0].trim(), prog, ass };
}

/* ---- dados do paciente (internograma) ---- */
function igDados() {
  const ig = (typeof VISIT !== 'undefined' && VISIT && VISIT.ig) || {};
  const segs = String(ig.dx || '').split(/\s*·\s*/).filter(Boolean);
  const naoPO = segs.find(s => !/^\s*\d+\s*º?\s*PO\b/i.test(s) && !/^\s*POI\b/i.test(s)) || '';
  const diag = naoPO.replace(/^\s*\d+\s*d\s+/i, '').replace(/\s*\(?\d{1,2}\/\d{1,2}(\/\d{2,4})?\)?\s*$/, '').trim();
  const po = ig.po || null;
  return { reg: ig.reg || '', diag: diag.toLowerCase(), proc: po && po.proc ? po.proc.replace(/^\s*de\s+/i, '').toLowerCase() : '', poN: po ? po.n : null, dih: ig.dih, ass: ig.ass || '', dono: ig.dono || '' };
}

/* ---- ficha do PS pelo prontuário (mini-kanban) → HMA, AP e radiografia, como o molde do Atendimento ---- */
function daFichaPS(reg) {
  try {
    if (!reg || typeof SOTKANBAN === 'undefined' || typeof SOTFICHA === 'undefined') return null;
    const F = SOTKANBAN.fichasDoReg(reg)[0]; if (!F || !F.texto) return null;
    const d = (F.ps || F.em) ? new Date(F.ps || F.em) : null, dPS = d ? ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear() : '';   // v90: data do atendimento no PS (quando a ficha foi copiada)
    const ficha = SOTFICHA.ler(F.texto), m = SOTFICHA.molde(ficha, { tipo: 'enf', hoje: dPS }), B = m.split(/\n---\n/);
    const hma = (B.find(b => /^HMA\b/.test(b)) || '').trim();
    const ap = (B.find(b => /^(CMB|MUC|ALERGIAS)\b/m.test(b) && !/^HMA\b/.test(b)) || '').trim();
    const rx = (B.find(b => /^RADIOGRAFIA\b/.test(b)) || '').trim();
    return { hma, ap, rx, em: F.em };
  } catch (e) { return null; }
}

/* ---- texto ---- */
function nossa() {   // só o parágrafo da evolução (sem a frase do motivo: ela vira o cabeçalho)
  const e = Object.assign({}, st.e, { sit: '', diag: '', eproc: '', n: '' });
  return UP(SOTENF.texto(e, { topo: st.seg.toLowerCase(), sexo: st.sexo }));
}
function cabecalho() {
  if (st.e.sit === 'po' && st.poi) return st.poi;
  const e = Object.assign(SOTENF.ENF_EMPTY(), { sit: st.e.sit, diag: st.e.diag, eproc: st.e.eproc, n: st.e.n });
  return UP(SOTENF.texto(e, { sexo: st.sexo })).trim();
}
function exame() {
  const f = st.ef.filter(Boolean);
  const mat = (typeof SOTMAT !== 'undefined' ? st.mat.map(m => SOTMAT.linha(m, st.seg)).filter(Boolean) : []);   // v90: material externo, uma linha cada
  if (!st.seg.trim() && !f.length && !mat.length) return '';
  const L = []; if (f.length || !mat.length) L.push(UP(st.seg.trim() || 'SEGMENTO') + ': ' + UP(f.join(', ')));
  return 'EXAME FISICO\n' + L.concat(mat).join('\n');
}
function montarTexto() {
  const blocos = [];
  const cab = cabecalho(); if (cab) blocos.push(cab);
  if (st.hma.trim()) blocos.push(st.hma.trim());
  if (st.ap.trim()) blocos.push(st.ap.trim());
  const n = nossa(), ef = exame();
  if (n || ef) blocos.push([n, ef].filter(Boolean).join('\n\n'));
  if (st.demais.trim()) blocos.push(st.demais.trim());
  const cd = st.e.sit === 'po' ? st.prog.trim() : st.conduta.trim();
  if (cd) blocos.push(cd);
  return blocos.join('\n---\n');
}

/* ---- tela ---- */
function chipsGrupo(k, lista, multi) {
  const v = st.e[k];
  return '<div class="me-g"><span class="me-k">' + esc(lista.t) + '</span><span class="me-c">' + lista.o.map(o => {
    const on = multi ? (v || []).indexOf(o[0]) >= 0 : v === o[0];
    return '<button type="button" class="me-chip" data-k="' + k + '" data-v="' + esc(o[0]) + '"' + (multi ? ' data-m="1"' : '') + ' aria-pressed="' + on + '">' + esc(o[1]) + '</button>';
  }).join('') + '</span></div>';
}
const GR = [['decub', 'Posição'], ['diur', 'Diurese'], ['evac', 'Evacuação'], ['consc', 'Consciência'], ['resp', 'Respiração'], ['sono', 'Sono'], ['dieta', 'Dieta'], ['hd', 'Hemodinâmica'], ['perf', 'Perfusão'], ['cur', 'Curativo'], ['dorT', 'Dor · evolução'], ['dorI', 'Dor · intensidade'], ['dorF', 'Dor · piora à', 1], ['ctrl', 'Controles', 1], ['fecha', 'Fechamento', 1]];
function grupoEF(nome) {
  const g = (typeof BUILTIN !== 'undefined' ? BUILTIN : []).find(x => x[0] === nome); if (!g || !Array.isArray(g[1])) return '';
  return '<div class="me-g"><span class="me-k">' + esc(nome.replace(/ \(curto\)$/, '')) + '</span><span class="me-c">' + g[1].map(f => '<button type="button" class="me-chip" data-ef="' + esc(f) + '" aria-pressed="' + (st.ef.indexOf(f) >= 0) + '">' + esc(f) + '</button>').join('') + '</span></div>';
}
function desenhar() {
  const box = $e('enfBox'); if (!box) return;
  const S0 = SOTENF.E;
  let h = '<div class="row" style="margin-bottom:8px"><strong>Montar evolução de enfermaria</strong><span class="spacer"></span><button id="enfFechar" class="small">Fechar</button></div>';
  h += '<p class="note" style="margin:0 0 8px">1ª evolução do internado. Cada parte vem de um lugar; o que é nosso (evolução e exame) é por toques. No fim, o texto vai para a caixa e segue <b>Analisar → revisar → salvar</b>.</p>';
  // 1 motivo
  h += '<div class="me-sec"><b>1 · Motivo da internação</b><div class="me-c">' + [['po', 'Pós-operatório'], ['pre', 'Pré-operatório'], ['cons', 'Conservador'], ['', 'Outro motivo']].map(o => '<button type="button" class="me-chip" data-sit="' + o[0] + '" aria-pressed="' + (st.e.sit === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  if (st.e.sit === 'po' && st.poi) h += '<div class="me-ok">✓ Cabeçalho e programação da evolução do POI colada' + (st.ass ? ' · ASS ' + esc(st.ass) : '') + '</div>';
  else h += '<div class="me-l"><label>Procedimento <input id="meProc" value="' + esc(st.e.eproc) + '" placeholder="ex.: osteossíntese de fêmur proximal direito"></label><label>Diagnóstico <input id="meDiag" value="' + esc(st.e.diag) + '" placeholder="ex.: fratura transtrocanteriana à direita"></label><label class="me-n">' + (st.e.sit === 'po' ? 'PO (0 = POI)' : 'DIH') + ' <input id="meN" inputmode="numeric" value="' + esc(st.e.n) + '"></label></div>';
  h += '<pre class="me-prev">' + esc(cabecalho() || '—') + '</pre></div>';
  // 2 HMA/AP
  h += '<div class="me-sec"><b>2 · HMA e AP</b> <span class="note">' + (st.origemPS ? '✓ da ficha do PS (prontuário ' + esc(st.reg) + ')' : 'sem ficha do PS no app para este prontuário: cole aqui') + '</span>';
  h += '<textarea id="meHma" rows="4" placeholder="HMA…">' + esc(st.hma) + '</textarea><textarea id="meAp" rows="3" placeholder="CMB: …&#10;MUC: …&#10;ALERGIAS: …">' + esc(st.ap) + '</textarea></div>';
  // 3 nossa evolução
  h += '<div class="me-sec"><b>3 · Nossa evolução</b> <button type="button" class="small me-def" id="meDef">✓ Avaliei: sem alterações</button>';
  h += '<div class="me-g"><span class="me-k">Sexo</span><span class="me-c">' + [['M', 'Masculino'], ['F', 'Feminino']].map(o => '<button type="button" class="me-chip" data-sexo="' + o[0] + '" aria-pressed="' + (st.sexo === o[0]) + '">' + o[1] + '</button>').join('') + '</span></div>';
  GR.forEach(g => { if (S0[g[0]]) h += chipsGrupo(g[0], { t: g[1], o: S0[g[0]] }, g[2]); });
  h += '<pre class="me-prev">' + esc(nossa() || '—') + '</pre></div>';
  // 4 exame físico
  h += '<div class="me-sec"><b>4 · Exame físico</b><label class="me-seg">Segmento <input id="meSeg" value="' + esc(st.seg) + '" placeholder="ex.: quadril direito"></label>';
  EF_GRUPOS.forEach(n => { h += grupoEF(n); });
  const gc = gruposCir(); if (gc.length) { h += '<div class="note">Pela cirurgia / diagnóstico:</div>'; gc.forEach(n => { h += grupoEF(n); }); }
  if (typeof SOTMAT !== 'undefined') {   // v90: FK, fixadores, trações (motor sot-mat.js)
    st.mat.forEach((m, i) => { h += '<div class="me-mat"><div class="row"><b>Material externo' + (st.mat.length > 1 ? ' ' + (i + 1) : '') + '</b><span class="spacer"></span><button type="button" class="small" data-matx="' + i + '">Tirar</button></div>' + SOTMAT.chips(m, i, st.seg) + '</div>'; });
    h += '<div><button type="button" class="small" id="meMat">+ Material externo (FK, fixador, tração)</button></div>';
  }
  h += '<pre class="me-prev">' + esc(exame() || '—') + '</pre></div>';
  // 5 demais
  h += '<div class="me-sec"><b>5 · Demais (radiografia, labs)</b><textarea id="meDemais" rows="3" placeholder="RADIOGRAFIA…  /  labs colados">' + esc(st.demais) + '</textarea></div>';
  // 6 conduta
  if (st.e.sit === 'po') h += '<div class="me-sec"><b>6 · Programação (do POI)</b> <span class="note">cole a evolução do POI na caixa de cima, ou aqui só a programação (com o ASS)</span><textarea id="meProg" rows="6" placeholder="PROGRAMAÇÃO&#10;…&#10;ASS DR …">' + esc(st.prog) + '</textarea></div>';
  else h += '<div class="me-sec"><b>6 · Conduta</b> <span class="note">opcional</span><textarea id="meCond" rows="3" placeholder="CONDUTA…">' + esc(st.conduta) + '</textarea></div>';
  h += '<div class="row" style="margin-top:10px"><span class="spacer"></span><button class="primary" id="meUsar">Pôr na caixa</button></div>';
  box.innerHTML = h;
}
function abrir(poi) {
  const d = igDados(); if (st.reg !== d.reg) st.mat = [];   // v90: material externo é do paciente
  st.reg = d.reg;
  st.e = Object.assign(SOTENF.ENF_EMPTY(), { sit: d.poN != null || poi ? 'po' : '', diag: d.diag, eproc: d.proc, n: d.poN != null ? String(d.poN) : (d.dih != null ? String(d.dih) : '') });
  if (poi) { st.poi = poi.cab; st.prog = poi.prog; st.ass = poi.ass; }
  const f = daFichaPS(d.reg); st.origemPS = !!f;
  if (f) { st.hma = f.hma; st.ap = f.ap; if (!st.demais) st.demais = f.rx; }
  if (!st.seg) { try { const R = SOTFICHA.regioes((d.proc || '') + ' ' + (d.diag || '')); if (R[0]) { const f = FEM[R[0].k]; st.seg = (REGN[R[0].k] || R[0].k) + (R[0].side === 'D' ? (f ? ' direita' : ' direito') : R[0].side === 'E' ? (f ? ' esquerda' : ' esquerdo') : ''); } } catch (e) {} }
  if (typeof SOTMAT !== 'undefined' && !st.mat.length) { const k = materialCir(); if (k) st.mat.push(SOTMAT.novo(k)); }   // v90: cirurgia com fixador/FK/tração → material externo já aberto
  if (poi && poi.ass) try { (window.parent || window).postMessage({ src: 'evo', type: 'evo-dono', nome: poi.ass }, '*'); } catch (e) {}
  $e('enfBox').hidden = false; desenhar(); $e('enfBox').scrollIntoView({ block: 'start' });
}
function avisoPOI() {
  const b = $e('enfPOI'); if (!b) return;
  const p = lerPOI($e('input').value);
  if (!p) { b.hidden = true; return; }
  b.hidden = false;
  b.innerHTML = '<b>✓ Isto é a evolução do POI (programação)</b><span>Ainda não tem HMA, AP nem exame físico. Montar a 1ª evolução de enfermaria com ela?</span><button class="primary" id="enfPOIbtn">Montar 1ª evolução com esta programação</button>';
}
function ligar() {
  const amb = $e('btnModoAmb'); if (!amb || $e('btnEnf')) return;
  const bt = document.createElement('button'); bt.id = 'btnEnf'; bt.textContent = '🛏 Montar evolução de enfermaria'; bt.title = '1ª evolução do internado (sem evolução de ontem): motivo, HMA/AP, nossa evolução, exame físico e programação';
  amb.after(bt);
  const ban = document.createElement('div'); ban.id = 'enfPOI'; ban.className = 'me-poi'; ban.hidden = true; $e('input').after(ban);
  const box = document.createElement('div'); box.id = 'enfBox'; box.className = 'card me-box'; box.hidden = true; $e('step1').after(box);
  const css = document.createElement('style'); css.textContent = `
.me-box{display:flex;flex-direction:column;gap:10px}
.me-sec{border:1px solid var(--line,#d9e1ea);border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px}
.me-g{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap}.me-k{min-width:110px;font-size:12.5px;color:var(--muted,#5c6b7e);padding-top:10px}
.me-c{display:flex;flex-wrap:wrap;gap:6px;flex:1}
.me-chip{min-height:40px;border-radius:999px;padding:4px 12px;font-size:13px}
.me-chip[aria-pressed="true"]{background:var(--accent,#1f6fce);color:#fff;border-color:var(--accent,#1f6fce);font-weight:600}
.me-l{display:flex;gap:8px;flex-wrap:wrap}.me-l label{display:flex;flex-direction:column;font-size:12.5px;flex:1;min-width:160px}.me-l .me-n{flex:0 0 110px;min-width:0}
.me-l input,.me-seg input{min-height:40px;font:inherit;padding:0 8px}
.me-seg{display:flex;flex-direction:column;font-size:12.5px}
.me-sec textarea{width:100%;font-family:inherit;font-size:13px}
.me-prev{white-space:pre-wrap;font-size:12px;background:var(--bg,#f4f7fb);border-radius:8px;padding:8px;margin:0}
.me-mat{border:1px dashed var(--line,#d9e1ea);border-radius:10px;padding:8px}
.me-ok{font-size:13px;color:#1d7a46;font-weight:600}
.me-poi{margin-top:8px;background:#e3f4ea;border:1px solid #9fd3b3;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px;font-size:13px;color:#155c34}
#btnEnf{font-weight:600}`;
  if (typeof SOTMAT !== 'undefined') css.textContent += SOTMAT.CSS;
  document.head.appendChild(css);
  bt.onclick = () => abrir(lerPOI($e('input').value));
  $e('input').addEventListener('input', avisoPOI);
  ban.addEventListener('click', ev => { if (ev.target.id === 'enfPOIbtn') abrir(lerPOI($e('input').value)); });
  box.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.id === 'enfFechar') { box.hidden = true; return; }
    if (b.id === 'meDef') { const keep = { sit: st.e.sit, diag: st.e.diag, eproc: st.e.eproc, n: st.e.n }; st.e = Object.assign(SOTENF.ENF_DEF(), keep); }
    else if (b.id === 'meMat') st.mat.push(SOTMAT.novo(''));
    else if (b.dataset.matx != null) st.mat.splice(+b.dataset.matx, 1);
    else if (b.dataset.mt) SOTMAT.tocar(st.mat[+b.dataset.i], b.dataset);
    else if (b.dataset.sit != null) st.e.sit = b.dataset.sit;
    else if (b.dataset.sexo) st.sexo = st.sexo === b.dataset.sexo ? '' : b.dataset.sexo;
    else if (b.dataset.ef) { const i = st.ef.indexOf(b.dataset.ef); if (i >= 0) st.ef.splice(i, 1); else st.ef.push(b.dataset.ef); }
    else if (b.dataset.k) { const k = b.dataset.k, v = b.dataset.v; if (b.dataset.m) { const L = st.e[k] = (st.e[k] || []).slice(), i = L.indexOf(v); if (i >= 0) L.splice(i, 1); else L.push(v); } else st.e[k] = st.e[k] === v ? '' : v; }
    else if (b.id === 'meUsar') {
      const t = montarTexto(); if (!t.trim()) return;
      $e('input').value = t; $e('input').dispatchEvent(new Event('input', { bubbles: true }));
      try { $e('days').value = 0; } catch (e) {}   // é a evolução de HOJE: analisar não soma dia (POI, PO e DIH ficam como estão)
      box.hidden = true; $e('enfPOI').hidden = true;
      try { $e('toast').textContent = '1ª evolução montada na caixa: confira e toque em Analisar'; setTimeout(() => { $e('toast').textContent = ''; }, 3500); } catch (e) {}
      $e('input').scrollIntoView({ block: 'center' }); return;
    } else return;
    desenhar();
  });
  box.addEventListener('input', ev => {
    const m = { meProc: ['e', 'eproc'], meDiag: ['e', 'diag'], meN: ['e', 'n'], meHma: ['', 'hma'], meAp: ['', 'ap'], meSeg: ['', 'seg'], meDemais: ['', 'demais'], meProg: ['', 'prog'], meCond: ['', 'conduta'] }[ev.target.id];
    if (ev.target.dataset.mti) { SOTMAT.tocar(st.mat[+ev.target.dataset.i], { mti: ev.target.dataset.mti, valor: ev.target.value }); }
    else if (!m) return; else if (m[0]) st.e[m[1]] = ev.target.value; else st[m[1]] = ev.target.value;
    box.querySelectorAll('.me-prev').forEach((p, i) => { p.textContent = [cabecalho(), nossa(), exame()][i] || '—'; });
  });
}
window.SOTMONTAR = { lerPOI, montarTexto, abrir, st, ligar };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar); else ligar();
})();
