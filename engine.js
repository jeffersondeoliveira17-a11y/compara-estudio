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

  var H = Math.max(200, Math.round(window.STUDIO_H || 378)); /* altura da área de jogo: 378 igual à da landing; no app (tela alta do arcade) a página define window.STUDIO_H */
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

  /* ---------- imagens colocadas na tela (decoração) ---------- */
  var DECS = {};
  function decGet(id) { if (!DECS[id]) { var raw = null; try { raw = localStorage.getItem("st_dec_" + id); } catch (_) {} if (raw != null) { try { DECS[id] = JSON.parse(raw); } catch (_) { DECS[id] = []; } } else { var df = (window.STUDIO_DECO && window.STUDIO_DECO[id]) || (GAMES[id] && GAMES[id].decoracao) || []; DECS[id] = JSON.parse(JSON.stringify(df)); } } return DECS[id]; }
  function decSave(id) { try { localStorage.setItem("st_dec_" + id, JSON.stringify(DECS[id] || [])); return true; } catch (_) { return false; } }
  function decImg(src) { var k = (window.Studio && window.Studio.decRes && window.Studio.decRes(src)) || res(src); if (!k) return null; if (!IMGS[k]) { var i = new Image(); i.src = k; IMGS[k] = i; } return IMGS[k]; }
  function decSize(d, im) { var nw = im.naturalWidth || 1, nh = im.naturalHeight || 1; return { w: d.w, h: Math.max(1, Math.round(d.w * nh / nw * (d.sy || 100) / 100)) }; }
  var ROTC = {};
  var TONEC = {};
  function decTone(im, key, sat, bri, zw) { /* cor própria do objeto: saturação e brilho (renderiza uma vez e guarda) */
    var nw = im.naturalWidth, nh = im.naturalHeight, sc = Math.max(1, Math.min(4, Math.ceil(zw * 2 / nw))), k = key + "|" + sat + "|" + bri + "|" + sc; if (TONEC[k]) return TONEC[k];
    var c = document.createElement("canvas"); c.width = nw * sc; c.height = nh * sc; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; if ("filter" in x) x.filter = "saturate(" + sat + "%) brightness(" + bri + "%)"; x.drawImage(im, 0, 0, c.width, c.height); c.nat = [nw, nh]; return (TONEC[k] = c);
  }
  function decRot(im, key, deg) { /* gira a sombra no quadriculado do desenho (1 px por célula, sem suavizar) e só depois amplia: continua pixel art */
    var k = key + "|" + deg; if (ROTC[k]) return ROTC[k]; var a = deg * Math.PI / 180, w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, S = Math.ceil(Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) + 2, T = Math.ceil(Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) + 2;
    var c = document.createElement("canvas"); c.width = S; c.height = T; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.translate(S / 2, T / 2); x.rotate(a); x.drawImage(im, -w / 2, -h / 2); return (ROTC[k] = c);
  }
  function decShadow(d) { return /(^|\/)sombras\//.test(d.src || ""); } /* sombras ficam sempre por baixo do sapo e das plantas */
  function decDraw(g, id, W, off, mode, footY) { /* mode "back": só as que ficam atrás do sapo (base acima dos pés dele) · "front": as outras · sem mode: todas */
    var L = decGet(id); if (!L.length) return;
    g.imageSmoothingEnabled = false; off = off || 0;
    if (mode !== "front") L.forEach(function (d) { /* sombra própria do objeto: modelo em pixel art, tamanho proporcional, deslocada conforme a luz */
      var q = d.sh; if (!q || !q.on) return; var si = decImg(q.m), oi = decImg(d.src); if (!si || !si.complete || !si.naturalWidth || !oi || !oi.naturalWidth) return;
      var oz = decSize(d, oi), sw = Math.max(2, q.w || Math.round(d.w * 0.9)), shh = Math.max(1, Math.round(sw * si.naturalHeight / si.naturalWidth));
      g.globalAlpha = q.a == null ? 1 : Math.max(0, Math.min(1, q.a / 100));
      var vx = q.dx || 0, vy = oz.h / 2 + (q.dy || 0), ra = (q.lk !== false && d.rot) ? d.rot : 0, qr = (q.r || 0) + ra; /* sombra ligada: gira junto com o objeto, em volta do centro dele */
      if (ra) { var cs = Math.cos(ra * Math.PI / 180), sn = Math.sin(ra * Math.PI / 180), nx = vx * cs - vy * sn, ny = vx * sn + vy * cs; vx = nx; vy = ny; }
      var cxs = Math.round(d.fx * W + vx), cys = Math.round(d.y - off + vy);
      if (qr) { var rc = decRot(si, q.m, qr), kk = sw / si.naturalWidth; g.drawImage(rc, Math.round(cxs - rc.width * kk / 2), Math.round(cys - rc.height * kk / 2), Math.round(rc.width * kk), Math.round(rc.height * kk)); }
      else g.drawImage(si, Math.round(cxs - sw / 2), Math.round(cys - shh / 2), sw, shh);
      g.globalAlpha = 1;
    });
    L.slice().sort(function (a, b) { return (decShadow(b) ? 1 : 0) - (decShadow(a) ? 1 : 0); }).forEach(function (d) { var im = decImg(d.src); if (!im || !im.complete || !im.naturalWidth) return; var z = decSize(d, im); if (mode) { var base = d.y - off + z.h / 2 - (d.dz == null ? Math.round(z.h * 0.08) : d.dz), behind = decShadow(d) || (footY != null && base <= footY); if ((mode === "back") !== behind) return; } g.globalAlpha = d.a == null ? 1 : Math.max(0, Math.min(1, d.a / 100)); var tn = ((d.sat != null && d.sat !== 100) || (d.bri != null && d.bri !== 100)) ? decTone(im, d.src, d.sat == null ? 100 : d.sat, d.bri == null ? 100 : d.bri, z.w) : null, im2 = tn || im, iw = tn ? tn.nat[0] : im.naturalWidth, ih = tn ? tn.nat[1] : im.naturalHeight; if (d.rot) { var rc = decRot(im2, d.src + (tn ? "|t" + d.sat + "|" + d.bri : ""), d.rot), kx = z.w / iw, ky = z.h / ih, sx = tn ? im2.width / iw : 1; kx /= sx; ky /= sx; g.drawImage(rc, Math.round(d.fx * W - rc.width * kx / 2), Math.round(d.y - off - rc.height * ky / 2), Math.round(rc.width * kx), Math.round(rc.height * ky)); } else g.drawImage(im2, Math.round(d.fx * W - z.w / 2), Math.round(d.y - off - z.h / 2), z.w, z.h); g.globalAlpha = 1; });
  }
  function decOff(game) { return game && game.scrollY ? game.scrollY() : 0; }
  function decOn(game, S) { return S.state !== "ready" && !(game && game.decHide && game.decHide()); }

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
      gameOver: function () { if (S.state === "play") { S.state = "over"; S.overT = 0; S.tries++; S.newRec = S.prevBest > 0 && S.score > S.prevBest; S.hs = false; try { localStorage.setItem("st_tent_" + id, S.tries); } catch (_) {} } },
    };
    var sv = {}; try { sv = JSON.parse(localStorage.getItem("st_s_" + id) || "{}"); } catch (_) {}
    var SL = {}; (def.slots || []).forEach(function (s) { var aid = sv[s.k] || s.def, as = (Studio.assets || []).filter(function (a) { return a.id === aid; })[0]; SL[s.k] = as ? { img: img(as.src), w: as.w, h: as.h, id: aid, olha: as.olha } : null; });
    api.slot = function (k) { return SL[k]; };
    var pv = {}; try { pv = JSON.parse(localStorage.getItem("st_pal_" + id) || "{}"); } catch (_) {}
    var PL = (def.paleta || []), CH = [];
    PL.forEach(function (c) { var n = pv[c.n]; if (n && n.toLowerCase() !== c.c.toLowerCase()) { var o = hex2(c.c), w = hex2(n); CH.push({ o: o, d: [w[0] - o[0], w[1] - o[1], w[2] - o[2]], t: c.t || 44 }); } });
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
    var decFootY = null; /* pés do sapo na tela: imagens colocadas cuja base fica acima dele passam por trás */
    api.decBack = function (footY) { decFootY = footY; if (decOn(game, S)) decDraw(cv.getContext("2d"), id, W, decOff(game), "back", footY); };
    api.decFront = function (g2) { if (decOn(game, S)) decDraw(g2, id, W, decOff(game), game.decFoot ? "front" : null, decFootY); }; /* o jogo pode desenhar a camada da frente ele mesmo (antes do tom de hora do dia) */
    var game = def.create(api);
    function reset() { S.score = 0; S.t = 0; S.state = "play"; S.prevBest = S.best; S.newRec = false; S.hs = false; if (game.reset) game.reset(); }
    function pos(e) { var r = cv.getBoundingClientRect(), k = W / (r.width || W); inp.x = (e.clientX - r.left) * k; inp.y = (e.clientY - r.top) * k; }
    cv.addEventListener("pointerdown", function (e) {
      pos(e); inp.down = true; inp.tap = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {}
      if (S.state === "ready") { if (!(game.readyDown && game.readyDown(inp.x, inp.y))) reset(); } else if (S.state === "over" && S.overT > 0.6) { if (S.newRec && !S.hs) { S.hs = true; S.hsT = 0; } else if (S.newRec && S.hs) { if (hsTap(S, W, inp.x, inp.y)) reset(); } else reset(); }
      else if (S.state === "play" && game.onDown) game.onDown(inp.x, inp.y);
    });
    cv.addEventListener("pointermove", pos);
    cv.addEventListener("pointerup", function (ev) { pos(ev); inp.down = false; if (S.state === "ready" && game.readyUp) { if (game.readyUp(inp.x, inp.y)) reset(); } if (game.onUp) game.onUp(); });
    function kd(e) { inp.keys[e.key] = true; if (S.state !== "play" && (e.key === " " || e.key === "Enter")) { if (S.state === "ready") reset(); else if (S.overT > 0.6) { if (S.newRec && !S.hs) { S.hs = true; S.hsT = 0; } else reset(); } } }
    function ku(e) { inp.keys[e.key] = false; }
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    var last = performance.now(), raf = 0, dead = false;
    function frame(now) {
      if (dead) return; raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000) * (P.__vel || 1) * (window.Studio.timeScale || 1); last = now;
      if (S.state === "play" && !window.Studio.paused) { S.t += dt; game.update(dt); } else if (S.state === "over") { S.overT += dt; S.hsT = (S.hsT || 0) + dt; }
      /* fundo + jogo */
      g.fillStyle = "#FFF8E8"; g.fillRect(0, 0, W, H);
      game.draw(g);
      if (!game.decInline && decOn(game, S)) decDraw(g, id, W, decOff(game), game.decFoot ? "front" : null, decFootY);
      hud(g, S, W, def);
      if (S.state === "ready") { if (game.drawReady) game.drawReady(g); else overlay(g, W, "TOQUE PARA JOGAR", def.nome);  }
      if (S.state === "over") { if (S.newRec && S.hs) highScore(g, W, S); else over(g, W, S, game); }
      inp.tap = false;
    }
    raf = requestAnimationFrame(frame);
    run = { id: id, S: S, game: game, cv: cv, P: P, reset: reset, stop: function () { dead = true; cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); if (game.destroy) game.destroy(); } };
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
      text(g, S.tries + 1, 24 + bw + 8, 22 + bh / 2 - 7, 14.5 / 7, "#FFD93B", "#102532", 1);
      var ah = a.naturalHeight || 20, aw = a.naturalWidth || 28, sc3 = (ah + 3) / ah, dw = Math.round(aw * sc3), dh = ah + 3, cyy = 22 + bh + 8 + dh / 2; /* folha + número no canto superior esquerdo, embaixo do sapinho */
      var sct = 21 / 7;
      if (a.complete && a.naturalWidth) g.drawImage(a, 24, Math.round(cyy - dh / 2), dw, dh);
      text(g, S.score, 24 + dw + 8, Math.round(cyy - 10.5), sct, "#FFD93B", "#102532");
      var rt = "RECORDE " + S.best; text(g, rt, W - 10 - textW(rt, 1.2, 1), H - 28, 1.2, "#FFD93B", "#102532", 1); /* canto inferior direito, pequeno */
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
    var TALL = H > 390; /* tela alta do arcade do app: reorganizada (a de 378 de altura continua igual) */
    if (TALL) { textC(g, "RECORDE " + S.best, W / 2, 80, 2, "#BFD0FF"); textC(g, "TENTATIVA " + S.tries, W / 2, 106, 2, "#BFD0FF"); }
    else textC(g, "RECORDE " + S.best + "  ·  TENTATIVA " + S.tries, W / 2, 80, 2, "#BFD0FF");
    var GI = game && game.overImg && game.overImg();
    if (GI && GI.complete && GI.naturalWidth) { /* título em pixel do jogo (cor muda conforme o sapo): cai com um quique */
      var sc = 3 /* 3x exato: cada quadradinho do título = 3 px */, tw = GI.naturalWidth * sc, th = GI.naturalHeight * sc, u = Math.min(1, S.overT / 0.45), yo = u < 1 ? -Math.round((1 - u) * (1 - u) * 90) : Math.round(Math.sin(Math.min(1, (S.overT - 0.45) / 0.5) * Math.PI) * -4);
      g.imageSmoothingEnabled = false; g.drawImage(GI, Math.round((W - tw) / 2), (TALL ? Math.round(H * 0.435 - th / 2) : 106 + Math.round((126 - th) / 2)) + yo, tw, th);
    } else textC(g, "GAME OVER", W / 2, TALL ? Math.round(H * 0.435) : 130, 5, "#FFE24A", "#2A55E5");
    if (S.overT > 0.6 && Math.floor(performance.now() / 500) % 2) textC(g, S.newRec ? "NOVO RECORDE! TOQUE" : (TALL ? "TENTAR DE NOVO" : "TOQUE PARA JOGAR DE NOVO"), W / 2, TALL ? Math.round(H * 0.68) : 260, 2, S.newRec ? "#FFE600" : "#FFE24A");
  }


  /* ===== HIGH SCORE (estilo arcade, igual ao do jogo das moedas): aparece quando a pessoa bate o próprio recorde ===== */
  var HS_RIV = ["PAU", "MAR", "RUI", "LUC", "DUD"], HS_F = [1.9, 1.5, 1.2, 0.85, 0.6], HS_L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function hsName() { var n = ""; try { n = (localStorage.getItem("cf_name") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3); } catch (_) {} while (n.length < 3) n += "A"; return n; }
  function hsRows(S) { /* 5 linhas: rivais + eu, em ordem de pontos */
    var all = HS_RIV.map(function (n, i) { return { n: n, s: Math.max(S.score + 1 + i, Math.round(S.score * HS_F[i])) }; });
    all[3].s = Math.max(1, Math.min(all[3].s, S.score - 1)); all[4].s = Math.max(1, Math.min(all[4].s, all[3].s - 1));
    all.push({ n: hsName(), s: S.score, me: true });
    all.sort(function (a, b) { return b.s - a.s || (a.me ? -1 : 1); });
    return all.slice(0, 5);
  }
  function hsGeo(W) { var T = H > 390; /* tela alta do app: tudo maior e mais espalhado (a de 378 continua igual) */ var f = function (v) { return Math.round(H * v); };
    return { T: T, scY: T ? f(0.076) : 44, scS: T ? 6 : 4, crH: T ? 42 : 28, titY: T ? f(0.185) : 78, titS: T ? 3 : 2, nrS: T ? 2 : 3, hdS: T ? 2 : 1.6, rS: T ? 2.5 : 2, lbH: T ? 26 : 20, toqueY: T ? f(0.683) : 276, x0: Math.round(W / 2 - 150), rowY: T ? f(0.305) : 114, hdY: T ? f(0.264) : 98, rowH: T ? 38 : 30, colRank: 14, colScore: 100, colName: 200, ltW: T ? 26 : 22, btn: { x: Math.round(W / 2 - 100), y: T ? f(0.745) : 304, w: 200, h: 36 } }; }
  function hsTap(S, W, x, y) { /* toque num rótulo do nome troca a letra; toque no botão de baixo joga de novo */
    var G = hsGeo(W), rows = hsRows(S), me = -1; rows.forEach(function (r, i) { if (r.me) me = i; });
    if (G.T && (S.hsT || 0) < 2.6) return false; /* durante a vinheta do high score ninguém toca em nada */
    if (y >= G.btn.y - 6 && y <= G.btn.y + G.btn.h + 6 && x >= G.btn.x - 6 && x <= G.btn.x + G.btn.w + 6) return true;
    if (me >= 0) { var ry = G.rowY + me * G.rowH; if (y >= ry - 4 && y <= ry + G.rowH) { var k = Math.floor((x - (G.x0 + G.colName)) / (G.ltW + 4)); if (k >= 0 && k < 3) { var n = hsName().split(""); var i = HS_L.indexOf(n[k]); n[k] = HS_L[(i + 1) % HS_L.length]; try { localStorage.setItem("cf_name", n.join("")); } catch (_) {} } } }
    return false;
  }
  function highScore(g, W, S) {
    var G = hsGeo(W), t = performance.now() / 1000, blink = Math.floor(t * 2.4) % 2 === 0;
    g.fillStyle = "#04050c"; g.fillRect(0, 0, W, H); g.fillStyle = "rgba(255,255,255,.035)"; for (var y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    if (G.T && (S.hsT || 0) < 2.6) { /* vinheta do high score (a mesma do jogo das moedas): entra com pulo e brilho, some e dá lugar à tabela */
      var hv = img("assets/high-score.svg"), ht = S.hsT || 0, tw0 = Math.round(Math.min(260, W * 0.72)), u0 = Math.min(1, ht / 0.52), st = Math.floor(u0 * 6) / 6, sc0 = u0 >= 1 ? 1 : st < 0.45 ? 0.55 + st / 0.45 * 0.57 : 1.12 - (st - 0.45) / 0.55 * 0.12, al = ht > 2.3 ? Math.max(0, (2.6 - ht) / 0.3) : (ht > 0.03 ? 1 : 0);
      if (hv.complete && hv.naturalWidth) { var th0 = Math.round(tw0 * hv.naturalHeight / hv.naturalWidth); g.save(); g.globalAlpha = al; g.shadowColor = "rgba(255,225,0,.5)"; g.shadowBlur = 8; g.imageSmoothingEnabled = false; g.translate(W / 2, Math.round(H * 0.4)); g.scale(sc0, sc0); g.drawImage(hv, -tw0 / 2, -th0 / 2, tw0, th0); g.restore(); }
      return;
    }
    if (blink) { g.save(); g.shadowColor = "#FFE600"; g.shadowBlur = 8; textC(g, "NOVO RECORDE!", W / 2, 14, G.nrS, "#FFE600"); g.restore(); }
    var cr = img("assets/coroa.svg"), sc = String(S.score), sw = textW(sc, G.scS), cw = cr.complete && cr.naturalWidth ? Math.round(G.crH * cr.naturalWidth / cr.naturalHeight) : G.crH;
    var tx = Math.round((W - (cw + 10 + sw)) / 2); if (cr.complete && cr.naturalWidth) g.drawImage(cr, tx, G.scY, cw, G.crH); text(g, sc, tx + cw + 10, G.scY, G.scS, "#FFFFFF");
    textC(g, "HIGH SCORE", W / 2, G.titY, G.titS, "#35E0FF");
    var hy = G.hdY; text(g, "RANK", G.x0 + G.colRank, hy, G.hdS, "#FF5FA8"); text(g, "SCORE", G.x0 + G.colScore, hy, G.hdS, "#FF5FA8"); text(g, "NAME", G.x0 + G.colName, hy, G.hdS, "#FF5FA8");
    var rows = hsRows(S), ord = ["1ST", "2ND", "3RD", "4TH", "5TH"];
    rows.forEach(function (r, i) {
      var y = G.rowY + i * G.rowH, col = r.me ? "#FFE600" : i < 3 ? "#35E0FF" : "#FFFFFF";
      if (r.me) { g.fillStyle = "rgba(255,230,0,.14)"; g.fillRect(G.x0 + 4, y - 5, 292, G.rowH - 4); g.fillStyle = "#FFE600"; g.fillRect(G.x0 + 4, y - 5, 292, 2); g.fillRect(G.x0 + 4, y + G.rowH - 11, 292, 2); }
      text(g, ord[i], G.x0 + G.colRank, y + 2, G.rS, col); text(g, String(r.s), G.x0 + G.colScore, y + 2, G.rS, col);
      for (var k = 0; k < 3; k++) { var lx = G.x0 + G.colName + k * (G.ltW + 4); if (r.me) { g.fillStyle = "rgba(255,230,0,.25)"; g.fillRect(lx - 2, y - 2, G.ltW, G.lbH); } text(g, r.n[k], lx + 4, y + 2, G.rS, col); }
    });
    textC(g, "TOQUE NAS LETRAS PARA TROCAR O NOME", W / 2, G.toqueY, 1.2, "#9aa3c7");
    var b = G.btn; g.fillStyle = "#FFE24A"; g.fillRect(b.x, b.y, b.w, b.h); g.fillStyle = "#8a6a00"; g.fillRect(b.x, b.y + b.h - 4, b.w, 4); textC(g, "JOGAR DE NOVO", W / 2, b.y + 11, 2, "#102532");
  }

  window.Studio = { setH: function (n) { H = Math.max(200, Math.round(n || 378)); }, getH: function () { return H; }, decScroll: function () { return run ? decOff(run.game) : 0; }, decShown: function () { return run ? decOn(run.game, run.S) : false; }, dec: decGet, decSave: decSave, decImg: decImg, decSize: decSize, res: res, setOv: setOv, hasOv: function (k) { return !!OV[k]; }, timeScale: 1, paused: false, live: function () { return run ? run.S : null; }, run: function () { return run; }, canvas: function () { return run ? run.cv : null; }, assets: [], register: register, start: start, stop: stop, games: GAMES, order: ORDER, H: H, text: text, img: img };
})();
