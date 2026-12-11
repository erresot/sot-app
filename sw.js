/* SOT APP — funcionamento offline. O número da versão é carimbado pelo build (python3 build.py N). */
var V = 'sot-v128';
var C_OCR = 'sot-ocr-1';        // leitor de fotos (12 MB): NÃO é apagado quando sai versão nova. Se trocar os arquivos do leitor, mude este nome.
var C_3D = 'sot-3d-1';          // v94: three.js do boneco 3D (1,3 MB) — não muda entre versões, não baixa de novo
var C_FONTES = 'sot-fontes-2';  // letras dos programas (arquivos locais em hub/fonts): não mudam entre versões
var ESSENCIAL = ['./', 'index.html', 'evo.html', 'GUIA.html', 'sot-campos.js', 'sot-pessoa.js', 'sot-datas.js', 'sot-med.js', 'sot-exames.js', 'sot-escala.js', 'sot-linha.js', 'sot-contadores.js', 'sot-ficha.js', 'sot-moldes.js', 'sot-kanban.js', 'sot-base.js', 'sot-regioes.js', 'sot-frases.js', 'sot-retorno.js', 'sot-cirdia.js', 'sot-gestos.js', 'sot-imob.js', 'sot-preop.js', 'sot-corpo3d.js', 'sot-trava.js', 'sot-mecanismo.js', 'sot-icones.js', 'sot-barra.js', 'sot-enf.js', 'sot-mat.js', 'sot-orto.js', 'sync.js', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
var TRES = ['hub/3d/three-r128.min.js', 'hub/3d/three-r160.module.min.js'];
var RESTO = ['hub/atendimento.html', 'hub/teclas-ps.js', 'hub/dermatomos.js', 'hub/kanban.html', 'hub/anamnese.html', 'hub/avaliacao.html', 'hub/condutas.html', 'hub/condutas-guia.html', 'hub/desccir.html', 'hub/fios.html', 'hub/evoamb.html', 'hub/exame.html', 'hub/exames.html', 'hub/mapa.html', 'hub/ambint.html', 'hub/novopac.html', 'hub/posop.html', 'hub/retornos.html', 'hub/cid10.txt', 'hub/ocr/sot-ocr.js', 'hub/sot-tema.css', 'hub/relatorio.html', 'hub/atualizador.html',   // v64: relatório (870 KB) também vai em segundo plano — abre sem internet desde a 1ª vez

  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
var modoLento = 0;
var LIMITE_MS = 3500;           // internet lenta: depois disso usa a cópia guardada (e atualiza por trás)

function guardarTodos(nome, lista) {
  return caches.open(nome).then(function (c) {
    return Promise.all(lista.map(function (u) {
      return c.match(u).then(function (tem) { return tem || c.add(new Request(u, { cache: 'reload' })).catch(function () {}); });
    }));
  });
}
self.addEventListener('install', function (e) { e.waitUntil(guardarTodos(V, ESSENCIAL).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== V && x !== C_OCR && x !== C_FONTES && x !== C_3D; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
// a página pede o resto (programas do OrthoHub) depois de abrir, para não atrasar a troca de versão
var FONTES = ['400', '500', '600', '700'].map(function (w) { return 'hub/fonts/plex-sans-' + w + '.woff2'; }).concat(['400', '500', '600', '700'].map(function (w) { return 'hub/fonts/plex-cond-' + w + '.woff2'; }), ['400', '500', '600'].map(function (w) { return 'hub/fonts/plex-mono-' + w + '.woff2'; }));
self.addEventListener('message', function (e) {
  if (e.data && e.data.t === 'resto') e.waitUntil(guardarTodos(V, RESTO).then(function () { return guardarTodos(C_FONTES, FONTES); }).then(function () { return guardarTodos(C_3D, TRES); }));
  if (e.data && e.data.t === 'versao' && e.ports && e.ports[0]) e.ports[0].postMessage(V);
});

function ehLeitor(u) { return u.origin === location.origin && /\/hub\/ocr\//.test(u.pathname) && !/sot-ocr\.js$/.test(u.pathname); }
function eh3d(u) { return u.origin === location.origin && /\/hub\/3d\//.test(u.pathname); }
function ehFonte(u) { return u.origin === location.origin && /\/hub\/fonts\//.test(u.pathname); }

// guardado primeiro; se não tiver, busca e guarda (arquivos que não mudam)
function guardadoPrimeiro(nome, req, cors) {
  return caches.open(nome).then(function (c) {
    return c.match(req.url).then(function (r) {
      if (r) return r;
      return fetch(cors ? new Request(req.url, { mode: 'cors', credentials: 'omit' }) : req).then(function (n) {
        if (n.ok) c.put(req.url, n.clone());
        return n;
      });
    });
  });
}
// rede primeiro com limite de tempo; cai para a cópia guardada; a resposta da rede sempre atualiza a cópia
function redePrimeiro(e, u) {
  var mesmo = u.origin === location.origin;
  var req = mesmo ? new Request(e.request, { cache: 'no-cache' }) : e.request;
  var rede = fetch(req).then(function (r) {
    if (r.ok && (mesmo || /cdnjs|jsdelivr/.test(u.host))) { var c = r.clone(); return caches.open(V).then(function (ca) { return ca.put(e.request, c); }).then(function () { return r; }, function () { return r; }); }
    return r;
  });
  var guardado = function () { return caches.match(e.request, { ignoreSearch: true }); };
  var lento = new Promise(function (ok) { setTimeout(function () { ok('LENTO'); }, LIMITE_MS); });
  e.waitUntil(rede.catch(function () {}));
  // a rede acabou de se mostrar lenta: nos próximos 60 s entrega direto a cópia guardada (a rede atualiza por trás)
  if (Date.now() < modoLento) return guardado().then(function (g) { return g || rede; });
  return Promise.race([rede.catch(function () { return 'FALHOU'; }), lento]).then(function (r) {
    if (r === 'LENTO') modoLento = Date.now() + 60000;
    if (r !== 'LENTO' && r !== 'FALHOU') return r;
    return guardado().then(function (g) {
      if (g) return g;
      if (r === 'LENTO') return rede.catch(function () { return caches.match('index.html'); });
      return e.request.mode === 'navigate' ? caches.match('index.html') : Response.error();
    });
  });
}
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (eh3d(u)) { e.respondWith(guardadoPrimeiro(C_3D, e.request, false).catch(function () { return Response.error(); })); return; }
  if (ehFonte(u)) { e.respondWith(guardadoPrimeiro(C_FONTES, e.request, false).catch(function () { return Response.error(); })); return; }
  if (/googleapis\.com|accounts\.google\.com|gstatic\.com/.test(u.host)) return;   // Google (Drive, Agenda, login): sempre rede
  if (ehLeitor(u)) { e.respondWith(guardadoPrimeiro(C_OCR, e.request, false)); return; }
  e.respondWith(redePrimeiro(e, u));
});
