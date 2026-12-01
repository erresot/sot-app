/* SOT — CIRURGIAS DE HOJE (v104): faixa no topo do Pós-op e da Descrição cirúrgica.
   Toque no paciente do mapa do dia → o programa já se prepara (procedimento e lado; o Pós-op também a data).
   Os dados vêm do app (window.parent.cirurgiasDoDia: Agenda guardada no aparelho + internograma) — sem login funciona;
   aberto fora do app ou sem cirurgias do dia, a faixa não aparece e o programa fica como sempre.
   Nome vago no mapa (ex.: "fêmur proximal") → não chuta: abre a busca com as opções. O lado é sempre conferido. */
(function (G) {
'use strict';
var A = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); };
var PARE = { DE: 1, DA: 1, DO: 1, DAS: 1, DOS: 1, E: 1, EM: 1, A: 1, O: 1, AS: 1, OS: 1, COM: 1, SEM: 1, NA: 1, NO: 1, POR: 1, PARA: 1, '+': 1, X: 1 };
/* lado escrito de qualquer jeito: "À ESQUERDA", "ESQ", "(E)", "LADO D", "... D" no fim, "BILAT" */
var RE_B = /\bBILAT(?:ERAL)?\b|\bAMBOS\b/, RE_D = /\bDIREIT[OA]\b|\bDIR\.?(?=\s|$|[),.;])|\(\s*D\s*\)|\bLADO\s+D\b|\s[ÀA]?\s*D\s*$/, RE_E = /\bESQUERD[OA]\b|\bESQ\.?(?=\s|$|[),.;])|\(\s*E\s*\)|\bLADO\s+E\b|\s[ÀA]?\s*E\s*$/;
/* "D"/"E" solto no fim só vale como lado quando o resto fala de osso, articulação ou procedimento ortopédico ("vitamina d" não) */
var RE_ORTO = /FEMUR|TIBIA|FIBULA|UMER|RADIO|ULNA|CLAVIC|ESCAPUL|PATELA|CALCAN|TALUS|TALO\b|METATAR|METACARP|FALANG|ESCAF|PELVE|ACETAB|QUADRIL|JOELHO|TORNOZ|OMBRO|COTOVEL|PUNHO|MAO\b|PE\b|DEDO|HALUX|COLUNA|OSTEO|ARTRO|FIXA|SINTESE|REDUC|LIGAMENT|TENO|TEND|MENISC|PROTESE|AMPUT|DESBRID|LIMPEZA|ENXERT|PLACA|HASTE|PARAFUS|FIOS?\b|\b(ATQ|PTQ|ATJ|PTJ|OS|RAFI|RMS|LCA|LCP|DHS|PFN|TEN|FX|FK)\b/;
function lado(p) { var u = A(p).replace(/\s+/g, ' ').trim(); var b = RE_B.test(u), d = RE_D.test(u), e = RE_E.test(u);
  if (!RE_ORTO.test(u.replace(/\s[ÀA]?\s*[DE]\s*$/, ''))) { var semFim = u.replace(/\s[ÀA]?\s*[DE]\s*$/, ' '); d = RE_D.test(semFim); e = RE_E.test(semFim); } return b || (d && e) ? 'B' : d ? 'D' : e ? 'E' : ''; }
function semLado(p) { return String(p || '').replace(/\s*,?\s*(?:[ÀA]\s+|DO\s+LADO\s+|LADO\s+)?(DIREIT[OA]|ESQUERD[OA]|BILATERAL|BILAT\.?|DIR\.?|ESQ\.?)(?=\s|$|[),.;])/gi, '').replace(/\s*\(\s*[DEde]\s*\)/g, '').replace(/\s+(?:[ÀA]\s+)?[DEde]\s*$/, '').replace(/\s+/g, ' ').trim(); }
/* abreviações comuns no mapa → palavras dos nomes dos modelos/procedimentos */
var ABREV = { ATQ: 'ARTROPLASTIA TOTAL QUADRIL', PTQ: 'ARTROPLASTIA TOTAL QUADRIL', ATJ: 'ARTROPLASTIA TOTAL JOELHO', PTJ: 'ARTROPLASTIA TOTAL JOELHO', RAFI: 'REDUCAO FIXACAO',
  OS: 'OSTEOSSINTESE', OSTEO: 'OSTEOSSINTESE', OSTEOSSINT: 'OSTEOSSINTESE', PROX: 'PROXIMAL', DIST: 'DISTAL', DIAF: 'DIAFISE', FX: 'FRATURA', LCA: 'LIGAMENTO CRUZADO ANTERIOR',
  RMS: 'RETIRADA MATERIAL SINTESE', TORN: 'TORNOZELO', FEM: 'FEMUR', UMER: 'UMERO', ARTROSC: 'ARTROSCOPIA', ARTROPL: 'ARTROPLASTIA', TTO: 'TRATAMENTO', FIX: 'FIXACAO', EXT: 'EXTERNO' };
function palavras(p) {
  var ws = A(semLado(p)).replace(/[^A-Z0-9 ]/g, ' ').split(/\s+/), out = [];
  ws.forEach(function (w) { (ABREV[w] || w).split(' ').forEach(function (x) { if (x.length > 1 && !PARE[x] && out.indexOf(x) < 0) out.push(x); }); });
  return out;
}
/* melhor item da lista pelo nome do procedimento: {item, nota, empate} — empate = há outro com a mesma nota */
function melhor(proc, itens, texto) {
  var ws = palavras(proc); if (!ws.length) return null;
  var nota = itens.map(function (it) { var t = ' ' + A(texto(it)).replace(/[^A-Z0-9 ]/g, ' ') + ' '; var n = 0; ws.forEach(function (w) { if (t.indexOf(' ' + w) >= 0) n++; }); return [it, n]; })
    .filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; });
  if (!nota.length) return null;
  var emp = nota.filter(function (x) { return x[1] === nota[0][1]; }).map(function (x) { return x[0]; });
  // só serve para escolher sozinho quando TODAS as palavras do mapa estão no nome e não há empate (3 de 4 já escolheu "fêmur distal" para "rádio distal")
  return { item: nota[0][0], nota: nota[0][1], total: ws.length, empate: emp, certo: nota[0][1] === ws.length && emp.length === 1 };
}
/* sugestões quando o nome não decide (v113): itens com mais palavras em comum, comparando o começo das palavras
   ("RECONSTRUCAO" acha "reconstrução", "OSTEOSSINT" acha "osteossíntese"); [] se nada parecido */
var GERAIS = { CIRUR: 1, TRATA: 1, CORRE: 1, PROCE: 1, LADO: 1, ESQUE: 1, DIREI: 1 };
function sugestoes(proc, itens, texto, n) {
  // texto(it) pode devolver [nome, resto]: palavra no nome vale 2, no resto 1
  var ws = palavras(proc).map(function (w) { return w.slice(0, 6); }).filter(function (w) { return !GERAIS[w.slice(0, 5)]; }); if (!ws.length) return [];
  var T = function (x) { return ' ' + A(x).replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' '; };
  return itens.map(function (it, i) { var t = texto(it), a = T(Array.isArray(t) ? t[0] : t), b = Array.isArray(t) ? T(t[1]) : ' ', k = 0;
      ws.forEach(function (w) { if (a.indexOf(' ' + w) >= 0) k += 2; else if (b.indexOf(' ' + w) >= 0) k += 1; }); return [it, k, i]; })
    .filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1] || a[2] - b[2]; }).slice(0, n || 4).map(function (x) { return x[0]; });
}
/* procedimento do mapa às vezes vem com a idade na frente ("69, PRÓTESE ...") */
function limpaProc(p) { return String(p || '').replace(/^\s*\d{1,3}\s*(?:ANOS?|A)?\s*[,;-]\s*/i, '').trim(); }
/* v114: dia 0 = hoje, 1 = amanhã (deixar pronto na véspera). A data de hoje é a do app (a mesma dos testes). */
function isoDia(n) { var P = G.parent && G.parent !== G ? G.parent : G, h; try { h = typeof P.hojeISO === 'function' ? P.hojeISO() : ''; } catch (e) { h = ''; }
  var d = h ? new Date(+h.slice(0, 4), +h.slice(5, 7) - 1, +h.slice(8, 10)) : new Date(); d.setDate(d.getDate() + (n || 0));
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function lista(dia) { try { var iso = isoDia(dia || 0), L = (G.parent && G.parent !== G && typeof G.parent.cirurgiasDoDia === 'function') ? G.parent.cirurgiasDoDia(iso) || [] : [];
  return L.map(function (c) { var o = {}; for (var k in c) o[k] = c[k]; o.proc = limpaProc(c.proc); o.data = iso; o.dia = dia || 0; return o; }); } catch (e) { return []; } }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
/* desenha a faixa em el; aoEscolher(c) devolve o aviso (texto) que aparece no cartão */
var DIA = 0;   // dia mostrado na faixa (fica enquanto o programa está aberto)
function faixa(el, aoEscolher) {
  if (!el) return;
  var LS = [lista(0), lista(1)];
  if (!LS[0].length && !LS[1].length) { el.hidden = true; el.innerHTML = ''; return; }
  if (!LS[DIA].length) DIA = LS[0].length ? 0 : 1;   // sem cirurgia hoje → mostra amanhã
  var L = LS[DIA];
  var sel = -1, avisos = {}, sugs = {};
  var desenha = function () {
    el.hidden = false;
    el.innerHTML = '<div class="cd-top"><b>Cirurgias de</b><span class="cd-dias">' + ['hoje', 'amanhã'].map(function (n, d) { return '<button type="button" data-dia="' + d + '" class="' + (d === DIA ? 'on' : '') + '"' + (LS[d].length ? '' : ' disabled') + '>' + n + ' (' + LS[d].length + ')</button>'; }).join('') + '</span><span>toque no paciente: procedimento e lado já vêm — confira sempre o lado</span><button type="button" class="cd-x" title="Esconder">×</button></div><div class="cd-l">' +
      L.map(function (c, i) {
        return '<button type="button" class="cd-c' + (i === sel ? ' on' : '') + '" data-cd="' + i + '"><small>' + esc([c.leito, c.nome, c.idade ? c.idade + 'a' : '', c.hora].filter(Boolean).join(' · ')) + '</small>' +
          '<b>' + esc(c.proc) + '</b><small>' + esc(c.ass ? 'Dr ' + String(c.ass).replace(/^\s*DR[A]?\.?\s+/i, '') : '') + (c.fonte === 'internograma' ? ' · do internograma' : '') + '</small>' +
          (avisos[i] ? '<em class="' + (avisos[i].charAt(0) === '⚠' ? 'w' : '') + '">' + esc(avisos[i]) + '</em>' : '') + '</button>';
      }).join('') + '</div>' +
      (sel >= 0 && sugs[sel] && sugs[sel].length ? '<div class="cd-sug"><span>Sugestões para “' + esc(L[sel].proc) + '”:</span>' + sugs[sel].map(function (x, k) { return '<button type="button" data-sg="' + k + '">' + esc(x.n) + '</button>'; }).join('') + '</div>' : '');
    el.querySelector('.cd-x').onclick = function () { el.hidden = true; };
    [].forEach.call(el.querySelectorAll('[data-dia]'), function (b) { b.onclick = function () { if (+b.dataset.dia === DIA) return; DIA = +b.dataset.dia; faixa(el, aoEscolher); }; });
    [].forEach.call(el.querySelectorAll('[data-cd]'), function (b) { b.onclick = function () { sel = +b.dataset.cd; var r = aoEscolher(L[sel]) || ''; if (typeof r === 'object') { avisos[sel] = r.msg || ''; sugs[sel] = r.sug || []; } else { avisos[sel] = r; sugs[sel] = []; } desenha(); }; });
    [].forEach.call(el.querySelectorAll('[data-sg]'), function (b) { b.onclick = function () { var x = sugs[sel][+b.dataset.sg]; avisos[sel] = x.ir() || ('→ ' + x.n); sugs[sel] = []; desenha(); }; });
  };
  desenha();
}
var CSS = '.cd-faixa{margin:10px 16px;padding:10px 12px;border:1px solid var(--line,#c9d6ea);border-radius:12px;background:var(--surface-2,#eef4ff);font:14px/1.35 var(--f-body,system-ui)}' +
  '.cd-top{display:flex;gap:8px;align-items:center;margin-bottom:8px}.cd-top span{color:var(--muted,#556);font-size:12.5px}.cd-x{margin-left:auto;min-width:44px;min-height:36px;border:1px solid var(--line,#c9d6ea);background:none;border-radius:8px;cursor:pointer;color:inherit}' +
  '.cd-l{display:flex;gap:8px;flex-wrap:wrap}.cd-c{flex:1;min-width:240px;min-height:44px;text-align:left;background:var(--surface,#fff);color:inherit;border:1px solid var(--line,#c9d6ea);border-radius:10px;padding:8px 10px;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:2px}' +
  '.cd-dias{display:flex;gap:4px}.cd-dias button{min-height:36px;padding:0 12px;border:1.5px solid var(--line,#c9d6ea);background:var(--surface,#fff);color:inherit;border-radius:999px;font:600 13px/1 inherit;cursor:pointer}.cd-dias button.on{background:var(--accent,#1a6bd6);border-color:var(--accent,#1a6bd6);color:#fff}.cd-dias button:disabled{opacity:.45;cursor:default}' +
  '.cd-sug{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;font-size:12.5px;color:var(--muted,#556)}.cd-sug button{min-height:40px;padding:4px 12px;border:1.5px solid var(--accent,#1a6bd6);color:var(--accent,#1a6bd6);background:var(--surface,#fff);border-radius:999px;font:600 13px/1.2 inherit;cursor:pointer}' +
  '.cd-c.on{border:2px solid var(--accent,#1a6bd6)}.cd-c small{color:var(--muted,#556);font-size:12.5px}.cd-c em{font-style:normal;font-size:12.5px;color:var(--accent,#1a6bd6)}.cd-c em.w{color:#a15c00}';
function montar(aoEscolher, antes) {
  try {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var el = document.createElement('div'); el.className = 'cd-faixa'; el.hidden = true;
    var ref = antes || document.body.firstElementChild; ref.parentNode.insertBefore(el, ref);
    faixa(el, aoEscolher);
    // a lista muda ao longo do dia: redesenha ao voltar para o programa (sem perder a escolha feita) e a cada 2 min
    var ult = JSON.stringify([lista(0), lista(1)]), confere = function () { var n = JSON.stringify([lista(0), lista(1)]); if (n !== ult) { ult = n; faixa(el, aoEscolher); } };
    G.addEventListener('focus', confere); G.setInterval(confere, 120000);
    return el;
  } catch (e) { return null; }
}
G.SOTCIRDIA = { isoDia: isoDia, sugestoes: sugestoes, limpaProc: limpaProc, lista: lista, lado: lado, semLado: semLado, palavras: palavras, melhor: melhor, faixa: faixa, montar: montar };
})(typeof window !== 'undefined' ? window : globalThis);
