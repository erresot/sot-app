/* SOT — GESTOS (motor, v106): o celular usado como app normal.
   - VOLTAR: deslizar da borda esquerda para a direita (e o botão/gesto voltar do Android) fecha o que está aberto por último:
     janela/folha do programa → programa do OrthoHub → ficha do paciente… (cada página registra o que sabe fechar com aoVoltar).
   - ABAS: deslizar para o lado troca de aba/passo (cada página diz quais abas tem com abas(); sem abas, o pedido sobe para a página de fora).
   - FOLHAS: janela que sobe de baixo fecha arrastando para baixo (folha(el, fechar)).
   - PUXAR: puxar para baixo no topo da lista atualiza (puxar(fn, pode)).
   Mesmo arquivo para o app (index.html), o Evoluir e os programas do OrthoHub (que rodam dentro do app em iframes da mesma origem).
   Não mexe em campo de texto, seletor, desenho 3D (canvas), nem em fileira que rola para o lado. */
(function () {
  if (window.SOTGESTOS) return;
  var VOLT = [], ABAS = null;

  function pai() { try { return window.parent !== window && window.parent.SOTGESTOS ? window.parent.SOTGESTOS : null; } catch (e) { return null; } }
  function visivel(el) { return !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden'); }

  /* ---------- voltar ---------- */
  function aoVoltar(fn) { VOLT.push(fn); }
  function voltarLocal() { for (var i = VOLT.length - 1; i >= 0; i--) { try { if (VOLT[i]()) return true; } catch (e) {} } return false; }
  /* do mais fundo para fora: primeiro o programa aberto dentro desta página (iframe visível), depois esta página */
  function voltarFundo() {
    var fr = [].slice.call(document.querySelectorAll('iframe')).filter(visivel).reverse();
    for (var i = 0; i < fr.length; i++) { try { var g = fr[i].contentWindow.SOTGESTOS; if (g && g.voltarFundo()) return true; } catch (e) {} }
    return voltarLocal();
  }
  /* gesto feito NESTA página: ela fecha o que tem; se não tem nada, a página de fora decide (fechar o programa, a ficha…) */
  function voltar() { if (voltarLocal()) return true; var p = pai(); return p ? p.voltar() : false; }

  /* ---------- abas ---------- */
  function abas(fn) { ABAS = fn; }   // fn(+1 | -1) → true se trocou
  /* v107: abas que já são botões na tela — deslizar clica no botão vizinho (sel: os botões, atual(b): é o da aba aberta) */
  function abasBotoes(sel, atual) {
    abas(function (dir) {
      var bs = [].slice.call(document.querySelectorAll(sel)).filter(visivel), i = -1;
      bs.forEach(function (b, k) { if (atual(b)) i = k; });
      var n = bs[i + dir]; if (i < 0 || !n) return false;
      n.click(); return true;
    });
  }
  function lado(dir) { if (ABAS) { try { if (ABAS(dir)) return true; } catch (e) {} } var p = pai(); return p ? p.lado(dir) : false; }

  /* ---------- onde o gesto não vale ---------- */
  function rolaProLado(el) {
    for (var n = el; n && n !== document.body && n.nodeType === 1; n = n.parentElement) {
      var ox = getComputedStyle(n).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && n.scrollWidth > n.clientWidth + 2) return true;
    }
    return false;
  }
  function proibido(el) {
    return !el || !el.closest || !!el.closest('input,textarea,select,[contenteditable=""],[contenteditable=true],canvas,video,[data-sem-gesto],.sem-gesto');
  }

  /* ---------- indicador do voltar (seta que acompanha o dedo) ---------- */
  var seta = null;
  function setaMostra(dx, y) {
    if (!seta) {
      seta = document.createElement('div');
      seta.setAttribute('aria-hidden', 'true');
      seta.style.cssText = 'position:fixed;left:0;width:40px;height:40px;margin-top:-20px;border-radius:50%;display:grid;place-items:center;z-index:2147483000;pointer-events:none;' +
        'background:var(--accent,#1a6bd6);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:opacity .15s';
      seta.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      document.body.appendChild(seta);
    }
    var d = Math.min(dx, 110);
    seta.style.top = y + 'px'; seta.style.transform = 'translateX(' + (d * 0.6 - 20) + 'px)'; seta.style.opacity = String(Math.min(1, d / 70));
  }
  function setaSome() { if (seta) { seta.style.opacity = '0'; } }

  /* ---------- toque: voltar pela borda e deslizar entre abas ---------- */
  var BORDA = 28, t = null;
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { t = null; return; }
    var p = e.touches[0], alvo = e.target;
    var borda = p.clientX <= BORDA;
    if (!borda && (proibido(alvo) || rolaProLado(alvo))) { t = null; return; }
    t = { x: p.clientX, y: p.clientY, t: Date.now(), borda: borda, dx: 0, dy: 0 };
  }, { passive: true, capture: true });
  document.addEventListener('touchmove', function (e) {
    if (!t) return; var p = e.touches[0]; t.dx = p.clientX - t.x; t.dy = p.clientY - t.y;
    if (t.borda && t.dx > 10 && Math.abs(t.dy) < t.dx) setaMostra(t.dx, p.clientY);
  }, { passive: true, capture: true });
  document.addEventListener('touchend', function () {
    if (!t) return; var g = t; t = null; setaSome();
    var adx = Math.abs(g.dx), ady = Math.abs(g.dy), dt = Date.now() - g.t;
    try { var s = window.getSelection && String(window.getSelection()); if (s) return; } catch (e) {}
    if (g.borda && g.dx >= 70 && ady < g.dx * 0.6) { voltar(); return; }
    if (!g.borda && adx >= 80 && ady < adx * 0.45 && dt < 700) lado(g.dx < 0 ? 1 : -1);
  }, { passive: true, capture: true });
  document.addEventListener('touchcancel', function () { t = null; setaSome(); }, { passive: true, capture: true });

  /* ---------- folha que fecha arrastando para baixo ---------- */
  function folha(el, fechar, aberta) {
    if (!el || el.__folha) return; el.__folha = 1;
    var y0 = null, dy = 0;
    function noTopo(alvo) { for (var n = alvo; n && n !== el.parentElement; n = n.parentElement) { if (n.scrollTop > 0) return false; } return true; }
    el.addEventListener('touchstart', function (e) {
      y0 = null; if (e.touches.length !== 1 || (aberta && !aberta())) return;
      if (proibido(e.target) && !e.target.closest('[data-alca]')) return;
      if (!noTopo(e.target)) return;
      y0 = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
      if (y0 === null) return; dy = e.touches[0].clientY - y0;
      if (dy < -6) { y0 = null; el.style.transform = ''; return; }   // subiu: é rolagem
      if (dy > 0) { el.style.transition = 'none'; el.style.transform = 'translateY(' + dy + 'px)'; }
    }, { passive: true });
    el.addEventListener('touchend', function () {
      if (y0 === null) return; y0 = null; el.style.transition = 'transform .18s'; el.style.transform = '';
      if (dy > 90) fechar();
      setTimeout(function () { el.style.transition = ''; }, 200);
    });
  }

  /* ---------- puxar para atualizar ---------- */
  var bola = null;
  function puxar(fn, pode) {
    var y0 = null, dy = 0;
    function mostra(d) {
      if (!bola) {
        bola = document.createElement('div'); bola.setAttribute('aria-hidden', 'true');
        bola.style.cssText = 'position:fixed;left:50%;top:0;width:40px;height:40px;margin-left:-20px;border-radius:50%;display:grid;place-items:center;z-index:2147483000;pointer-events:none;background:var(--card,#fff);color:var(--accent,#1a6bd6);box-shadow:0 3px 12px rgba(0,0,0,.22);opacity:0';
        bola.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        document.body.appendChild(bola);
      }
      var k = Math.min(d, 120);
      bola.style.transition = 'none'; bola.style.opacity = String(Math.min(1, k / 80));
      bola.style.transform = 'translateY(' + (k * 0.7) + 'px) rotate(' + (k * 3) + 'deg)';
    }
    function some() { if (bola) { bola.style.transition = 'opacity .25s, transform .25s'; bola.style.opacity = '0'; bola.style.transform = 'translateY(0)'; } }
    document.addEventListener('touchstart', function (e) {
      y0 = null; if (e.touches.length !== 1 || window.scrollY > 0 || (pode && !pode()) || proibido(e.target)) return;
      for (var n = e.target; n && n !== document.body; n = n.parentElement) { if (n.scrollTop > 0) return; }
      y0 = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (y0 === null) return; dy = e.touches[0].clientY - y0;
      if (dy < 0 || window.scrollY > 0) { y0 = null; some(); return; }
      mostra(dy);
    }, { passive: true });
    document.addEventListener('touchend', function () {
      if (y0 === null) return; y0 = null;
      if (dy > 80) { if (bola) { bola.style.transition = 'transform .6s linear'; bola.style.transform = 'translateY(56px) rotate(360deg)'; } try { fn(); } catch (e) {} setTimeout(some, 700); }
      else some();
    });
  }

  window.SOTGESTOS = { aoVoltar: aoVoltar, voltar: voltar, voltarLocal: voltarLocal, voltarFundo: voltarFundo, abas: abas, abasBotoes: abasBotoes, lado: lado, folha: folha, puxar: puxar };
})();
