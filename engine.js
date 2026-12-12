/* ===== Estúdio de jogos · Compara =====
   Motor mínimo: área de jogo no mesmo formato da landing (largura da tela x 378px),
   fonte pixel, HUD (moedas + recorde), tela de game over e painel de ajustes.
   Cada jogo é um arquivo em games/ (veja games/modelo.js e o LEIAME.md). */
(function () {
  "use strict";
  var FT = {
    A: ".###.|#...#|#...#|#####|#...#|#...#|#...#",
    B: "####.|#...#|#...#|####.|#...#|#...#|####.",
    C: ".####|#....|#....|#....|#....|#....|.####",
    D: "####.|#...#|#...#|#...#|#...#|#...#|####.",
    E: "#####|#....|#....|####.|#....|#....|#####",
    F: "#####|#....|#....|####.|#....|#....|#....",
    G: ".####|#....|#....|#.###|#...#|#...#|.###.",
    H: "#...#|#...#|#...#|#####|#...#|#...#|#...#",
    I: "#####|..#..|..#..|..#..|..#..|..#..|#####",
    J: "..###|...#.|...#.|...#.|...#.|#..#.|.##..",
    K: "#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",
    L: "#....|#....|#....|#....|#....|#....|#####",
    M: "#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",
    N: "#...#|##..#|#.#.#|#..##|#...#|#...#|#...#",
    O: ".###.|#...#|#...#|#...#|#...#|#...#|.###.",
    P: "####.|#...#|#...#|####.|#....|#....|#....",
    Q: ".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",
    R: "####.|#...#|#...#|####.|#.#..|#..#.|#...#",
    S: ".####|#....|#....|.###.|....#|....#|####.",
    T: "#####|..#..|..#..|..#..|..#..|..#..|..#..",
    U: "#...#|#...#|#...#|#...#|#...#|#...#|.###.",
    V: "#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",
    W: "#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#",
    X: "#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",
    Y: "#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",
    Z: "#####|....#|...#.|..#..|.#...|#....|#####",
    0: ".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",
    1: "..#..|.##..|..#..|..#..|..#..|..#..|.###.",
    2: ".###.|#...#|....#|...#.|..#..|.#...|#####",
    3: "####.|....#|....#|.###.|....#|....#|####.",
    4: "...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",
    5: "#####|#....|####.|....#|....#|#...#|.###.",
    6: ".###.|#....|#....|####.|#...#|#...#|.###.",
    7: "#####|....#|...#.|..#..|.#...|.#...|.#...",
    8: ".###.|#...#|#...#|.###.|#...#|#...#|.###.",
    9: ".###.|#...#|#...#|.####|....#|....#|.###.",
    "+": ".....|..#..|..#..|#####|..#..|..#..|.....",
    "!": "..#..|..#..|..#..|..#..|..#..|.....|..#..",
    "-": ".....|.....|.....|#####|.....|.....|.....",
  };
  Object.keys(FT).forEach(function (k) { FT[k] = FT[k].split("|"); });

  var H = 378; /* altura da área de jogo, igual à da landing */
  var GAMES = {}, ORDER = [], IMGS = {};

  /* ---------- utilidades ---------- */
  var OV = {}; try { OV = JSON.parse(localStorage.getItem("st_ov") || "{}"); } catch (_) {}
  function res(src) { return OV[src] || (window.StudioData && window.StudioData[src]) || src; }
  function img(src) {
    var k = res(src);
    if (IMGS[k]) return IMGS[k];
    var i = new Image(); i.src = k; IMGS[k] = i; return i;
  }
  function setOv(src, data) { if (data) OV[src] = data; else delete OV[src]; try { localStorage.setItem("st_ov", JSON.stringify(OV)); } catch (e) { return false; } return true; }
  /* paleta: cada cor tem a original (c) e a escolhida pelo usuário; recolor troca só pixels próximos da original, mantendo o sombreado */
  function hex2(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function recolor(data, ch) {
    for (var i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 8) continue;
      var best = null, bd = 1e9;
      for (var j = 0; j < ch.length; j++) { var o = ch[j].o, dr = data[i] - o[0], dg = data[i + 1] - o[1], db = data[i + 2] - o[2], dd = dr * dr + dg * dg + db * db; if (dd < bd) { bd = dd; best = ch[j]; } }
      if (best && bd <= best.t * best.t) for (var k = 0; k < 3; k++) data[i + k] = Math.max(0, Math.min(255, data[i + k] + best.d[k]));
    }
  }
  /* texto pixel: Studio.text(g, "ABC 123", x, y, escala, cor, sombra, espaço extra entre letras) */
  function norm(t) { return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function textW(t, s, gap) { t = norm(t); return Math.max(0, (t.length - 1) * (7 + (gap || 0)) + 6) * s; }
  function text(g, t, x, y, s, col, sh, gap) {
    t = norm(t).toUpperCase();
    var adv = 7 + (gap || 0);
    function dr(color, ox, oy) {
      g.fillStyle = color;
      for (var i = 0; i < t.length; i++) {
        var gl = FT[t[i]]; if (!gl) continue;
        for (var r = 0; r < 7; r++) for (var q = 0; q < 6; q++)
          if (gl[r].charAt(q) === "#") g.fillRect(x + (i * adv + q) * s + ox, y + r * s + oy, s, s);
      }
    }
    if (sh) dr(sh, s, s);
    dr(col, 0, 0);
  }
  function textC(g, t, cx, y, s, col, sh, gap) { text(g, t, Math.round(cx - textW(t, s, gap) / 2), y, s, col, sh, gap); }
  function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  /* moeda em pixel art (procedural) */
  function coin(g, cx, cy, r) {
    r = r || 8; var u = Math.max(1, Math.round(r / 4));
    g.fillStyle = "#B8760A"; g.fillRect(cx - r, cy - r + u, 2 * r, 2 * r - 2 * u); g.fillRect(cx - r + u, cy - r, 2 * r - 2 * u, 2 * r);
    g.fillStyle = "#F6B003"; g.fillRect(cx - r + u, cy - r + 2 * u, 2 * r - 2 * u, 2 * r - 4 * u); g.fillRect(cx - r + 2 * u, cy - r + u, 2 * r - 4 * u, 2 * r - 2 * u);
    g.fillStyle = "#FFE08A"; g.fillRect(cx - r + 2 * u, cy - r + 2 * u, u, 2 * r - 6 * u);
  }

  /* ---------- registro dos jogos ---------- */
  function register(def) {
    GAMES[def.id] = def; if (ORDER.indexOf(def.id) < 0) ORDER.push(def.id);
    if (window.StudioUI) window.StudioUI.refresh();
  }

  /* ---------- execução ---------- */
  var run = null;
  function start(id, host) {
    stop();
    var def = GAMES[id]; if (!def) return;
    var saved = {}; try { saved = JSON.parse(localStorage.getItem("st_p_" + id) || "{}"); } catch (_) {}
    var P = {}; (def.params || []).forEach(function (p) { P[p.k] = saved[p.k] != null ? saved[p.k] : p.def; });
    var W = host.clientWidth || 390, dpr = Math.min(3, window.devicePixelRatio || 1);
    var cv = document.createElement("canvas");
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.cssText = "display:block;width:" + W + "px;height:" + H + "px;image-rendering:pixelated;touch-action:none";
    host.innerHTML = ""; host.appendChild(cv);
    var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false;
    var best = +(localStorage.getItem("st_best_" + id) || 0);
    var inp = { x: W / 2, y: H / 2, down: false, keys: {}, tap: false };
    var S = { state: "ready", score: 0, best: best, t: 0, W: W, H: H, tries: +(localStorage.getItem("st_tent_" + id) || 0) };
    var api = {
      W: W, H: H, g: g, P: P, input: inp, state: S, img: img, text: text, textC: textC, textW: textW, rect: rect, rnd: rnd, hit: hit, coin: coin,
      addScore: function (n) { S.score += n; if (S.score > S.best) { S.best = S.score; try { localStorage.setItem("st_best_" + id, S.best); } catch (_) {} } },
      gameOver: function () { if (S.state === "play") { S.state = "over"; S.overT = 0; S.tries++; try { localStorage.setItem("st_tent_" + id, S.tries); } catch (_) {} } },
    };
    var sv = {}; try { sv = JSON.parse(localStorage.getItem("st_s_" + id) || "{}"); } catch (_) {}
    var SL = {}; (def.slots || []).forEach(function (s) { var aid = sv[s.k] || s.def, as = (Studio.assets || []).filter(function (a) { return a.id === aid; })[0]; SL[s.k] = as ? { img: img(as.src), w: as.w, h: as.h, id: aid, olha: as.olha } : null; });
    api.slot = function (k) { return SL[k]; };
    var pv = {}; try { pv = JSON.parse(localStorage.getItem("st_pal_" + id) || "{}"); } catch (_) {}
    var PL = (def.paleta || []), CH = [];
    PL.forEach(function (c) { var n = pv[c.n]; if (n && n.toLowerCase() !== c.c.toLowerCase()) { var o = hex2(c.c), w = hex2(n); CH.push({ o: o, d: [w[0] - o[0], w[1] - o[1], w[2] - o[2]], t: 44 }); } });
    api.delta = function (n) { var c = PL.filter(function (x) { return x.n === n; })[0], w = c && pv[n] ? hex2(pv[n]) : null; if (!c || !w) return [0, 0, 0]; var o = hex2(c.c); return [w[0] - o[0], w[1] - o[1], w[2] - o[2]]; };
    api.tint = function (src) { /* devolve a imagem/canvas recolorido (canvas com .ready) ou a própria origem sem mudanças */
      if (!CH.length || !src) return src;
      var c = document.createElement("canvas"); c.width = c.height = 1; c.ready = false;
      function run() {
        var w = src.naturalWidth || src.width, h = src.naturalHeight || src.height; if (!w || !h) return;
        c.width = w; c.height = h; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0);
        try { var d = x.getImageData(0, 0, w, h); recolor(d.data, CH); x.putImageData(d, 0, 0); } catch (_) {}
        c.ready = true;
      }
      if (src.tagName === "IMG" && !src.complete) src.addEventListener("load", run); else run();
      return c;
    };
    api.ovSprite = function (key, w, h) { /* arquivo do usuário no lugar de uma arte gerada por código: encaixado em w×h */
      if (!OV[key]) return null;
      var c = document.createElement("canvas"); c.width = w; c.height = h; var im = img(key);
      function run() { var x = c.getContext("2d"), r = Math.min(w / im.naturalWidth, h / im.naturalHeight) || 1, dw = im.naturalWidth * r, dh = im.naturalHeight * r; x.imageSmoothingEnabled = false; x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); }
      if (im.complete && im.naturalWidth) run(); else im.addEventListener("load", run);
      return c;
    };
    var game = def.create(api);
    function reset() { S.score = 0; S.t = 0; S.state = "play"; if (game.reset) game.reset(); }
    function pos(e) { var r = cv.getBoundingClientRect(), k = W / (r.width || W); inp.x = (e.clientX - r.left) * k; inp.y = (e.clientY - r.top) * k; }
    cv.addEventListener("pointerdown", function (e) {
      pos(e); inp.down = true; inp.tap = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {}
      if (S.state === "ready") { if (!(game.readyDown && game.readyDown(inp.x, inp.y))) reset(); } else if (S.state === "over" && S.overT > 0.6) reset();
      else if (S.state === "play" && game.onDown) game.onDown(inp.x, inp.y);
    });
    cv.addEventListener("pointermove", pos);
    cv.addEventListener("pointerup", function (ev) { pos(ev); inp.down = false; if (S.state === "ready" && game.readyUp) { if (game.readyUp(inp.x, inp.y)) reset(); } if (game.onUp) game.onUp(); });
    function kd(e) { inp.keys[e.key] = true; if (S.state !== "play" && (e.key === " " || e.key === "Enter")) { if (S.state === "ready" || S.overT > 0.6) reset(); } }
    function ku(e) { inp.keys[e.key] = false; }
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    var last = performance.now(), raf = 0, dead = false;
    function frame(now) {
      if (dead) return; raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000) * (P.__vel || 1) * (window.Studio.timeScale || 1); last = now;
      if (S.state === "play" && !window.Studio.paused) { S.t += dt; game.update(dt); } else if (S.state === "over") S.overT += dt;
      /* fundo + jogo */
      g.fillStyle = "#FFF8E8"; g.fillRect(0, 0, W, H);
      game.draw(g);
      hud(g, S, W, def);
      if (S.state === "ready") { if (game.drawReady) game.drawReady(g); else overlay(g, W, "TOQUE PARA JOGAR", def.nome); }
      if (S.state === "over") over(g, W, S, game);
      inp.tap = false;
    }
    raf = requestAnimationFrame(frame);
    run = { id: id, S: S, cv: cv, stop: function () { dead = true; cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); if (game.destroy) game.destroy(); } };
    return run;
  }
  function stop() { if (run) { run.stop(); run = null; } }

  /* HUD padrão: moedas (canto esquerdo) + coroa/recorde */
  function hud(g, S, W, def) {
    if (S.state !== "play") return;
    var hh = def && def.hud;
    if (hh) { /* ícones próprios do jogo: hud:{ pontos:"assets/x.png", recorde:"assets/y.png" } */
      /* em cima: o sapinho = número da tentativa; embaixo: a folha = folhas que subiu */
      var a = img(hh.pontos), b = img(hh.recorde);
      var bw = Math.round(b.naturalWidth * 1.5), bh = Math.round(b.naturalHeight * 1.5);
      if (b.complete && b.naturalWidth) g.drawImage(b, 24, 22, bw, bh);
      text(g, S.tries + 1, 24 + bw + 8, 22 + bh / 2 - 7, 14.5 / 7, "#102532", 0, 1);
      var ah = a.naturalHeight || 20, aw = a.naturalWidth || 28, sc3 = (ah + 3) / ah, dw = Math.round(aw * sc3), dh = ah + 3, cyy = 22 + bh / 2; /* folha + número no canto superior direito, na linha do sapinho: número à esquerda, folha à direita */
      var lx = W - 24 - dw, sct = 21 / 7, sw = textW(String(S.score), sct);
      if (a.complete && a.naturalWidth) g.drawImage(a, lx, Math.round(cyy - dh / 2), dw, dh);
      text(g, S.score, lx - 8 - sw, Math.round(cyy - 10.5), sct, "#102532");
      var rt = "RECORDE " + S.best; text(g, rt, W - 10 - textW(rt, 1.2, 1), H - 28, 1.2, "#102532", 0, 1); /* canto inferior direito, pequeno */
      return;
    }
    coin(g, 24 + 11, 24 + 9, 10);
    text(g, S.score, 24 + 30, 24, 18 / 7, "#102532");
    var cr = img("assets/coroa.svg");
    if (cr.complete && cr.naturalWidth) g.drawImage(cr, 24, 24 + 28, Math.round(25 * cr.naturalWidth / cr.naturalHeight), 25);
    text(g, S.best, 24 + 25 * 1.3 + 8, 24 + 28 + 25 - 14.5, 14.5 / 7, "#102532", 0, 1);
    text(g, "TENTATIVA " + (S.tries + 1), 24, 24 + 28 + 25 + 8, 1.6, "#102532", 0, 1);
  }
  function overlay(g, W, t1, t2) {
    g.fillStyle = "rgba(255,248,232,.75)"; g.fillRect(0, 0, W, H);
    var nm = t2 || "", sc2 = 3; while (sc2 > 1 && textW(nm, sc2) > W - 24) sc2--;
    if (textW(nm, sc2) > W - 24 && nm.indexOf(" ") > 0) { var sp = nm.indexOf(" ", Math.floor(nm.length / 2) - 3); if (sp < 0) sp = nm.lastIndexOf(" "); sc2 = 3; while (sc2 > 1 && textW(nm.slice(sp + 1), sc2) > W - 24) sc2--; textC(g, nm.slice(0, sp), W / 2, 90, sc2, "#102532", "#F6B003"); textC(g, nm.slice(sp + 1), W / 2, 90 + sc2 * 10, sc2, "#102532", "#F6B003"); }
    else textC(g, nm, W / 2, 120, sc2, "#102532", "#F6B003");
    if (Math.floor(performance.now() / 500) % 2) textC(g, t1, W / 2, 200, 2, "#102532");
  }
  function over(g, W, S, game) {
    g.fillStyle = "rgba(13,17,33,.86)"; g.fillRect(0, 0, W, H);
    textC(g, "SCORE " + S.score, W / 2, 40, 3, "#fff");
    textC(g, "RECORDE " + S.best + "  ·  TENTATIVA " + S.tries, W / 2, 80, 2, "#BFD0FF");
    var GI = game && game.overImg && game.overImg();
    if (GI && GI.complete && GI.naturalWidth) { /* título em pixel do jogo (cor muda conforme o sapo): cai com um quique */
      var sc = Math.max(1, Math.min(4, Math.floor((W - 24) / GI.naturalWidth))), tw = GI.naturalWidth * sc, th = GI.naturalHeight * sc, u = Math.min(1, S.overT / 0.45), yo = u < 1 ? -Math.round((1 - u) * (1 - u) * 90) : Math.round(Math.sin(Math.min(1, (S.overT - 0.45) / 0.5) * Math.PI) * -4);
      var tw2 = tw - 20, th2 = Math.round(th * tw2 / tw); g.imageSmoothingEnabled = false; g.drawImage(GI, Math.round((W - tw2) / 2), 106 + Math.round((th - th2) / 2) + yo, tw2, th2); /* 20 px menor que antes */
    } else textC(g, "GAME OVER", W / 2, 130, 5, "#FFE24A", "#2A55E5");
    if (S.overT > 0.6 && Math.floor(performance.now() / 500) % 2) textC(g, "TOQUE PARA JOGAR DE NOVO", W / 2, 260, 2, "#FFE24A");
  }

  window.Studio = { res: res, setOv: setOv, hasOv: function (k) { return !!OV[k]; }, timeScale: 1, paused: false, live: function () { return run ? run.S : null; }, canvas: function () { return run ? run.cv : null; }, assets: [], register: register, start: start, stop: stop, games: GAMES, order: ORDER, H: H, text: text, img: img };
})();
