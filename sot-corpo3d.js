/* SOT — CORPO 3D (v92): o "motor" do boneco 3D — cena, luzes, câmera, tamanho, girar arrastando, tocar/passar o dedo,
   vista anterior/posterior e cor pelo tema. Antes, Anamnese e Condutas tinham cada uma a sua cópia disto.
   Cada programa continua desenhando o SEU corpo (as peças e o que cada peça marca) — o motor não muda o visual.
   Pós-op (desde 28/11 também no motor): passa o THREE do módulo dele em opc.THREE; gira só na horizontal, como os outros.
   const C = SOTCORPO3D.criar(stage, opc) → { THREE, cena, corpo, cam, renderer, add(malha, tocavel), desenhar(), girar(rad, animar), frente() }
   opc: anexar ('prepend'|'append'), cam {fov, perto, longe, pos:[x,y,z], alvo:[x,y,z]}, luzes {hemi:[céu, chão, int], dl:[int,x,y,z], dl2:[int,x,y,z]},
        ajustar(cam, w, h) (enquadrar), estilo (setSize mexe no CSS?), limiar (px para virar arraste), soX (arraste só na horizontal),
        hoverSoMouse, laco (desenha num laço quando precisa), aoPassar(acerto|null, ev), aoTocar(acerto, ev), aoGirar(), aoTema(), aoSair()
   acerto = { obj, local } (local = ponto no corpo, para saber frente/costas e direita/esquerda) */
(function (G) {
'use strict';
function criar(stage, o) {
  var T = o.THREE || G.THREE; if (!T) return null;   // o Pós-op passa o THREE dele (módulo)
  var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });   // pode lançar erro sem WebGL: quem chama trata
  renderer.setPixelRatio(Math.min(G.devicePixelRatio || 1, 2));
  if (o.anexar === 'append') stage.appendChild(renderer.domElement); else stage.prepend(renderer.domElement);
  var cena = new T.Scene(), c = o.cam, cam = new T.PerspectiveCamera(c.fov, 1, c.perto, c.longe);
  cam.position.set(c.pos[0], c.pos[1], c.pos[2]); if (c.alvo) cam.lookAt(c.alvo[0], c.alvo[1], c.alvo[2]);
  var L = o.luzes;
  cena.add(new T.HemisphereLight(L.hemi[0], L.hemi[1], L.hemi[2]));
  [L.dl, L.dl2].forEach(function (d) { var l = new T.DirectionalLight(0xffffff, d[0]); l.position.set(d[1], d[2], d[3]); cena.add(l); });
  var corpo = new T.Group(); cena.add(corpo);
  var tocaveis = [], ray = new T.Raycaster(), ndc = new T.Vector2(), precisa = true;
  function desenhar() { if (o.laco) precisa = true; else renderer.render(cena, cam); }
  if (o.laco) (function loop() { if (precisa) { renderer.render(cena, cam); precisa = false; } G.requestAnimationFrame(loop); })();
  function add(m, tocavel) { corpo.add(m); if (tocavel !== false) tocaveis.push(m); return m; }
  function tamanho() { var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, o.estilo !== false); cam.aspect = w / h; if (o.ajustar) o.ajustar(cam, w, h); cam.updateProjectionMatrix(); desenhar(); }
  new G.ResizeObserver(tamanho).observe(stage); tamanho();
  function acerto(ev) {
    var r = (o.retDe === 'stage' ? stage : renderer.domElement).getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
    var h = ray.intersectObjects(tocaveis, false)[0]; if (!h) return null;
    return { obj: h.object, local: corpo.worldToLocal(h.point.clone()) };
  }
  var lim = o.limiar || 6, down = null, alvoRot = 0, anim = null;
  stage.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY, rot: corpo.rotation.y, moved: false }; stage.setPointerCapture(e.pointerId); stage.style.cursor = 'grabbing'; });
  stage.addEventListener('pointermove', function (e) {
    if (down) { var dx = e.clientX - down.x; if (Math.abs(dx) > lim || (!o.soX && Math.abs(e.clientY - down.y) > lim)) down.moved = true;
      if (down.moved) { corpo.rotation.y = down.rot + dx * 0.012; alvoRot = corpo.rotation.y; if (o.aoGirar) o.aoGirar(); desenhar(); } return; }
    if (o.hoverSoMouse && e.pointerType !== 'mouse') return;
    if (o.aoPassar) o.aoPassar(acerto(e), e);
  });
  stage.addEventListener('pointerup', function (e) { stage.style.cursor = 'grab'; if (down && !down.moved) { var a = acerto(e); if (a && o.aoTocar) o.aoTocar(a, e); } down = null; });
  stage.addEventListener('pointercancel', function () { down = null; stage.style.cursor = 'grab'; });
  stage.addEventListener('pointerleave', function () { if (!down && o.aoSair) o.aoSair(); });
  function girar(t, animar) {
    if (!animar || G.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (animar) { var tau0 = Math.PI * 2, c0 = ((corpo.rotation.y % tau0) + tau0) % tau0, d0 = t - c0; if (d0 > Math.PI) d0 -= tau0; if (d0 < -Math.PI) d0 += tau0; corpo.rotation.y = c0 + d0; }
      else corpo.rotation.y = t;
      alvoRot = corpo.rotation.y; if (o.aoGirar) o.aoGirar(); desenhar(); return;
    }
    var cur = corpo.rotation.y, tau = Math.PI * 2; cur = ((cur % tau) + tau) % tau; corpo.rotation.y = cur; var d = t - cur; if (d > Math.PI) d -= tau; if (d < -Math.PI) d += tau; alvoRot = cur + d;
    G.cancelAnimationFrame(anim);
    (function passo() { corpo.rotation.y += (alvoRot - corpo.rotation.y) * 0.18; if (o.aoGirar) o.aoGirar(); desenhar();
      if (Math.abs(alvoRot - corpo.rotation.y) > 0.002) anim = G.requestAnimationFrame(passo); else { corpo.rotation.y = alvoRot; if (o.aoGirar) o.aoGirar(); desenhar(); } })();
  }
  function frente() { return Math.cos(corpo.rotation.y) >= 0; }
  if (o.aoTema) {
    try { G.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', o.aoTema); } catch (e) {}
    new G.MutationObserver(o.aoTema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  var api = { THREE: T, cena: cena, corpo: corpo, cam: cam, renderer: renderer, add: add, desenhar: desenhar, girar: girar, frente: frente, tocaveis: tocaveis, stage: stage };
  criados.push(api);   // para os testes automáticos acharem o corpo
  return api;
}
var criados = [];
G.SOTCORPO3D = { criar: criar, criados: criados };
})(typeof window !== 'undefined' ? window : globalThis);
