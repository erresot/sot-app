/* SOT — TECLAS E COMBOS DO ATENDIMENTO DO PS (v104, do protótipo testado em 30/11): barra de teclas por cima do Atendimento.
   Aparece sozinha em tela larga (computador); o botão "⌨ Teclas" no topo liga/desliga (lembra no aparelho).
   As teclas só APERTAM os botões e marcam o que já existe na Anamnese, no Exame do PS e nas Condutas;
   o texto continua saindo do próprio Atendimento. A pessoa completa e ajusta lá.
   Dois momentos, como no serviço:
     1º momento — anamnese + exame físico + conduta inicial (solicito RX, analgesia…);
     Em tempo   — radiografia com tal achado + conduta (alta, retorno, internação). */
(function () {
'use strict';
var REG = { // tecla → [nome na Anamnese, chave do Exame]
  Q: ['quadril', 'quadril'], F: ['coxa', 'coxa'], J: ['joelho', 'joelho'], N: ['perna', 'perna'], T: ['tornozelo', 'tornozelo'], E: ['pé', 'pe_medio'],
  O: ['ombro', 'ombro'], V: ['clavícula', 'clavicula'], B: ['braço', 'braco'], K: ['cotovelo', 'cotovelo'], A: ['antebraço', 'antebraco'], P: ['punho', 'punho'], M: ['mão', 'mao'] };
var COL = { C: ['coluna cervical', 'cervical'], T: ['coluna torácica', 'toracica'], L: ['coluna lombar', 'lombar'] };
var QUEIXA = ['Trauma / entorse', 'Suspeita de fratura', 'Luxação', 'Politrauma', 'Lombalgia / coluna'];
var MEC = ['queda da própria altura', 'queda de altura', 'acidente motociclístico', 'acidente automobilístico', 'atropelamento', 'entorse', 'trauma direto', 'agressão física', 'queda sobre a mão espalmada'];
var EXN = ['Tudo normal', 'Só dor', 'Dor + ↓ ADM', 'Dor + edema + ↓ ADM', 'Dor + edema + equimose + ↓ ADM'];
var P6 = { // padrão da lesão (6) — achados do próprio Exame do PS
  quadril: ['Encurtado e rodado externamente', { insp: ['Encurtamento de membro', 'Rotação externa do membro'], palp: ['Fêmur proximal (coxa proximal)'] }],
  punho: ['Dorso de garfo', { insp: ['Deformidade em dorso de garfo'], palp: ['Estiloide radial'], edema: 1 }],
  tornozelo: ['Edema + equimose, Ottawa +', { palp: ['Borda posterior do maléolo lateral'], edema: 1, equi: 1, extra: ['Regras de Ottawa positivas'] }],
  ombro: ['Sinal da dragona (luxação)', { insp: ['Sinal da dragona'] }],
  joelho: ['Derrame articular', { insp: ['Derrame articular'], palp: ['Interlinha medial'] }],
  coxa: ['Encurtado e rodado (diáfise)', { insp: ['Encurtamento de membro', 'Rotação externa do membro'], palp: ['Diáfise femoral'], edema: 1 }],
  perna: ['Deformidade (diáfise)', { insp: ['Angulação'], palp: ['Crista tibial'], edema: 1 }],
  clavicula: ['Proeminência do fragmento', { insp: ['Proeminência do fragmento'], palp: [], edema: 1 }],
  cotovelo: ['Deformidade + edema (supracondiliana)', { palp: [], edema: 1, equi: 1 }],
  lombar: ['Trauma lombar', { insp: ['Contratura paravertebral'], cell: '0|0' }]
};
var CIR = [ // achado → cirurgia sugerida (o lado vem do lado escolhido)
  [/EPIFISIOLISE/, 'FIXAÇÃO IN SITU DA EPÍFISE FEMORAL PROXIMAL'], [/PERIPROTETICA/, 'OSTEOSSÍNTESE OU REVISÃO DE ARTROPLASTIA (DEFINIR COM O ASSISTENTE)'],   // v123
  [/TRANSTROC|SUBTROC|FEMUR PROXIMAL/, 'OSTEOSSÍNTESE DE FÊMUR PROXIMAL'], [/COLO DO FEMUR/, 'ARTROPLASTIA PARCIAL DE QUADRIL'],
  [/MALEOL|TORNOZELO|PILAO/, 'OSTEOSSÍNTESE DE TORNOZELO'], [/RADIO DISTAL/, 'OSTEOSSÍNTESE DE RÁDIO DISTAL'], [/UMERO PROXIMAL/, 'OSTEOSSÍNTESE DE ÚMERO PROXIMAL'],
  [/SUPRACONDILIANA/, 'REDUÇÃO E FIXAÇÃO PERCUTÂNEA DE FRATURA SUPRACONDILIANA DO ÚMERO'],
  [/PLATO/, 'OSTEOSSÍNTESE DE PLATÔ TIBIAL'], [/PATELA/, 'OSTEOSSÍNTESE DE PATELA'], [/DIAFISE DO FEMUR/, 'OSTEOSSÍNTESE DE FÊMUR (HASTE)'], [/TIBIA|OSSOS DA PERNA/, 'OSTEOSSÍNTESE DE TÍBIA (HASTE)']];
var PASSOS = { '1': ['Lado', 'Região', 'Queixa', 'Mecanismo', 'Quando · dor', 'Antecedentes', 'Exame', 'Conduta inicial'], '2': ['Ficha anterior', 'Radiografia', 'Conduta'] };
var novoS = function () { return { p: 0, lado: '', regs: [], col: false, exI: 0, achs: {}, lista: [], pt: false, pts: [], ptMexeu: false, combo: '', filtro: '', escolha: false }; };
var S = novoS(), H = [], ocupado = false, semHist = false, FIM = null;   // H: o que cada tecla marcou (para o Backspace desfazer)
var A = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); };
function mom() { var b = document.querySelector('[data-mom="2"]'); return b && b.getAttribute('aria-pressed') === 'true' ? '2' : '1'; }
function win(id) { var f = document.querySelector('#quadros iframe[data-id="' + id + '"]'); return f && f.contentWindow; }
function doc(id) { var w = win(id); return w && w.document; }
function ir(id) { try { SOTATEND.ir(id); } catch (e) {} }
function montar() { try { SOTATEND.montar(); } catch (e) {} }
function apertar(id, txt) {   // aperta o botão visível cujo texto (1ª linha) é txt
  var d = doc(id); if (!d) return false;
  var bs = [].slice.call(d.querySelectorAll('button')).filter(function (b) { return b.offsetParent && A(b.innerText.split('\n')[0].trim()) === A(txt); });
  if (bs[0]) { bs[0].click(); return true; } return false;
}
/* v105: quem digita rápido (D e logo Q) não perde tecla: enquanto um passo espera a tela, as teclas entram numa fila e rodam na ordem */
var PEND = 0, FILA = [];
function esperar(fn, n) { PEND++; setTimeout(function () { try { fn(); } finally { PEND--; drenar(); } }, n || 250); }
function drenar() { while (!PEND && !ocupado && FILA.length) tecla(FILA.shift()); }
function toast(t) { var e = document.getElementById('tkToast'); e.textContent = t; e.style.display = 'block'; clearTimeout(e._t); e._t = setTimeout(function () { e.style.display = 'none'; }, 3200); }
function cd(fn) { var w = win('condutas'); try { return w.__condutas.proto(fn); } catch (e) { toast('Condutas: ' + e.message); } }
function regsCd() { var w = win('condutas'); try { return w.__condutas.estado().regs; } catch (e) { return []; } }
/* ---------- exame: aplica 1–6 no estado do próprio Exame do PS ---------- */
var SITE = { quadril: ['Fêmur proximal (coxa proximal)', '1|1'], punho: ['Estiloide radial', '0|1'], tornozelo: ['Borda posterior do maléolo lateral', '1|2'], ombro: ['Tubérculo maior', '0|2'], joelho: ['Interlinha medial', '1|0'], cotovelo: [null, '0|3'], clavicula: [null, '1|0'], mao: ['Metacarpos', '1|1'], pe_medio: ['Base do 5º metatarso', '0|3'], lombar: [null, ['3|1', '3|2', '4|1', '4|2']] };   // lombar: paravertebral D e E em L4–L5
var EXJS = "(function(r,s,n,c,p6,extra){go(r,s);const e=entry(r,s),d=R[r];" +
  "const site=c[0]!==undefined?c[0]:(d.palp||[]).filter(x=>x!=='Sem dor à palpação')[0];const cells=Array.isArray(c[1])?c[1]:[c[1]||'0|0'],cell=cells[0];" +
  "const dor=()=>{if(site)e.palp=[site];else e.loc['Dor à palpação']=cells.slice()};const red=()=>{e.mob=['ADM reduzida','Dor à mobilização']};" +
  "const ed=()=>{e.loc['Edema']=[cell];e.edema='++/4'};const eq=()=>{e.loc['Equimose']=[cell]};" +
  "if(n===2){dor();e.mob=['ADM preservada','Sem dor à mobilização'];}if(n>=3&&n<=5){dor();red();if(n>=4)ed();if(n>=5)eq();}" +
  "if(n===6&&p6){if(p6.insp)e.insp=p6.insp.slice();if(p6.palp&&p6.palp.length)e.palp=p6.palp.slice();else dor();if(p6.cell)e.loc['Dor à palpação']=[p6.cell];red();if(p6.edema)ed();if(p6.equi)eq();if(p6.extra)e.extra=p6.extra.slice();}" +
  "if(extra&&extra.exposta){const w=newWound();w.exp=['Exposição óssea'];e.wounds.push(w);const k=e.insp.indexOf('Sem alterações');if(k>=0)e.insp.splice(k,1);}" +
  "setNormal(r,s);if(e.mob.includes('ADM reduzida')&&d.jrom)e.jrom={};if(n>=2&&!e.neuro.length&&!(d.loc&&LOC[d.loc]&&LOC[d.loc].vert))e.neuro=['Pulsos distais presentes','TEC < 3 s','Sensibilidade preservada','Motricidade preservada'];render();})";
function exame(n, extra) {
  var w = win('exame'), r = S.regs[S.exI]; if (!w || !r) return;
  try { w.eval(EXJS + '(' + [r.ex, r.col ? 'X' : S.lado, n, SITE[r.ex] || [], P6[r.ex] ? P6[r.ex][1] : null, extra || null].map(function (x) { return JSON.stringify(x); }).join(',') + ')'); }
  catch (err) { toast('Exame: ' + err.message); }
}
var PTJS = "(function(r,s,site,primeiro){const e=entry(r,s);if(primeiro)e.palp=[];e.palp=e.palp.filter(x=>x!=='Sem dor à palpação');" +
  "const i=e.palp.indexOf(site);if(i>=0)e.palp.splice(i,1);else e.palp.push(site);" +
  "const p=(e.palp[0]||'').toLowerCase();const fa=/medial|deltoide|tibial posterior|pata de ganso/.test(p)?1:/lateral|fibul|talofibular|calcaneofibular/.test(p)?2:/anterior/.test(p)?0:/posterior|calc[aâ]neo/.test(p)?3:-1;" +
  "if(fa>=0)['Edema','Equimose','Dor à palpação'].forEach(f=>{if(e.loc[f]&&e.loc[f].length&&!e.loc[f][0].startsWith('d|'))e.loc[f]=[e.loc[f][0].split('|')[0]+'|'+fa]});" +
  "if(e.palp.length&&e.loc['Dor à palpação'])delete e.loc['Dor à palpação'];render();return JSON.stringify(e.palp);})";
function pontos() { var w = win('exame'), r = S.regs[S.exI]; if (!w || !r) return [];
  try { return JSON.parse(w.eval('JSON.stringify((R[' + JSON.stringify(r.ex) + '].palp||[]).filter(x=>x!=="Sem dor à palpação"))')).slice(0, 9); } catch (e) { return []; } }
function palpAtual() { var w = win('exame'), r = S.regs[S.exI]; try { return JSON.parse(w.eval('JSON.stringify(entry(' + JSON.stringify(r.ex) + ',' + JSON.stringify(r.col ? 'X' : S.lado) + ').palp)')); } catch (e) { return []; } }
function ponto(site) { var w = win('exame'), r = S.regs[S.exI]; if (!w || !r) return;
  try { w.eval(PTJS + '(' + [r.ex, r.col ? 'X' : S.lado, site, !S.ptMexeu].map(function (x) { return JSON.stringify(x); }).join(',') + ')'); S.ptMexeu = true; } catch (e) { toast('Exame: ' + e.message); } }
/* ---------- Em tempo: radiografia e conduta nas próprias Condutas ---------- */
function achadosDe(r) {   // achados da região (sem os genéricos de "material de síntese…")
  var d = doc('condutas'); if (!d || !r) return [];
  var vistos = {};
  return [].slice.call(d.querySelectorAll('#achList > .chips [data-ach]')).filter(function (b) { return b.dataset.k === r.k && b.dataset.side === (r.side || ''); })
    .map(function (b) { return b.dataset.ach; }).filter(function (a) { if (vistos[a]) return false; vistos[a] = 1; return true; });
}
function marcarAchado(r, a) {
  cd(function (o) { o.S.fase = 'final'; if (!o.S.ach.some(function (x) { return x.t === a && x.k === r.k && x.side === (r.side || ''); })) o.S.ach.push({ t: a, k: r.k, side: r.side || '', d: [] });
    var rx = o.S.exs.find(function (x) { return x.tipo === 'RADIOGRAFIAS'; }); if (rx) rx.st = 'achado'; else o.S.exs.unshift(o.RX('achado')); });
  S.achs[r.k + r.side] = a;
}
function rxNormal() { cd(function (o) { o.S.fase = 'final'; var rx = o.S.exs.find(function (x) { return x.tipo === 'RADIOGRAFIAS'; }); if (rx) rx.st = 'normal'; else o.S.exs.unshift(o.RX('normal')); }); }
function cirDe(ach, lado) { var u = A(ach); for (var i = 0; i < CIR.length; i++) if (CIR[i][0].test(u)) return CIR[i][1] + (lado === 'D' ? ' À DIREITA' : lado === 'E' ? ' À ESQUERDA' : ''); return ''; }
function primeiroAchado() { var rs = regsCd(), r0 = rs[0] || {}; return [r0, S.achs[r0.k + r0.side] || Object.keys(S.achs).map(function (x) { return S.achs[x]; })[0] || '']; }
function conduta(tipo) {
  var pa = primeiroAchado(), c = (tipo === 'intern' || tipo === 'eletiva') && pa[1] ? cirDe(pa[1], pa[0].side) : '';
  cd(function (o) { o.S.fase = 'final'; o.S.desf = tipo; if (c && !o.S.cirNome) o.S.cirNome = c; });
  toast(tipo === 'eletiva' ? 'Cirurgia eletiva: escolha nas Condutas o retorno (AMB internação ou PS internação), a data e o assistente' : tipo === 'intern' ? (c ? 'Cirurgia sugerida: ' + c.toLowerCase() + ' — complete a data e o assistente' : 'Escreva a cirurgia, a data e o assistente') : 'Complete o assistente, a imobilização e o retorno nas Condutas');
}
/* ---------- combos ---------- */
// m1: 1º momento (reg = teclas de região; sem reg = usa a região já marcada) · m1fim: conduta no 1º momento (sem RX)
// m2: Em tempo (ach: achado exato; escolher: regex para filtrar a lista; normal: RX sem fratura; fn: o que vai nas Condutas; intern: sugere a cirurgia)
/* v109b (usuário, 01/12): "nem tudo é internação" — internação, cirurgia eletiva (retorno AMB/PS internação) ou conservador + retorno */
function D(o, tipo, im) { if (im) { o.S.procs.imob = true; o.S.imobTipo = im; } o.S.desf = tipo; }
var SUBESC = { exposta: 'Cirurgia: F (fixação externa), O (osteossíntese) ou A (amputação). Enter deixa em branco.',
  tornozelo_fx: 'Internação (I), eletiva (E) — com TC para programação — ou conservador (C). Luxado: L (reduz → RX de controle; ficou bom → rode de novo e escolha).',
  tibia: 'Internação (I), cirurgia eletiva (E) ou conservador (C). Enter: decide nas Condutas.', supracondiliana: 'Tala + retorno (T), internação (I) ou cirurgia eletiva (E).',
  entorse_rx: 'Tala bota + retorno (B), robofoot + retorno (R) ou alta padrão sem imobilização e sem retorno (A).', joelho: 'Tala IM (T) ou brace (B). Enter: sem imobilização.',
  joelho_fx: 'Tala IM (T) ou brace (B) com retorno, ou tala IM + internação (I) ou cirurgia eletiva (E).' };
function imobJ(t) { return function (o) { o.S.procs.imob = true; o.S.imobTipo = t; }; }
function regTxt(o) { try { return o.S.regs.length ? ' DE ' + o.nomeReg(o.S.regs[0]) : ''; } catch (e) { return ''; } }
function cirExp(n) { return function (o) { o.S.cirNome = n + regTxt(o); }; }
function tcProg(o) { var l = 'SOLICITO TOMOGRAFIA COMPUTADORIZADA' + regTxt(o) + ' PARA PROGRAMAÇÃO CIRÚRGICA'; if (o.S.extras.indexOf(l) < 0) o.S.extras.push(l); }
function sem(n) { return function (o) { o.S.imobSem = n; o.S.imobUn = 'SEMANAS'; }; }
function dias(n) { return function (o) { o.S.imobSem = n; o.S.imobUn = 'DIAS'; }; }
var COMBOS = [
  { id: 'contusao', n: 'Contusão', d: 'qualquer região (marque antes) · trauma direto · dor + edema · RX sem fratura → alta',
    m1: { q: 1, m: 'trauma direto', ex: 4 }, m2: { normal: 1, fn: function (o, r) { o.S.clin = [{ t: 'CONTUSÃO', reg: o.nomeReg(r) }]; o.S.desf = 'alta'; } } },
  { id: 'entorse_ott', n: 'Entorse de tornozelo · Ottawa negativo', d: 'tornozelo · entorse · dor + edema no LTFA · sem RX → alta (no 1º momento)',
    m1: { reg: ['T'], q: 1, m: 'entorse', ex: 4, pt: 'Ligamento talofibular anterior' },
    m1fim: function (o, r) { o.S.fase = 'final'; o.S.exs = []; o.S.regras = ['REGRA DO TORNOZELO DE OTTAWA NEGATIVA (SEM INDICAÇÃO DE RADIOGRAFIA)']; o.S.clin = [{ t: 'ENTORSE', reg: o.nomeReg(r) }]; o.S.desf = 'alta'; } },
  { id: 'entorse_rx', n: 'Entorse de tornozelo · RX sem fratura', d: 'tornozelo · entorse · dor + edema no LTFA · RX sem fratura → tala bota (B) ou robofoot (R) + retorno, ou alta sem imobilização (A)',
    m1: { reg: ['T'], q: 1, m: 'entorse', ex: 4, pt: 'Ligamento talofibular anterior' }, m2: { normal: 1, fn: function (o, r) { o.S.clin = [{ t: 'ENTORSE', reg: o.nomeReg(r) }]; o.S.desf = 'alta'; },
      // usuário 01/12: bota + retorno, ou alta padrão sem imobilização e sem retorno
      escolha: [['B', 'Tala bota (suropodálica) + retorno', '', function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA SUROPODÁLICA'; o.S.desf = 'conserv'; }],
                ['R', 'Robofoot (bota imobilizadora em receita) + tala até chegar + retorno', '', function (o) { o.S.procs.imob = true; o.S.imobTipo = 'BOTA IMOBILIZADORA'; o.S.chk['conserv:botatala'] = true; o.S.desf = 'conserv'; }],
                ['A', 'Alta sem imobilização e sem retorno', 'padrão', function (o) { o.S.procs.imob = false; o.S.imobTipo = ''; o.S.desf = 'alta'; }]] } },
  { id: 'radio', n: 'Fratura de rádio distal · redução + gesso AP + luva', d: 'punho · queda sobre a mão espalmada · dorso de garfo · redução satisfatória · gesso AP 3 semanas + luva gessada 3 semanas · retorno',
    m1: { reg: ['P'], q: 2, m: 'queda sobre a mão espalmada', ex: 6 },
    m2: { ach: 'FRATURA DE RÁDIO DISTAL', fn: function (o) { o.PR('fratura', { anest: 'BLOQUEIO DE HEMATOMA', man: 'TRAÇÃO COM DEDEIRAS E CONTRATRAÇÃO NO BRAÇO + CORREÇÃO DA DEFORMIDADE', ctrl: 'SATISFATÓRIO' });
      o.S.procs.imob = true; o.S.imobTipo = 'GESSO ANTEBRAQUIOPALMAR'; o.S.imobSem = '3'; o.S.imobUn = 'SEMANAS'; o.S.imob2 = 'LUVA GESSADA'; o.S.imob2Sem = '3'; o.S.imob2Un = 'SEMANAS'; o.S.desf = 'conserv'; } } },   // conduta do serviço (01/12): AP 3 sem + luva 3 sem
  { id: 'metacarpo', n: 'Fratura de metacarpo', d: 'mão · trauma direto · dor + edema · escolhe o achado · tala intrinsic plus 4 semanas (base do 1º / Bennett: spica) · retorno',
    m1: { reg: ['M'], q: 2, m: 'trauma direto', ex: 4 }, m2: { escolher: /METACARPO/, fn: function (o) { var a = o.S.ach.map(function (x) { return x.t; }).join(' '); o.S.procs.imob = true;
      if (/BASE DO 1º METACARPO|BENNETT|ROLANDO/.test(a)) { o.S.imobTipo = 'GESSO COM INCLUSÃO DO POLEGAR (SPICA)'; o.S.imobSem = ''; }   // Bennett → spica (01/12); tempo: em branco
      else { o.S.imobTipo = 'TALA INTRINSIC PLUS'; o.S.imobSem = '4'; } o.S.imobUn = 'SEMANAS'; o.S.desf = 'conserv'; },
      // Bennett: spica 4–6 semanas só se sem desvio / redução estável; desvio articular > 1 mm ou instável → cirurgia (Radiopaedia, AAOS OrthoInfo)
      escolha: function (a) { return /1º METACARPO|BENNETT|ROLANDO/.test(a) ? [['4', 'Spica 4 semanas', 'sem desvio / estável', sem('4')], ['6', 'Spica 6 semanas', 'redução mantida', sem('6')],
        ['I', 'Internação + cirurgia', 'desvio articular > 1 mm ou instável', function (o) { o.S.imobSem = ''; D(o, 'intern', 'GESSO COM INCLUSÃO DO POLEGAR (SPICA)'); }, 'intern'],
        ['E', 'Cirurgia eletiva', 'desviado, sem urgência', function (o) { o.S.imobSem = ''; D(o, 'eletiva', 'GESSO COM INCLUSÃO DO POLEGAR (SPICA)'); }, 'eletiva']] : null; } } },   // conduta do serviço (01/12)
  { id: 'falange_mao', n: 'Fratura de falange da mão', d: 'mão · trauma direto · dor + edema · escolhe a falange · tala metálica 21 dias · retorno',
    m1: { reg: ['M'], q: 2, m: 'trauma direto', ex: 4 }, m2: { escolher: /FALANGE (DISTAL|MEDIA|PROXIMAL)/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA METÁLICA'; o.S.imobSem = '21'; o.S.imobUn = 'DIAS'; o.S.desf = 'conserv'; } } },
  { id: 'metatarso', n: 'Fratura de metatarso', d: 'pé · trauma direto · dor + edema · escolhe qual metatarso · tala bota 4 semanas · retorno',
    m1: { reg: ['E'], q: 2, m: 'trauma direto', ex: 4 }, m2: { escolher: /METATARSO/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA SUROPODÁLICA'; o.S.imobSem = '4'; o.S.imobUn = 'SEMANAS'; o.S.desf = 'conserv'; } } },   // tala bota 4 semanas (01/12)
  { id: 'falange_pe', n: 'Fratura de falange do pé', d: 'pé · trauma direto · dor + edema · esparadrapagem 21 dias · retorno',
    m1: { reg: ['E'], q: 2, m: 'trauma direto', ex: 4 }, m2: { escolher: /FALANGE DO PE/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'ESPARADRAPAGEM'; o.S.imobSem = '21'; o.S.imobUn = 'DIAS'; o.S.desf = 'conserv'; } } },
  { id: 'umero', n: 'Fratura de úmero proximal', d: 'ombro · queda da própria altura · dor + edema + equimose · Velpeau 28 dias · retorno',
    m1: { reg: ['O'], q: 2, m: 'queda da própria altura', ex: 5 }, m2: { ach: 'FRATURA DE ÚMERO PROXIMAL', fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'VELPEAU'; o.S.imobSem = '28'; o.S.imobUn = 'DIAS'; o.S.desf = 'conserv'; } } },   // 28 dias (01/12)
  { id: 'umero_diaf', n: 'Fratura de diáfise do úmero', d: 'braço · queda da própria altura · dor + edema + equimose · pinça de confeiteiro 4–8 semanas (escolhe) · retorno',
    m1: { reg: ['B'], q: 2, m: 'queda da própria altura', ex: 5 }, m2: { ach: 'FRATURA DE DIÁFISE DO ÚMERO', fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'GESSO PINÇA DE CONFEITEIRO'; o.S.imobUn = 'SEMANAS'; o.S.desf = 'conserv'; },
      escolha: [['4', '4 semanas', '', sem('4')], ['6', '6 semanas', '', sem('6')], ['8', '8 semanas', '', sem('8')]] } },
  { id: 'clavicula', n: 'Fratura de clavícula', d: 'clavícula · queda · proeminência do fragmento · tipoia · retorno',
    m1: { reg: ['V'], q: 2, m: 'queda da própria altura', ex: 6 }, m2: { ach: 'FRATURA DE CLAVÍCULA', fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TIPOIA SIMPLES'; o.S.desf = 'conserv'; } } },
  { id: 'lombalgia', n: 'Lombalgia sem déficits', d: 'coluna lombar · sem trauma · sinais de alerta negados · só dor · sem RX → alta (no 1º momento)',
    m1: { col: 'L', q: 5, m: '', ex: 2, alerta: 1 },
    m1fim: function (o, r) { o.S.fase = 'final'; o.S.exs = []; o.S.clin = [{ t: 'LOMBALGIA MECÂNICA', reg: o.nomeReg(r) }]; o.S.desf = 'alta'; } },
  { id: 'joelho', n: 'Entorse / trauma de joelho', d: 'joelho · entorse · derrame articular · RX sem fratura · tala IM ou brace → retorno',
    m1: { reg: ['J'], q: 1, m: 'entorse', ex: 6 }, m2: { normal: 1, fn: function (o, r) { o.S.clin = [{ t: 'ENTORSE', reg: o.nomeReg(r) }]; o.S.desf = 'conserv'; },
      escolha: [['T', 'Tala inguinomaleolar', '', imobJ('TALA INGUINOMALEOLAR')], ['B', 'Brace (imobilizador de joelho)', '', imobJ('IMOBILIZADOR DE JOELHO')]] } },
  // usuário 01/12: no joelho é tala IM ou brace (patela, luxação de patela, planalto tibial…); o desfecho depende
  { id: 'joelho_fx', n: 'Fratura / luxação no joelho (patela, planalto…)', d: 'joelho · trauma · derrame + dor · escolhe o achado · tala IM ou brace · retorno ou internação',
    m1: { reg: ['J'], q: 2, m: '', ex: 6 }, m2: { escolher: /PATELA|PLANALTO|TIBIA PROXIMAL|FEMUR DISTAL|JOELHO/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA INGUINOMALEOLAR'; },
      escolha: [['T', 'Tala IM + retorno', '', function (o) { imobJ('TALA INGUINOMALEOLAR')(o); o.S.desf = 'conserv'; }], ['B', 'Brace + retorno', '', function (o) { imobJ('IMOBILIZADOR DE JOELHO')(o); o.S.desf = 'conserv'; }],
                ['I', 'Tala IM + internação', 'cirúrgico', function (o) { D(o, 'intern', 'TALA INGUINOMALEOLAR'); }, 'intern'],
                ['E', 'Tala IM + cirurgia eletiva', 'cirúrgico, sem urgência', function (o) { D(o, 'eletiva', 'TALA INGUINOMALEOLAR'); }, 'eletiva']] } },
  { id: 'femur_prox', n: 'Fratura de fêmur proximal', d: 'quadril · queda da própria altura · encurtado e rodado · escolhe o achado (colo, transtroc., subtroc.) · internação',
    m1: { reg: ['Q'], q: 2, m: 'queda da própria altura', ex: 6 }, m2: { escolher: /FEMUR PROXIMAL|COLO DO FEMUR|TRANSTROC|SUBTROC/, intern: 1, fn: function (o) { o.S.desf = 'intern'; } } },
  { id: 'tornozelo_fx', n: 'Fratura de tornozelo bi / trimaleolar', d: 'tornozelo · entorse · edema + equimose · escolhe o achado · tala suropodálica · internação ou eletiva (+ TC para programação) ou conservador · luxado: reduz → RX → depois escolhe',
    m1: { reg: ['T'], q: 2, m: 'entorse', ex: 6 }, m2: { escolher: /BIMALEOLAR|TRIMALEOLAR|FRATURA-LUXACAO|MALEOLO/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA SUROPODÁLICA'; },
      // usuário 01/12: TC para programação; luxado: exame → RX → reduz → RX + tala → ok → TC (não ficou bom: reduz de novo); nem tudo interna
      escolha: [['L', 'Luxado: redução + tala + RX de controle (depois escolha I/E/C)', '', function (o) { o.S.fase = 'inter'; o.PR('fratura', { anest: 'ANALGESIA E SEDAÇÃO', man: 'TRAÇÃO LONGITUDINAL COM CORREÇÃO DA DEFORMIDADE' });
                  o.S.procs.imob = true; o.S.imobTipo = 'TALA SUROPODÁLICA'; o.S.sol = []; o.S.agu = ['rxpos']; o.S.desf = ''; }],
                ['I', 'Internação + TC para programação', '', function (o) { o.S.fase = 'final'; o.S.agu = []; o.S.sol = []; D(o, 'intern', 'TALA SUROPODÁLICA'); tcProg(o); }, 'intern'],
                ['E', 'Cirurgia eletiva + TC para programação', '', function (o) { o.S.fase = 'final'; o.S.agu = []; o.S.sol = []; D(o, 'eletiva', 'TALA SUROPODÁLICA'); tcProg(o); }, 'eletiva'],
                ['C', 'Conservador: tala bota + retorno', '', function (o) { o.S.fase = 'final'; o.S.agu = []; o.S.sol = []; D(o, 'conserv', 'TALA SUROPODÁLICA'); }, 'conserv']] } },
  { id: 'tornozelo_cons', n: 'Fratura de tornozelo · tratamento conservador', d: 'tornozelo · entorse · edema + equimose · escolhe o maléolo · tala bota 4–6 semanas (escolhe) · retorno',
    m1: { reg: ['T'], q: 2, m: 'entorse', ex: 6 }, m2: { escolher: /MALEOLO (LATERAL|MEDIAL)/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA SUROPODÁLICA'; o.S.imobUn = 'SEMANAS'; o.S.desf = 'conserv'; },
      escolha: [['4', '4 semanas', '', sem('4')], ['6', '6 semanas', '', sem('6')]] } },
  { id: 'tibia', n: 'Fratura de diáfise da tíbia (moto)', d: 'perna · acidente motociclístico · deformidade + edema · tala inguinomaleolar · internação, eletiva ou conservador (escolhe)',
    m1: { reg: ['N'], q: 2, m: 'acidente motociclístico', ex: 6 }, m2: { escolher: /DIAFISE/, fn: function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA INGUINOMALEOLAR'; },   // usuário 01/12: só tíbia → tala IM (depende da fratura)
      escolha: [['I', 'Internação + cirurgia', '', function (o) { D(o, 'intern'); }, 'intern'], ['E', 'Cirurgia eletiva (retorno AMB/PS internação)', '', function (o) { D(o, 'eletiva'); }, 'eletiva'],
                ['C', 'Conservador: tala IM + retorno', '', function (o) { D(o, 'conserv', 'TALA INGUINOMALEOLAR'); }, 'conserv']] } },
  { id: 'femur_diaf', n: 'Fratura de diáfise do fêmur (moto)', d: 'coxa · acidente motociclístico · encurtado e rodado · tração cutânea · internação',
    m1: { reg: ['F'], q: 2, m: 'acidente motociclístico', ex: 6 }, m2: { ach: 'FRATURA DE DIÁFISE DO FÊMUR', intern: 1, fn: function (o) { o.PR('tracao', { tipo: 'CUTÂNEA' }); o.S.desf = 'intern'; } } },
  { id: 'exposta', n: 'Fratura exposta', d: 'qualquer região (marque antes) · exposição óssea na anamnese e no exame · antibiótico + antitetânica · internação na urgência · cirurgia: F fixação externa / O osteossíntese / A amputação',
    m1: { q: 2, m: '', ex: 5, exposta: 1 }, m1ini: function (o) { o.S.expIni = true; },
    m2: { escolher: /FRATURA/, fn: function (o) { o.S.expIni = true; o.S.desf = 'intern'; o.S.urg = true; },
      // usuário 01/12: depende — limpeza + fixação externa, osteossíntese se condições adequadas, ou amputação
      escolha: [['F', 'Limpeza cirúrgica + fixação externa', '', cirExp('LIMPEZA CIRÚRGICA + FIXAÇÃO EXTERNA')], ['O', 'Limpeza cirúrgica + osteossíntese', 'condições adequadas', cirExp('LIMPEZA CIRÚRGICA + OSTEOSSÍNTESE')],
                ['A', 'Amputação', '', cirExp('AMPUTAÇÃO')]] } },
  { id: 'supracondiliana', n: 'Fratura supracondiliana (criança)', d: 'cotovelo · queda sobre a mão espalmada · edema + equimose · pulso e neuro · achado · conduta pelo grau (tala ou cirurgia)',
    m1: { reg: ['K'], q: 2, m: 'queda sobre a mão espalmada', ex: 6, pedi: 1 }, m2: { ach: 'FRATURA SUPRACONDILIANA DO ÚMERO', fn: function (o) { o.S.pedi = true; },
      escolha: [['T', 'Tala axilopalmar + retorno', 'grau que dá para tratar sem cirurgia', function (o) { o.S.procs.imob = true; o.S.imobTipo = 'TALA AXILOPALMAR'; o.S.desf = 'conserv'; }],
                ['I', 'Tala axilopalmar + internação + cirurgia', 'grau cirúrgico', function (o) { D(o, 'intern', 'TALA AXILOPALMAR'); }, 'intern'],
                ['E', 'Tala axilopalmar + cirurgia eletiva', 'grau cirúrgico, sem urgência', function (o) { D(o, 'eletiva', 'TALA AXILOPALMAR'); }, 'eletiva']] } }   // usuário 01/12: supra sempre de tala até a cirurgia
];
/* v108: coluna (usuário, 01/12): fratura no RX → pede TC (conduta intermediária); a imobilização com tempo vem depois da TC.
   Suspeita sem fratura no RX → também TC. */
function aguardaTC(o) { o.S.fase = 'inter'; o.S.sol = ['tc']; o.S.agu = ['tc']; o.S.procs.imob = false; o.S.imobTipo = ''; o.S.imobSem = ''; o.S.desf = ''; }
function aposTC(tipo, n) { return function (o) { o.S.fase = 'final'; o.S.sol = []; o.S.agu = []; o.S.procs.imob = true; o.S.imobTipo = tipo; o.S.imobSem = n; o.S.imobUn = 'DIAS'; o.S.desf = 'conserv'; }; }
function colunaCombo(id, nome, col, re, imob) {
  return { id: id, n: 'Fratura de coluna ' + nome + ' · TC', d: 'coluna ' + nome + ' · suspeita de fratura · achado no RX → solicito TC · depois da TC: ' + imob.toLowerCase() + ' 90 ou 120 dias',
    m1: { col: col, q: 2, m: '', ex: 2 }, m2: { escolher: re, fn: aguardaTC,
      escolha: [['T', 'Solicito TC (aguardar)', 'padrão', aguardaTC], ['9', 'Já com a TC: ' + imob.toLowerCase() + ' 90 dias', '', aposTC(imob, '90')], ['1', 'Já com a TC: ' + imob.toLowerCase() + ' 120 dias', '', aposTC(imob, '120')]] } };
}
COMBOS.push(
  colunaCombo('cervical', 'cervical', 'C', /CERVICAL|ODONTOIDE|ATLAS|AXIS|C1|C2/, 'COLAR PHILADELPHIA'),
  colunaCombo('toracica', 'torácica', 'T', /TORACIC/, 'COLETE DE JEWETT'),
  colunaCombo('lombar', 'lombar', 'L', /LOMBAR/, 'COLETE DE JEWETT'),
  { id: 'coluna_susp', n: 'Suspeita de fratura de coluna · RX sem fratura → TC', d: 'coluna (marque o segmento antes) · dor à palpação · RX sem fratura · solicito TC',
    m1: { q: 2, m: '', ex: 2 }, m2: { normal: 1, fn: aguardaTC } });
/* a escolha pode depender do achado (ex.: metacarpo só pergunta no Bennett) */
function escolhaDe(c) { var e = c && c.m2 && c.m2.escolha; if (typeof e === 'function') { var a = ''; try { a = JSON.stringify(S.achs); } catch (x) {} return e(a) || null; } return e || null; }
function comboPorId(id) { return COMBOS.filter(function (c) { return c.id === id; })[0]; }
/* ---------- passos ---------- */
function opcoes() {
  var p = S.p, r = S.regs[S.exI];
  if (mom() === '2') {
    var rs = regsCd(), rr = rs[S.exI];
    if (p === 0) { var cb = comboPorId(S.combo);
      return ['Ficha anterior', rs.length ? 'Região lida: ' + rs.map(function (x) { return x.k + (x.side ? ' ' + x.side : ''); }).join(', ') + '. Enter segue para o RX, ou / para o combo.' : 'Cole a ficha do 1º momento no quadro "Anterior" e clique em Ler. (Se fez o 1º momento agora, a região já vem.)',
        [['/', cb && cb.m2 ? 'Combo: ' + cb.n : 'Combos'], ['⏎', 'Seguir para o RX']]]; }
    if (p === 1) { var L = S.lista; return ['Radiografia — ' + (rr ? rr.k + (rr.side ? ' ' + rr.side : '') : ''), 'Achados das próprias Condutas.' + (S.filtro ? ' (só os do combo)' : ''),
      L.map(function (a, i) { return [String(i + 1), a.toLowerCase()]; }).concat([['0', 'Sem fratura / luxação'], ['⏎', 'Pular']])]; }
    var ce = S.combo && comboPorId(S.combo), esc = escolhaDe(ce);
    if (p === 2 && esc && S.escolha) return ['Conduta — ' + ce.n, SUBESC[S.combo] || (S.combo === 'supracondiliana' ? 'Depende do grau: escolha.' : S.combo === 'metacarpo' ? 'Base do 1º metacarpo (Bennett): sem desvio → spica 4 ou 6 semanas; desvio articular > 1 mm ou instável → I.' : /^(cervical|toracica|lombar)$/.test(S.combo) ? 'Fratura no RX: TC primeiro (T). Já com a TC: 9 ou 1.' : 'Tempo da imobilização (conduta do serviço): escolha. Enter deixa em branco.'), esc.map(function (x) { return [x[0], x[1], x[2]]; }).concat([['⏎', 'Terminar aqui']])];
    if (p === 2) return ['Conduta', 'Aperta os botões das Condutas; o resto (retorno, imobilização, assistente) você completa lá.', [['I', 'Internação + cirurgia'], ['A', 'Alta'], ['R', 'Retorno em ambulatório'], ['⏎', 'Terminar aqui']]];
    return ['Pronto — complete e ajuste', 'Complete nas Condutas o que faltar (retorno, prazos, carga, assistente) e use o Copiar ficha.', [['Esc', 'Voltar um passo']]];
  }
  if (p === 0) return ['Lado', 'Primeiro o lado (marca na Anamnese). Coluna: C direto.', [['D', 'Direito'], ['E', 'Esquerdo'], ['C', 'Coluna (sem lado) →'], ['/', 'Combos']]];
  if (p === 1) {
    if (S.col) return ['Coluna: qual segmento?', '', [['C', 'Cervical'], ['T', 'Torácica'], ['L', 'Lombar']]];
    return ['Região — ' + (S.lado === 'D' ? 'direito' : S.lado === 'E' ? 'esquerdo' : 'coluna'), 'Uma ou mais; a mesma letra de novo tira. Enter segue.',
      Object.keys(REG).map(function (k) { return [k, REG[k][0]]; }).concat([['C', 'coluna →'], ['⏎', 'Seguir'], ['/', 'Combos']])];
  }
  if (p === 2) return ['Queixa', '', QUEIXA.map(function (q, i) { return [String(i + 1), q]; }).concat([['⏎', 'Pular']])];
  if (p === 3) return ['Mecanismo', '', MEC.map(function (m, i) { return [String(i + 1), m]; }).concat([['⏎', 'Pular']])];
  if (p === 4) return ['Quando · dor', 'H hoje · O ontem (outra data: escreva na Anamnese) · depois a dor 0–9 (0 = 10).', [['H', 'Hoje'], ['O', 'Ontem'], ['0-9', 'Dor (EVA)'], ['⏎', 'Seguir']]];
  if (p === 5) return ['Antecedentes', 'Comorbidades e medicações: marque na Anamnese.', [['N', 'Nega todos'], ['⏎', 'Seguir (preencher à mão)']]];
  if (p === 6 && S.pt) { var at = palpAtual();
    return ['Onde dói — ' + (r ? r.nome : ''), 'Um ou mais pontos (a 1ª tecla troca o ponto padrão; as seguintes somam). Edema e equimose acompanham o 1º ponto. Enter segue.',
      S.pts.map(function (x, i) { return [String(i + 1), (at.indexOf(x) >= 0 ? '✓ ' : '') + x]; }).concat([['⏎', 'Seguir']])]; }
  if (p === 6) { var o = EXN.map(function (x, i) { return [String(i + 1), x]; }); if (r && P6[r.ex]) o.push(['6', P6[r.ex][0], 'padrão da lesão']);
    return ['Exame — ' + (r ? r.nome : ''), 'Aplica no próprio Exame do PS; depois ajuste o que quiser lá.', o.concat([['⏎', 'Pular']])]; }
  if (p === 7) return ['Conduta inicial', 'O padrão das Condutas: solicito radiografias + analgesia + reavaliar após.', [['⏎', 'Solicito RX + analgesia (padrão)'], ['A', 'Alta já, sem RX']]];
  var cbm = S.combo && comboPorId(S.combo);
  return ['1º momento pronto', 'Copie a ficha.' + (cbm && cbm.m1fim ? ' Este combo já fecha com alta.' : ' Quando o RX chegar: botão "Em tempo" no topo → a barra segue para o RX e a conduta' + (cbm && cbm.m2 ? ' (o combo continua de onde parou).' : '.')), [['Esc', 'Voltar um passo']]];
}
function marcado() {
  if (!H.length && !S.regs.length && !S.combo) return '';
  var h = '<div class="tkM"><p class="tkMt">Marcado</p>';
  if (S.combo) h += '<div class="tkMi">Combo: ' + comboPorId(S.combo).n + '</div>';
  if (S.lado) h += '<div class="tkMi">Lado: ' + (S.lado === 'D' ? 'direito' : 'esquerdo') + '</div>';
  S.regs.forEach(function (r) { h += '<div class="tkMi">' + r.nome + (mom() === '1' ? '<button class="tkX" data-tira="' + r.nome + '" aria-label="Tirar ' + r.nome + '">×</button>' : '') + '</div>'; });
  Object.keys(S.achs).forEach(function (k) { h += '<div class="tkMi sub">RX: ' + S.achs[k].toLowerCase() + '</div>'; });
  var ult = H.slice(-4).reverse().map(function (x) { return x.rot; });
  if (ult.length) h += '<p class="tkMt">Últimas teclas</p>' + ult.map(function (t, i) { return '<div class="tkMi' + (i ? ' sub' : '') + '">' + t + (i ? '' : '<button class="tkX" data-desf="1" aria-label="Desfazer">⌫</button>') + '</div>'; }).join('');
  return h + '</div>';
}
function render() {
  var O = opcoes(), box = document.getElementById('tkBox'), M = mom();
  box.innerHTML = '<div class="tkHd"><p class="tkMom">' + (M === '1' ? '1º momento · anamnese + exame + conduta' : 'Em tempo · radiografia + conduta') + '</p>' +
    '<button type="button" class="tkFecha" data-fecha aria-label="Fechar a barra de teclas" title="Fechar (o botão ⌨ Teclas abre de novo)"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
    '<div class="tkPs">' + PASSOS[M].map(function (n, i) { return '<span class="' + (i === S.p ? 'on' : i < S.p ? 'ok' : '') + '">' + n + '</span>'; }).join('') + '</div>' +
    '<p class="tkT">' + O[0] + '</p>' + (O[1] ? '<p class="tkS">' + O[1] + '</p>' : '') +
    O[2].map(function (x) { return '<button class="tkOp" data-k="' + x[0] + '"><span class="tkK">' + x[0] + '</span><span>' + x[1] + (x[2] ? '<br><small>' + x[2] + '</small>' : '') + '</span></button>'; }).join('') +
    marcado() +
    (estreita() ? '<p class="tkR">Toque nas opções · <button type="button" class="tkMini" data-desf="1">↶ desfazer</button></p>'
      : '<p class="tkR"><span class="tkK sm">⌫</span> desfaz a última · <span class="tkK sm">Esc</span> volta o passo sem apagar · <span class="tkK sm">/</span> combos · as letras não valem dentro de um campo de texto</p>');
}
function carregarLista() {
  var rs = regsCd(), r = rs[S.exI]; var L = achadosDe(r);
  if (S.filtro) { var re = new RegExp(S.filtro); var f = L.filter(function (a) { return re.test(A(a)); }); if (f.length) L = f; }
  S.lista = L.slice(0, 9);
}
function seguir(p) {
  S.p = p; if (p !== 6) S.pt = false;
  if (mom() === '2') { if (p === 1) { ir('condutas'); carregarLista(); } if (p === 2) ir('condutas'); render(); return; }
  if (p >= 2 && p <= 5) ir('anamnese');
  if (p === 6) { ir('exame'); var r = S.regs[S.exI]; if (r) try { win('exame').go(r.ex, r.col ? 'X' : S.lado); } catch (e) {} }
  if (p === 7) ir('condutas');
  render();
}
/* ---------- desfazer ---------- */
function anSnap() { var w = win('anamnese'); try { return w.__anamnese.teste(function (o) { return JSON.stringify(o.S); }); } catch (e) { return null; } }
function exSnap() { var w = win('exame'); try { return w.eval('JSON.stringify(S.entries)'); } catch (e) { return null; } }
function cdSnap() { var w = win('condutas'); try { return w.__condutas.teste(function (o) { return JSON.stringify(o.S); }); } catch (e) { return null; } }
function guardar(rot) { if (semHist) return; H.push({ rot: rot, barra: JSON.stringify(S), an: anSnap(), ex: exSnap(), cd: cdSnap() }); }
function desfazer() {
  var h = H.pop(); if (!h) { toast('Nada para desfazer'); return; }
  ocupado = true; FIM = null;
  var wa = win('anamnese'), we = win('exame'), wc = win('condutas');
  try { if (h.an != null) wa.__anamnese.teste(function (o) { o.S = wa.JSON.parse(h.an); o.renderAll(); }); } catch (e) {}
  try { if (h.ex != null) we.eval('S.entries=JSON.parse(' + JSON.stringify(h.ex) + ');render()'); else if (we) we.eval('S.entries={};render()'); } catch (e) {}
  montar();
  setTimeout(function () {   // as Condutas voltam inteiras como estavam (depois que o Atendimento acertou as regiões)
    try { if (h.cd != null) wc.__condutas.proto(function (o) { var v = wc.JSON.parse(h.cd); Object.keys(o.S).forEach(function (k) { delete o.S[k]; }); Object.assign(o.S, v); }); } catch (e) {}
    var b = JSON.parse(h.barra); Object.keys(b).forEach(function (x) { S[x] = b[x]; });
    seguir(S.p); montar();
    ocupado = false; toast('Desfeito: ' + h.rot); FILA = []; drenar();
  }, 350);
}
function tirarRegiao(nome) {
  var j = S.regs.findIndex(function (x) { return x.nome === nome; }); if (j < 0) return;
  guardar('tirar ' + nome);
  apertar('anamnese', nome); S.regs.splice(j, 1);
  if (S.exI >= S.regs.length) S.exI = Math.max(0, S.regs.length - 1);
  if (!S.regs.length && S.p > 1) seguir(1); else render();
}
function valida(k) {   // a tecla faz alguma coisa neste passo? (só então entra no "desfazer")
  var O = opcoes()[2], ks = O.map(function (x) { return x[0]; });
  if (k === 'ENTER') return ks.indexOf('⏎') >= 0 && !(mom() === '1' && S.p === 1 && !S.regs.length && !S.col) && !(mom() === '2' && S.p === 0 && !regsCd().length);
  if (mom() === '1' && S.p === 4 && /^[0-9]$/.test(k)) return true;
  var o = O.filter(function (x) { return x[0] === k; })[0]; return o ? (o[1] || k) : false;
}
function tecla(k) {
  k = k.toUpperCase();
  if (ocupado || PEND) { if (k === 'ESCAPE' && ocupado) return; if (FILA.length < 12) FILA.push(k); return; }
  if (k === 'BACKSPACE') { desfazer(); return; }
  if (k === '/') { abrirBusca(); return; }
  var semGuardar = k === 'ESCAPE' || (mom() === '1' && (S.p === 1 || S.p === 0) && k === 'C' && !S.col);
  if (!semGuardar) { var v = valida(k); if (!v) return; guardar(k === 'ENTER' ? 'seguir' : /^[0-9]$/.test(k) && S.p === 4 && mom() === '1' ? 'dor ' + (k === '0' ? 10 : k) : (k + ' · ' + v)); }
  if (mom() === '2') teclaEmTempo(k); else teclaFaz(k);
}
function teclaEmTempo(k) {
  var p = S.p, n = +k, rs = regsCd();
  if (k === 'ESCAPE') { if (p > 0) seguir(p - 1); return; }
  if (p === 0) { if (k === 'ENTER') { S.exI = 0; seguir(1); } return; }
  if (p === 1) {
    var r = rs[S.exI];
    if (n >= 1 && n <= S.lista.length) marcarAchado(r, S.lista[n - 1]);
    else if (k === '0') rxNormal();
    else if (k !== 'ENTER') return;
    if (S.exI < rs.length - 1) { S.exI++; seguir(1); return; }
    if (FIM) { var f = FIM; FIM = null; S.filtro = ''; f(); return; }   // combo: a conduta vem junto
    seguir(2); return;
  }
  if (p === 2 && S.escolha) { var ce = comboPorId(S.combo), x = escolhaDe(ce).filter(function (y) { return y[0] === k; })[0];
    if (x) { cd(x[3]); if (x[4]) conduta(x[4]); else if (S.combo === 'exposta') conduta('intern'); else toast(S.combo === 'supracondiliana' ? 'Complete a duração da tala e o retorno nas Condutas' : (/^(cervical|toracica|lombar)$/.test(S.combo) ? (k === 'T' ? 'TC solicitada (conduta intermediária) — depois da TC, rode o combo de novo e escolha 9 ou 1' : x[1] + ' — complete o retorno e o assistente nas Condutas') : 'Imobilização: ' + x[1] + ' — complete o retorno e o assistente nas Condutas')); } else if (k !== 'ENTER') return; S.escolha = false; seguir(3); return; }
  if (p === 2) { if (k === 'I') conduta('intern'); else if (k === 'A') conduta('alta'); else if (k === 'R') conduta('conserv'); else if (k !== 'ENTER') return; seguir(3); }
}
function teclaFaz(k) {
  var p = S.p, n = +k;
  if (k === 'ESCAPE') { if (S.pt) S.pt = false; else if (S.col) S.col = false; else if (p > 0) seguir(p - 1); render(); return; }
  if (p === 0) { if (k === 'D' || k === 'E') { ir('anamnese'); esperar(function () { apertar('anamnese', k === 'D' ? 'Direito' : 'Esquerdo'); S.lado = k; seguir(1); }, 200); }
    else if (k === 'C') { ir('anamnese'); S.p = 1; S.col = true; render(); } return; }
  if (p === 1) {
    if (S.col) { if (COL[k]) { var jc = S.regs.findIndex(function (x) { return x.nome === COL[k][0]; }); apertar('anamnese', COL[k][0]); if (jc >= 0) S.regs.splice(jc, 1); else S.regs.push({ nome: COL[k][0], ex: COL[k][1], col: true }); S.col = false; } render(); return; }
    if (k === 'C') { S.col = true; render(); return; }
    if (REG[k]) { var ja = S.regs.findIndex(function (x) { return x.nome === REG[k][0]; });
      if (apertar('anamnese', REG[k][0])) { if (ja >= 0) { S.regs.splice(ja, 1); toast('Tirei ' + REG[k][0]); } else S.regs.push({ nome: REG[k][0], ex: REG[k][1] }); } else toast('Região não encontrada na Anamnese'); render(); return; }
    if (k === 'ENTER' && S.regs.length) { seguir(2); } return;
  }
  if (p === 2) { if (n >= 1 && n <= QUEIXA.length) { apertar('anamnese', QUEIXA[n - 1]); esperar(function () { seguir(3); }); } else if (k === 'ENTER') seguir(3); return; }
  if (p === 3) { if (n >= 1 && n <= MEC.length) { if (!apertar('anamnese', MEC[n - 1])) toast('Mecanismo não aparece nessa queixa'); seguir(4); } else if (k === 'ENTER') seguir(4); return; }
  if (p === 4) { if (k === 'H') { apertar('anamnese', 'Hoje'); } else if (k === 'O') { apertar('anamnese', 'Ontem'); } else if (/^[0-9]$/.test(k)) { apertar('anamnese', k === '0' ? '10' : k); seguir(5); } else if (k === 'ENTER') seguir(5); render(); return; }
  if (p === 5) { if (k === 'N') { apertar('anamnese', 'Nega todos'); seguir(6); } else if (k === 'ENTER') seguir(6); return; }
  if (p === 6 && S.pt) { if (n >= 1 && n <= S.pts.length) { ponto(S.pts[n - 1]); render(); } else if (k === 'ENTER') { S.pt = false; proxExame(); } return; }
  if (p === 6) { var r = S.regs[S.exI]; if (n >= 1 && n <= (r && P6[r.ex] ? 6 : 5)) { exame(n); if (n === 1) { esperar(proxExame, 300); return; }
      esperar(function () { S.pts = pontos(); S.ptMexeu = false; if (S.pts.length) { S.pt = true; render(); } else proxExame(); }, 300); } else if (k === 'ENTER') proxExame(); return; }
  if (p === 7) { if (k === 'A') { cd(function (o) { o.S.fase = 'final'; o.S.exs = []; o.S.desf = 'alta'; }); toast('Alta no 1º momento — complete as orientações nas Condutas'); } seguir(8); }
}
function proxExame() { if (S.exI < S.regs.length - 1) { S.exI++; seguir(6); } else seguir(7); }
function emCampo(t) { return t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); }
function onKey(e) {
  if (!document.body.classList.contains('tk-on')) return;
  if (document.getElementById('tkBusca').style.display === 'flex') return buscaKey(e);
  if (e.key === 'Escape' && emCampo(e.target)) { e.target.blur(); return; }
  if (emCampo(e.target) || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.repeat) { e.preventDefault(); return; }   // tecla segurada não repete a ação
  var k = e.key === 'Enter' ? 'ENTER' : e.key === 'Escape' ? 'ESCAPE' : e.key === 'Backspace' ? 'BACKSPACE' : e.key;
  if (k.length === 1 || k === 'ENTER' || k === 'ESCAPE' || k === 'BACKSPACE') { e.preventDefault(); e.stopPropagation(); tecla(k); }
}
/* as teclas valem também com o foco dentro dos quadros (Anamnese, Exame, Condutas) */
function ligarQuadros() { [].slice.call(document.querySelectorAll('#quadros iframe')).forEach(function (f) { if (f._tk) return; try { f.contentDocument.addEventListener('keydown', onKey, true); f._tk = 1; } catch (e) {} }); }
setInterval(ligarQuadros, 800);
document.addEventListener('keydown', onKey, true);
/* trocar de momento ou "Novo paciente": a barra acompanha (o combo do 1º momento segue para o Em tempo) */
document.addEventListener('click', function (e) {
  var m = e.target.closest && e.target.closest('[data-mom]'); if (m) { setTimeout(function () { var keep = mom() === '2' ? { combo: S.combo, lado: S.lado, regs: S.regs } : {}; S = Object.assign(novoS(), keep); H = []; FIM = null; FILA = []; render(); }, 200); return; }
  var nb = e.target.closest && e.target.closest('#novoPac');   // o app pede dois toques: a barra zera junto, só quando o app limpa de fato
  if (nb && nb.classList.contains('armado')) setTimeout(function () { S = novoS(); H = []; FIM = null; FILA = []; fechaBusca(); render(); toast('Novo paciente: barra zerada'); }, 400);
}, true);
/* ---------- busca de combos ("/") ---------- */
var sel = 0;
function lista() { var M = mom(); return COMBOS.filter(function (c) { return M === '1' || c.m2; }); }
function filtra() { var q = A(document.getElementById('tkQ').value).split(/\s+/).filter(Boolean); var L = lista();
  if (mom() === '2' && S.combo) L.sort(function (a, b) { return (b.id === S.combo) - (a.id === S.combo); });
  var nota = function (c) { var n = A(c.n); return q.filter(function (w) { return n.indexOf(w) >= 0; }).length; };   // o que bate no nome vem antes
  return L.filter(function (c) { var t = A(c.n + ' ' + c.d); return q.every(function (w) { return t.indexOf(w) >= 0; }); })
    .map(function (c, i) { return [c, nota(c), i]; }).sort(function (x, y) { return y[1] - x[1] || x[2] - y[2]; }).map(function (x) { return x[0]; }); }
function desBusca() { var R = filtra(); sel = Math.min(sel, Math.max(0, R.length - 1));
  document.getElementById('tkRes').innerHTML = R.map(function (c, i) { return '<div class="tkRi' + (i === sel ? ' on' : '') + '" data-i="' + i + '"><b>' + c.n + (c.id === S.combo && mom() === '2' ? ' · o do 1º momento' : '') + '</b><small>' + c.d + '</small></div>'; }).join('') || '<div class="tkRi">nada encontrado</div>'; }
function abrirBusca() { var b = document.getElementById('tkBusca'); b.style.display = 'flex'; var q = document.getElementById('tkQ'); q.value = ''; sel = 0;
  q.placeholder = mom() === '2' ? 'Em tempo: rádio, fêmur, tornozelo, sem fratura…' : 'Combo: rádio, fêmur prox, entorse, lombalgia…'; desBusca(); setTimeout(function () { q.focus(); }, 10); }
function fechaBusca() { document.getElementById('tkBusca').style.display = 'none'; }
function seqTeclas(seq, fim) { var i = 0; (function passo() { if (i < seq.length) { teclaFaz(seq[i++]); setTimeout(passo, 380); return; } fim(); })(); }
function aplica(c) {
  fechaBusca();
  if (mom() === '2') return aplicaEmTempo(c);
  var m = c.m1;
  if (!m.col && !S.lado) { toast('Escolha o lado primeiro (D ou E)'); return; }
  if (!m.reg && !m.col && !S.regs.length) { toast('Marque a região antes (letra) e depois o combo'); return; }
  guardar('combo ' + c.n); semHist = true; ocupado = true; S.combo = c.id;
  var seq = [];
  if (S.p > 1) S.p = 1;
  if (S.p === 0 && m.col) seq.push('C', m.col);
  else if (m.reg) m.reg.forEach(function (k) { if (!S.regs.some(function (r) { return r.nome === REG[k][0]; })) seq.push(k); });
  seq.push('ENTER', String(m.q));
  seqTeclas(seq, function () {
    if (m.m) { var mi = MEC.indexOf(m.m); if (mi >= 0) teclaFaz(String(mi + 1)); else { apertar('anamnese', m.m); seguir(4); } } else seguir(4);
    setTimeout(function () {
      apertar('anamnese', 'Hoje'); if (m.exposta) apertar('anamnese', 'Exposição óssea'); if (m.alerta) apertar('anamnese', 'Perguntei: nega os não marcados');
      seguir(5); seguir(6);
      setTimeout(function () {
        exame(m.ex, m.exposta ? { exposta: 1 } : null);
        if (m.pt) { S.ptMexeu = false; ponto(m.pt); }
        if (m.pedi) cd(function (o) { o.S.pedi = true; });
        if (c.m1ini) cd(c.m1ini);
        if (c.m1fim) cd(function (o) { c.m1fim(o, o.S.regs[0]); });
        S.p = 8; ir(c.m1fim ? 'condutas' : 'anamnese');
        semHist = false; ocupado = false; render(); montar(); drenar();
        toast(c.m1fim ? 'Combo aplicado (1º momento com alta) — confira a dor (EVA), antecedentes e o assistente. ⌫ desfaz tudo.'
          : 'Combo aplicado — falta a dor (EVA) e os antecedentes na Anamnese. Depois do RX: "Em tempo". ⌫ desfaz tudo.');
      }, 500);
    }, 450);
  });
}
function aplicaEmTempo(c) {
  var rs = regsCd(); if (!rs.length) { toast('Leia a ficha anterior primeiro (quadro "Anterior")'); return; }
  var m = c.m2; guardar('combo em tempo ' + c.n); S.combo = c.id;
  var r = rs[0];
  function fim() { cd(function (o) { m.fn(o, o.S.regs[0]); });
    var a = S.achs[r.k + r.side];
    if (a && m.intern) { var ci = cirDe(a, r.side); if (ci) cd(function (o) { if (!o.S.cirNome) o.S.cirNome = ci; }); }
    var es = escolhaDe(c); S.escolha = !!es; ir('condutas'); S.p = es ? 2 : 3; render(); montar();
    toast(es ? 'Achado marcado — escolha: ' + es.map(function (x) { return x[0] + ' (' + x[1].toLowerCase() + ')'; }).join(' ou ') : 'Combo aplicado — complete retorno, prazos e assistente nas Condutas. ⌫ desfaz.'); }
  if (m.normal) { rxNormal(); return setTimeout(fim, 150); }
  if (m.ach) { marcarAchado(r, m.ach); return setTimeout(fim, 150); }
  S.filtro = m.escolher.source; S.exI = 0; FIM = fim; seguir(1);
  toast('Escolha o achado (número) — o resto do combo vem em seguida');
}
function buscaKey(e) { e.stopPropagation(); if (e.key === 'Escape') { fechaBusca(); return; } if (e.key === 'ArrowDown') { sel++; desBusca(); e.preventDefault(); return; } if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); desBusca(); e.preventDefault(); return; } if (e.key === 'Enter') { var R = filtra(); if (R[sel]) aplica(R[sel]); e.preventDefault(); } }
/* ---------- tela ---------- */
var css = document.createElement('style');
css.textContent = '.tkHd{display:flex;align-items:flex-start;gap:8px;position:sticky;top:-12px;margin:-12px -12px 6px;padding:12px 8px 6px 12px;background:var(--surface,#fff);z-index:1}.tkHd .tkMom{flex:1;margin:4px 0 0}' +
  '.tkFecha{flex:none;width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--line,#ccd);border-radius:10px;background:var(--surface-2,#f2f4f8);color:inherit;cursor:pointer}.tkFecha:hover{border-color:var(--accent,#1a6bd6);color:var(--accent,#1a6bd6)}' +
  '.tkMini{min-height:44px;padding:0 12px;border:1px solid var(--line,#ccd);border-radius:10px;background:none;color:inherit;font:inherit;cursor:pointer}' +
  '@media (max-width:899px){html body.tk-on{padding-right:0!important}#tkBox{top:auto!important;left:0;width:auto!important;max-height:58vh;border-left:0!important;border-top:1px solid var(--line,#ccd);border-radius:16px 16px 0 0;box-shadow:0 -8px 28px rgba(10,20,40,.22);padding-bottom:calc(16px + env(safe-area-inset-bottom))!important}#tkBox::before{content:"";display:block;width:40px;height:4px;border-radius:2px;background:var(--line,#ccd);margin:-4px auto 6px}.tkHd{top:-12px}#tkToast{left:50%!important;max-width:88vw!important;bottom:calc(58vh + 10px)!important}}' +
  'body.tk-on{padding-right:330px!important}body:not(.tk-on) #tkBox{display:none}#tkLiga{min-height:44px}#tkBox{position:fixed;top:0;right:0;bottom:0;width:320px;overflow:auto;background:var(--surface,#fff);border-left:1px solid var(--line,#ccd);padding:12px 12px 20px;z-index:50;font:14px/1.4 var(--f-body,system-ui)}' +
  '.tkMom{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--accent,#1a6bd6);font-weight:700;margin:0 0 6px}' +
  '.tkPs{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}.tkPs span{font-size:11px;padding:2px 7px;border-radius:999px;background:var(--surface-2,#eef)}.tkPs span.on{background:var(--accent,#1a6bd6);color:#fff}.tkPs span.ok{color:var(--accent,#1a6bd6)}' +
  '.tkM{border-top:1px solid var(--line,#ccd);margin-top:10px;padding-top:6px}.tkMt{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#667);margin:6px 0 2px}.tkMi{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px;min-height:32px}.tkMi.sub{color:var(--muted,#667);padding-left:10px}.tkX{min-width:44px;min-height:32px;border:1px solid var(--line,#ccd);background:none;border-radius:8px;cursor:pointer;font:inherit;color:inherit}.tkX:hover{border-color:#c33;color:#c33}' +
  '.tkT{font-weight:700;font-size:15px;margin:4px 0}.tkS{color:var(--muted,#667);font-size:12.5px;margin:0 0 8px}.tkR{color:var(--muted,#667);font-size:12px;margin-top:10px}' +
  '.tkOp{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:1px solid var(--line,#ccd);background:var(--surface,#fff);color:inherit;border-radius:10px;padding:7px 9px;margin:5px 0;min-height:44px;cursor:pointer;font:inherit}.tkOp:hover{border-color:var(--accent,#1a6bd6)}.tkOp small{color:var(--muted,#667)}' +
  '.tkK{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 6px;border-radius:7px;background:#0f2a4a;color:#fff;font-weight:700;font-family:var(--f-mono,monospace);flex:none}.tkK.sm{min-width:22px;height:20px;font-size:11px;border-radius:5px}' +
  '#tkBusca{position:fixed;inset:0;background:rgba(10,20,40,.35);display:none;align-items:flex-start;justify-content:center;padding-top:10vh;z-index:60}#tkBusca .bx{background:var(--surface,#fff);border-radius:12px;width:min(620px,92vw);padding:12px;max-height:78vh;overflow:auto}#tkQ{width:100%;font:inherit;font-size:16px;padding:10px 12px;border:1px solid var(--accent,#1a6bd6);border-radius:8px}.tkRi{padding:8px 10px;border-radius:8px;margin-top:4px;cursor:pointer}.tkRi.on{background:var(--accent-soft,#e6efff)}.tkRi small{display:block;color:var(--muted,#667)}' +
  '#tkToast{position:fixed;bottom:16px;left:calc(50% - 165px);transform:translateX(-50%);background:#0f2a4a;color:#fff;padding:8px 14px;border-radius:8px;display:none;z-index:70;max-width:60vw}';
document.head.appendChild(css);
var box = document.createElement('aside'); box.id = 'tkBox'; document.body.appendChild(box);
var bu = document.createElement('div'); bu.id = 'tkBusca'; bu.innerHTML = '<div class="bx"><input id="tkQ"><div id="tkRes"></div></div>'; document.body.appendChild(bu);
var to = document.createElement('div'); to.id = 'tkToast'; document.body.appendChild(to);
box.addEventListener('click', function (e) { if (e.target.closest('[data-fecha]')) { fechar(); return; } var x = e.target.closest('[data-tira],[data-desf]'); if (x) { if (ocupado) return; if (x.dataset.desf) desfazer(); else tirarRegiao(x.dataset.tira); return; }
  var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k; if (k === '⏎') k = 'ENTER'; if (k === 'Esc') k = 'ESCAPE'; if (k === '0-9') return; tecla(k); });
/* v106: no celular a barra é uma folha embaixo — arrastar para baixo e o voltar fecham (motor sot-gestos.js, como nos apps) */
if (window.SOTGESTOS) {
  SOTGESTOS.folha(box, function () { fechar(); }, function () { return estreita() && document.body.classList.contains('tk-on'); });
  SOTGESTOS.aoVoltar(function () { if (document.getElementById('tkBusca').style.display === 'flex') { fechaBusca(); return true; } if (estreita() && document.body.classList.contains('tk-on')) { fechar(); return true; } return false; });
}
document.getElementById('tkQ').addEventListener('input', function () { sel = 0; desBusca(); });
document.getElementById('tkRes').addEventListener('click', function (e) { var r = e.target.closest('[data-i]'); if (r) aplica(filtra()[+r.dataset.i]); });
bu.addEventListener('click', function (e) { if (e.target.id === 'tkBusca') fechaBusca(); });
render();
/* liga/desliga: lembra no aparelho; sem escolha, liga só em tela larga */
var LIG = 'sot-teclas-ps';
function estreita() { return window.innerWidth < 900; }
/* v106: no celular (tela estreita) a barra nunca abre sozinha (antes, um toque em "⌨ Teclas" ficava guardado e a barra espremia a tela toda) */
function ligada() { if (estreita()) return false; var v = null; try { v = localStorage.getItem(LIG); } catch (e) {} return v === '1' || (v === null && window.innerWidth >= 1100); }
function fechar() { if (!estreita()) try { localStorage.setItem(LIG, '0'); } catch (e) {} aplicaLig(false); }
function aplicaLig(on) { document.body.classList.toggle('tk-on', on); var b = document.getElementById('tkLiga'); if (b) b.setAttribute('aria-pressed', String(on)); }
(function () {
  var nv = document.getElementById('novoPac'), b = document.createElement('button');
  b.id = 'tkLiga'; b.type = 'button'; b.className = 'btn'; b.title = 'Teclas e combos (/ busca · ⌫ desfaz)'; b.textContent = '⌨ Teclas';
  if (nv && nv.parentNode) nv.parentNode.insertBefore(b, nv.nextSibling); else document.body.appendChild(b);
  b.onclick = function () { var on = !document.body.classList.contains('tk-on'); if (!estreita()) try { localStorage.setItem(LIG, on ? '1' : '0'); } catch (e) {} aplicaLig(on); };
  aplicaLig(ligada());
})();
window.__teclas = { tecla: tecla, get S() { return S; }, COMBOS: COMBOS };
})();
