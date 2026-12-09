/* PULO NA VITÓRIA-RÉGIA — porquinho sobe o rio pulando de folha em folha.
   Toque na folha para onde quer pular. Folha falsa afunda logo depois que você pousa.
   Pedra = ponto de salvamento: se cair, volta para a última pedra. */
Studio.register({
  id: "vitoria-regia", nome: "Pulo na Vitória-Régia",
  params: [
    { k: "alcance", nome: "Alcance do pulo (px)", min: 90, max: 260, step: 5, def: 150 },
    { k: "falsas", nome: "Folhas falsas (%)", min: 0, max: 80, step: 5, def: 30 },
    { k: "queda", nome: "Tempo até afundar (s x100)", min: 10, max: 150, step: 5, def: 50 },
    { k: "dica", nome: "Dica visual da falsa", min: 0, max: 100, step: 5, def: 60 },
    { k: "pedra", nome: "Pedra a cada N fileiras", min: 4, max: 30, step: 1, def: 10 },
    { k: "vidas", nome: "Vidas", min: 1, max: 9, step: 1, def: 3 },
    { k: "zig", nome: "Zigue-zague do caminho", min: 20, max: 140, step: 5, def: 90 },
    { k: "agua", nome: "Água: 0 azul · 100 turquesa", min: 0, max: 100, step: 5, def: 0 },
    { k: "porco", nome: "Tamanho do porco", min: 30, max: 70, step: 2, def: 46 },
  ],
  create: function (api) {
    var P = api.P, W = api.W, H = api.H, ROWH = 62, SC = 2;
    var seed = (Math.random() * 1e9) | 0; /* mesma semente = mesmo rio (para jogar online depois) */
    function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function mk(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
    function px(c, x, y, col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); }

    /* ---------- arte (pixel art gerada por código) ---------- */
    function padSprite(variant, fake) {
      var w = 30, h = 20, c = mk(w, h), g = c.getContext("2d"), cx = 15, cy = 9, a = 13.5, b = 8, na = variant / 8 * Math.PI * 2;
      var d = Math.max(0, Math.min(1, P.dica / 100));
      function mix(c1, c2, t) { return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(c1[i] + (c2[i] - c1[i]) * t); }).join(",") + ")"; }
      var base = [76, 200, 74], light = [150, 240, 104], dark = [38, 150, 70], lip = [22, 100, 62], line = [18, 74, 52];
      var fbase = [150, 190, 70], flight = [214, 226, 110], fdark = [120, 130, 50];
      function inside(x, y, yo) {
        var dx = (x + .5 - cx) / a, dy = (y + .5 - cy - (yo || 0)) / b;
        if (dx * dx + dy * dy > 1) return false;
        var ang = Math.atan2(dy, dx), da = Math.abs(((ang - na + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        return !(da < 0.2 && dx * dx + dy * dy > 0.04); /* entalhe da folha */
      }
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var top = inside(x, y, 0), under = inside(x, y, 2);
        if (!top && !under) continue;
        if (!top) { px(g, x, y, "rgb(" + lip + ")"); continue; }
        var edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
        if (edge) { px(g, x, y, "rgb(" + line + ")"); continue; }
        var dx = (x + .5 - cx) / a, dy = (y + .5 - cy) / b, k = dx * -0.5 + dy * -0.9, r = Math.sqrt(dx * dx + dy * dy);
        var cb = base, cl = light, cd = dark; if (fake) { cb = [base[0] + (fbase[0] - base[0]) * d, base[1] + (fbase[1] - base[1]) * d, base[2] + (fbase[2] - base[2]) * d]; cl = [light[0] + (flight[0] - light[0]) * d, light[1] + (flight[1] - light[1]) * d, light[2] + (flight[2] - light[2]) * d]; cd = [dark[0] + (fdark[0] - dark[0]) * d, dark[1] + (fdark[1] - dark[1]) * d, dark[2] + (fdark[2] - dark[2]) * d]; }
        var col = k > 0.45 && r > 0.35 ? cl : (dy > 0.45 ? cd : cb);
        var ang = Math.atan2(dy, dx); /* nervuras */
        if (r > 0.22 && r < 0.92 && Math.abs(((ang * 8 / Math.PI) % 2 + 2) % 2 - 1) > 0.88) col = (col === cl ? cb : cd);
        if (((x * 3 + y * 5) % 11) === 0 && k > 0) col = cl; /* riscado do desenho à mão */
        px(g, x, y, typeof col === "string" ? col : "rgb(" + col.map(Math.round) + ")");
      }
      if (fake && d > 0.35) { /* rachadura e mancha */
        g.fillStyle = "rgba(110,70,30," + (0.35 + d * 0.5) + ")";
        var rr = rng(variant * 7 + 3), i;
        for (i = 0; i < 4; i++) g.fillRect(9 + Math.floor(rr() * 12), 5 + Math.floor(rr() * 7), 1 + (i % 2), 1);
      }
      return c;
    }
    function stoneSprite() {
      var w = 34, h = 24, c = mk(w, h), g = c.getContext("2d"), cx = 17, cy = 12, a = 15.5, b = 9.5;
      function ins(x, y) { var dx = Math.abs(x + .5 - cx) / a, dy = Math.abs(y + .5 - cy) / b; return Math.pow(dx, 2.6) + Math.pow(dy, 2.6) <= 1; }
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        if (!ins(x, y)) continue;
        if (!ins(x - 1, y) || !ins(x + 1, y) || !ins(x, y - 1) || !ins(x, y + 1)) { px(g, x, y, "#3E2F45"); continue; }
        var nx = (x + .5 - cx) / a, ny = (y + .5 - cy) / b, k = -0.6 * nx - 0.8 * ny;
        px(g, x, y, k > 0.5 ? "#D8CCD0" : k > -0.1 ? "#B3A7AE" : ny > 0.3 ? "#6C6068" : "#8E828A");
        if (((x * 7 + y * 3) % 13) === 0 && k < 0.5) px(g, x, y, "#6C6068");
      }
      g.fillStyle = "#5CC24A"; g.fillRect(10, 5, 4, 1); g.fillRect(11, 4, 2, 1); g.fillRect(22, 14, 3, 1);
      return c;
    }
    var PADS = [], FAKES = [], i;
    for (i = 0; i < 8; i++) { PADS.push(padSprite(i, false)); FAKES.push(padSprite(i, true)); }
    var STONE = stoneSprite();
    /* água: textura de riscos em diagonal, como o céu da referência */
    var TILE = mk(160, 160), tg = TILE.getContext("2d"), tr = rng(11);
    for (i = 0; i < 70; i++) { var tx = tr() * 160, ty = tr() * 160, l = 8 + tr() * 16; tg.fillStyle = tr() < 0.5 ? "rgba(255,255,255,.16)" : "rgba(8,120,160,.14)"; for (var s = 0; s < l; s += 2) tg.fillRect(Math.round((tx + s * 0.5) % 160), Math.round((ty + s) % 160), 2, 2); }
    var GRASS = mk(160, 160), gg = GRASS.getContext("2d"), gr2 = rng(5);
    gg.fillStyle = "#86AA4E"; gg.fillRect(0, 0, 160, 160);
    for (i = 0; i < 160; i++) { var gx = gr2() * 160, gy = gr2() * 160, ln = 4 + gr2() * 8, lt = gr2() < 0.55; gg.fillStyle = lt ? "#B1BC42" : "#5F8C4E"; for (var q = 0; q < ln; q += 2) gg.fillRect(Math.round((gx + q * 0.5) % 160), Math.round((gy + q) % 160), 2, 2); }
    var LEAF = api.img("assets/folhagem.png"), PIG = api.img("assets/porco-azul.png");

    /* ---------- fase (gerada fileira a fileira) ---------- */
    /* cena inicial (vetorizada da referência, sem o menino): 80x82 células; a água é transparente e o lago continua por cima */
    var SW = 80, SH = 82, CELL = Math.ceil(W / SW), SLEFT = Math.round((W - SW * CELL) / 2), FEET = 52, STOP = -FEET * CELL, SBOT = STOP + SH * CELL;
    var MASK = ["11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111100110111111111111111111111111111111", "11111111111111111111111111111111111111111110000000011111111111111111111111111111", "11111111111111111111111111111111111111111100000000000111111111111111111111111111", "11111111111111111111111111111111111111111000000000000011111111111111111111111111", "11111111111111111111111111111111111111110000000000000001111111111111111111111100", "00011111111111111111111111111111111111100000000000000001111111111111111111111000", "00000111111111111111111111111111111111000000000000000000111111111111111111110000", "00000011111111111111111111111111111110000000000000000000001111111111111111100000", "00000001111111111111111111111111111110000000000000000000000111111111111111000000", "00000001111111111111111111111111111110000000000000000000000111111111111111000000", "00000000111111111111111111111111111111100000100000000000000111111111111110000000", "00000000011111111111111111111111111111111111111111111000011111111111111110000000", "00000000001111111111111111111111111111111111111111111111111111111111111100000000", "00000000001111111111111111111111111111111111111111111111111111111111111110000000", "00000000000011111111111111111111111111100000111111111111111111111111010000000000", "00000000000001111111111111111111111111000000011111111111111111111110000000000000", "00000000000000111111111111111111111110000000000011111111111111111100000000000000", "00000000000000111111111111111111111000000000000001111111111111111000000000000000", "00000000000000011111111111111111100010000000000000011111111111110000000000000000", "00000000000000001111111111111111100100000000000000011111111111100000000000000000", "00000000000000000111111111111111100010000000001100011111111111100000000000000000", "00000000000000000011111111111111110001111111110011111111111111100000000000000000", "00000000000000000011111111111111111100001111111111111111111111100000000000000000", "00000000000000000001111111111111111111111111111111111111111100000000000000000000", "00000000000000000000111111111111111111111111111111111110001000000000000000000000", "00000000000000000000011111111111111111111111111111111100000000000000000000000000", "00000000000000000000011111111111111111111111111111110000000000000000000000000000", "00000000000000000000011111111111111111111111111111100000000000000000000000000000", "00000000000000000000011111111111111111111111111111000000000000000000000000000000", "00000000000000000000011111111111111111111111111111000000000000000000000000000000", "00000000000000000000011111111111111111111111111111000000000000000000000000000000", "00000000000000000000011111111111111111111111111000000000000000000000000000000000", "00000000000000000000011111111111111111111111110000000000000000000000000000000000", "00000000000000000001111111111111111111111111110000000000000000000000000000000000", "00000000000000111111111111111111111111111111110000000000000000000000000000000000", "00000000000000011111111111111111111111111111110000000000000000000000000000000000", "00000000000000000001111111111111111111111111110000000000000000000000000000000000", "00000000000000000000111111111111111111111111100000000000000000000000000000000000", "00000000000000000000011111111111111111111111000000000000000000000000000000000000", "00000000000000000000000111111111111111111110000000000000000000000000000000000000", "00000000000000000000000001111111111111111100000000000000000000000000000000000000", "00000000000000000000000000011111111110000000000000000000000000000000000000000000", "00000000000000000000000000000111111000000000000000000000000000000000000000000000", "00000000000000000000000000000001101000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000"];
    var SCENE = api.img("assets/inicio-lagoa.png");
    function sceneRow(y) { /* extensão da água na linha y (mundo) dentro da cena */
      var r = Math.max(0, Math.min(SH - 1, Math.floor((y - STOP) / CELL))), m = MASK[r], a = m.indexOf("1"), b = m.lastIndexOf("1");
      return a < 0 ? { L: W / 2 - 40, R: W / 2 + 40 } : { L: SLEFT + a * CELL, R: SLEFT + (b + 1) * CELL };
    }
    function waterAt(x, y) { if (y < STOP) return true; var cx = Math.floor((x - SLEFT) / CELL), cy = Math.floor((y - STOP) / CELL); if (cy >= SH || cx < 0 || cx >= SW) return false; return MASK[cy].charAt(cx) === "1"; }
    function freeSpot(x, y) { for (var dx = -18; dx <= 18; dx += 9) for (var dy = -10; dy <= 10; dy += 10) if (!waterAt(x + dx, y + dy)) return false; return true; }
    var rows = [], WMIN = Math.max(210, W * 0.58), WMAX = W - 64, PH = rng(seed)(), P1 = PH * 6, P2 = PH * 17, P3 = PH * 11;
    function q4(v) { return Math.round(v / 4) * 4; }
    /* margens da lagoa: a largura e o formato mudam conforme sobe */
    function chan(y) {
      if (y >= STOP) return sceneRow(y);
      var S = sceneRow(STOP), t = Math.max(0, Math.min(1, (STOP - y) / 260)); t = t * t * (3 - 2 * t); var Pr = chanP(y);
      return { L: q4(S.L + (Pr.L - S.L) * t), R: q4(S.R + (Pr.R - S.R) * t) };
    }
    function chanP(y) {
      var wf = 0.5 + 0.5 * (0.65 * Math.sin(y / 190 + P1) + 0.35 * Math.sin(y / 77 + P2));
      var w = WMIN + (WMAX - WMIN) * wf, cm = Math.max(0, Math.min(46, (W - w) / 2 - 10)), c = W / 2 + Math.sin(y / 310 + P3) * cm;
      var jl = Math.sin(y * 0.061 + P1) * 6 + Math.sin(y * 0.17 + P2) * 3, jr = Math.sin(y * 0.053 + P2) * 6 + Math.sin(y * 0.19 + P3) * 3;
      return { L: Math.max(8, q4(c - w / 2 + jl)), R: Math.min(W - 8, q4(c + w / 2 + jr)) };
    }
    function cliffAmt(y, s) { return Math.min(1, 0.5 + 0.5 * Math.sin(y * 0.021 + s * 3 + P2) * Math.cos(y * 0.007 + P1) + Math.max(0, 1 - (STOP - y) / 300) * 0.5); }
    function row(r) {
      while (rows.length <= r) {
        var n = rows.length, R = rng(seed * 31 + n * 977), prev = rows[n - 1], items = [], ch = chan(-n * ROWH), lo = ch.L + 46, hi = ch.R - 46;
        var pathX = n === 0 ? W / 2 : Math.max(lo, Math.min(hi, Math.max(prev.pathX - P.zig, Math.min(prev.pathX + P.zig, prev.pathX + (R() * 2 - 1) * P.zig))));
        var stone = n % P.pedra === 0;
        if (n === 0) items.push({ x: SLEFT + 30.5 * CELL, y: 0, type: "start", st: "idle", t: 0, v: 0, r: 0 });
        else if (stone) items.push({ x: pathX, y: -n * ROWH, type: "stone", st: "idle", t: 0, v: 0, r: n });
        else {
          var ry = -n * ROWH + (R() - .5) * 10;
          if (!freeSpot(pathX, ry)) for (var sh = 9; sh < 240; sh += 9) { if (pathX + sh <= hi && freeSpot(pathX + sh, ry)) { pathX += sh; break; } if (pathX - sh >= lo && freeSpot(pathX - sh, ry)) { pathX -= sh; break; } }
          items.push({ x: pathX, y: ry, type: "real", st: "idle", t: 0, v: Math.floor(R() * 8), r: n });
          var extra = 1 + Math.floor(R() * 2) + (hi - lo > 190 ? 1 : 0);
          for (var e = 0; e < extra; e++) {
            var x = lo + R() * (hi - lo), ok = true;
            items.forEach(function (o) { if (Math.abs(o.x - x) < 62) ok = false; }); if (!freeSpot(x, -n * ROWH)) ok = false;
            if (ok) items.push({ x: x, y: -n * ROWH + (R() - .5) * 14, type: R() * 100 < P.falsas ? "fake" : "real", st: "idle", t: 0, v: Math.floor(R() * 8), r: n });
          }
        }
        rows.push({ pathX: pathX, items: items });
      }
      return rows[r];
    }
    function padsNear(y0, y1) { /* mundo: y0 < y1 */
      var out = [], r0 = Math.max(0, Math.floor(-y1 / ROWH) - 1), r1 = Math.ceil(-y0 / ROWH) + 1;
      for (var r = r0; r <= r1; r++) out = out.concat(row(r).items);
      return out;
    }

    /* ---------- estado ---------- */
    var pig, cam, fx, lives, cp, climbed, pop, fallT;
    function reset() {
      rows = []; seed = (Math.random() * 1e9) | 0; var s0 = row(0).items[0];
      pig = { x: s0.x, y: s0.y, on: s0, st: "idle", t: 0, from: null, to: null, sq: 0 };
      cp = s0; cam = s0.y - H * 0.6; fx = []; lives = P.vidas; climbed = 0; pop = 0; fallT = 0;
    }
    reset();
    function ripple(x, y, big) { fx.push({ k: "r", x: x, y: y, t: 0, big: big }); }
    function jumpTo(p) {
      pig.st = "jump"; pig.t = 0; pig.from = { x: pig.x, y: pig.y }; pig.to = p;
      if (pig.on && pig.on.type === "stone") ripple(pig.on.x, pig.on.y + 6, 0);
      pig.on = null;
    }
    function fall() {
      pig.st = "fall"; pig.t = 0; fallT = 0; ripple(pig.x, pig.y + 4, 1);
      for (var k = 0; k < 8; k++) fx.push({ k: "d", x: pig.x, y: pig.y, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 90, t: 0 });
    }
    function land(p) {
      if (p.st === "gone" || p.st === "sink") { pig.x = p.x; pig.y = p.y; fall(); return; }
      pig.st = "idle"; pig.on = p; pig.x = p.x; pig.y = p.y; pig.sq = 0.18; ripple(p.x, p.y + 6, 0);
      if (p.r > climbed) { api.addScore(p.r - climbed); climbed = p.r; }
      if (p.type === "stone" && p.r > cp.r) { cp = p; pop = 1.2; ripple(p.x, p.y + 6, 1); }
      if (p.type === "fake") { p.st = "wob"; p.t = 0; }
    }

    return {
      reset: reset,
      onDown: function (sx, sy) {
        if (pig.st !== "idle") return;
        var wx = sx, wy = sy + cam, best = null, bd = 60;
        padsNear(wy - 90, wy + 90).forEach(function (p) {
          if (p === pig.on || p.type === "start" || p.st === "gone" || p.st === "sink") return;
          var d = Math.hypot((p.x - wx) * 0.8, (p.y - wy) * 1.3); if (d < bd) { bd = d; best = p; }
        });
        if (best && Math.hypot(best.x - pig.x, best.y - pig.y) <= P.alcance) jumpTo(best);
      },
      update: function (dt) {
        /* câmera */
        cam += ((pig.y - H * 0.6) - cam) * Math.min(1, 5 * dt);
        padsNear(cam - 40, cam + H + 40).forEach(function (p) {
          if (p.st === "wob") { p.t += dt; if (p.t > P.queda / 100) { p.st = "sink"; p.t = 0; ripple(p.x, p.y + 6, 0); } }
          else if (p.st === "sink") { p.t += dt; if (pig.on === p && p.t > 0.12 && pig.st === "idle") { pig.on = null; fall(); } if (p.t > 0.5) p.st = "gone"; }
        });
        if (pig.sq > 0) pig.sq = Math.max(0, pig.sq - dt * 0.9);
        if (pig.st === "jump") {
          var T = 0.2 + Math.hypot(pig.to.x - pig.from.x, pig.to.y - pig.from.y) / 520; pig.t += dt; var u = Math.min(1, pig.t / T);
          pig.x = pig.from.x + (pig.to.x - pig.from.x) * u; pig.y = pig.from.y + (pig.to.y - pig.from.y) * u;
          if (u >= 1) land(pig.to);
        } else if (pig.st === "fall") {
          fallT += dt; if (fallT > 0.7) {
            lives--; if (lives <= 0) { api.gameOver(); return; }
            pig.st = "jump"; pig.t = 0; pig.from = { x: cp.x, y: cp.y - 120 }; pig.to = cp; pig.x = cp.x; pig.y = cp.y - 120; pig.on = null;
          }
        }
        if (pop > 0) pop -= dt;
        fx.forEach(function (f) { f.t += dt; if (f.k === "d") { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; } });
        fx = fx.filter(function (f) { return f.t < (f.k === "r" ? 0.9 : 0.6); });
      },
      draw: function (g) {
        g.imageSmoothingEnabled = false;
        var gr = g.createLinearGradient(0, 0, 0, H); var wa = P.agua / 100; function lm(a, b) { return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * wa); }) + ")"; } gr.addColorStop(0, lm([57, 138, 178], [31, 196, 216])); gr.addColorStop(1, lm([67, 147, 184], [39, 214, 190]));
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        var oy = -((cam * 0.9) % 160 + 160) % 160;
        for (var yy = oy - 160; yy < H; yy += 160) for (var xx = 0; xx < W; xx += 160) g.drawImage(TILE, xx, yy);
        /* margens: grama com textura de riscos, rocha e espuma */
        g.save(); g.translate(0, -cam);
        var GP = g.createPattern(GRASS, "repeat"), y0 = Math.floor((cam - 8) / 4) * 4, y1 = cam + H + 8, wy;
        function shore(left, e, wy2, cl) {
          var cw = cl > 0.42 ? 4 + Math.round((cl - 0.42) * 14) * 4 / 4 : 0; cw = Math.min(12, Math.round(cw / 4) * 4);
          var xs = left ? e - 2 : e + 2;
          if (cw) for (var j = 0; j < cw; j += 4) { g.fillStyle = j === 0 ? "#9E7A56" : (j === 4 ? "#704E55" : "#593D4F"); g.fillRect(left ? xs - 4 - j : xs + j, wy2, 4, 4); if ((wy2 / 4) % 3 === 0 && j === 0) { g.fillStyle = "#E6B27A"; g.fillRect(left ? xs - 3 : xs + 1, wy2, 2, 2); } }
          g.fillStyle = "#B1BC42"; g.fillRect(left ? xs - cw - 4 : xs + cw, wy2, 4, 4);
          g.fillStyle = "#3F6954"; g.fillRect(left ? xs - cw - 6 : xs + cw + 4, wy2, 2, 4);
          g.fillStyle = "#F6EBD0"; g.fillRect(left ? e - 2 : e, wy2, 2, 4);
        }
        for (wy = y0; wy < Math.min(y1, STOP + 4); wy += 4) {
          var c = chan(wy); g.fillStyle = GP; g.fillRect(0, wy, c.L, 4); g.fillRect(c.R, wy, W - c.R, 4);
          if (wy < STOP) { shore(true, c.L, wy, cliffAmt(wy, 0)); shore(false, c.R, wy, cliffAmt(wy, 1)); }
        }
        /* flores e folhagens */
        function flor(x, y, c1) { g.fillStyle = c1; g.fillRect(x + 2, y, 2, 6); g.fillRect(x, y + 2, 6, 2); g.fillStyle = "#fff6c8"; g.fillRect(x + 2, y + 2, 2, 2); }
        for (var kk = Math.floor((cam - 40) / 90); kk < Math.floor((cam + H) / 90) + 1; kk++) {
          var R2 = rng(kk * 523 + seed % 997), yy2 = kk * 90 + R2() * 70, ch = chan(yy2), lw = Math.round(30 * (LEAF.naturalHeight || 38) / (LEAF.naturalWidth || 44));
          for (var sd = 0; sd < 2; sd++) {
            var wid = sd ? W - ch.R : ch.L, fxp = sd ? ch.R + 10 + R2() * Math.max(0, wid - 24) : 4 + R2() * Math.max(0, wid - 24), cols = ["#FFE24A", "#fff", "#FF9A3C"];
            var cl2 = cols[Math.floor(R2() * 3)], rl = R2();
            if (yy2 < STOP - 12 && wid > 26) { flor(Math.round(fxp), Math.round(yy2), cl2); if (rl < 0.5 && wid > 40 && LEAF.complete && LEAF.naturalWidth) g.drawImage(LEAF, Math.round(sd ? ch.R + 8 + R2() * (wid - 44) : 4 + R2() * (wid - 44)), Math.round(yy2 + 12), 30, lw); }
          }
        }
        g.restore();
        /* ondulações */
        fx.forEach(function (f) { if (f.k !== "r") return; var u = f.t / 0.9, rr = (f.big ? 46 : 28) * u + 6; g.strokeStyle = "rgba(255,255,255," + (0.7 * (1 - u)) + ")"; g.lineWidth = 2; g.beginPath(); g.ellipse(f.x, f.y - cam, rr, rr * 0.45, 0, 0, 7); g.stroke(); });
        /* cena inicial */
        if (SBOT - cam > 0) { g.fillStyle = "#45324A"; g.fillRect(0, Math.round(SBOT - cam) - 2, W, H); g.drawImage(SCENE, SLEFT, Math.round(STOP - cam), SW * CELL, SH * CELL); }
        /* folhas e pedras */
        var list = padsNear(cam - 40, cam + H + 40).slice().sort(function (a, b) { return a.y - b.y; });
        list.forEach(function (p) {
          if (p.st === "gone" || p.type === "start") return;
          var sx = p.x, sy = p.y - cam, spr = p.type === "stone" ? STONE : (p.type === "fake" ? FAKES[p.v] : PADS[p.v]);
          var sc = SC, a = 1, off = 0;
          if (p.st === "wob") off = Math.sin(p.t * 60) * 1.5;
          if (p.st === "sink") { var u = p.t / 0.5; sc = SC * (1 - u * 0.4); a = 1 - u; sy += u * 8; }
          if (pig.on === p && pig.st === "idle" && p.type !== "stone") sy += 2 + Math.sin(performance.now() / 220);
          g.globalAlpha = a; g.drawImage(spr, Math.round(sx - spr.width * sc / 2 + off), Math.round(sy - spr.height * sc / 2), spr.width * sc, spr.height * sc); g.globalAlpha = 1;
          if (pig.st === "fall" || pig.st === "idle" || pig.st === "jump") { /* pig é desenhado depois */ }
        });
        /* porco */
        var pw = P.porco, ph = pw * (PIG.naturalHeight || 296) / (PIG.naturalWidth || 360), px_ = pig.x, py = pig.y - cam, lift = 0, sq = 1;
        if (pig.st === "jump") { var T = 0.2 + Math.hypot(pig.to.x - pig.from.x, pig.to.y - pig.from.y) / 520, u2 = Math.min(1, pig.t / T); lift = Math.sin(u2 * Math.PI) * 34; sq = 1 + Math.sin(u2 * Math.PI) * 0.12; g.fillStyle = "rgba(10,60,70,.25)"; g.beginPath(); g.ellipse(px_, py + 2, 14 - lift * 0.15, 5, 0, 0, 7); g.fill(); }
        if (pig.sq > 0) sq = 1 - pig.sq;
        if (pig.st === "fall") { var f = Math.min(1, fallT / 0.5); g.save(); g.globalAlpha = 1 - f; g.beginPath(); g.rect(0, 0, W, py + 6); g.clip(); g.translate(px_, py + f * 18 + 4); g.scale(1, 1 - f * 0.3); if (PIG.complete) g.drawImage(PIG, -pw / 2, -ph + 4, pw, ph); g.restore(); }
        else if (PIG.complete && PIG.naturalWidth) { g.save(); g.translate(px_, py - lift + 4); g.scale(1 / sq, sq); g.drawImage(PIG, -pw / 2, -ph, pw, ph); g.restore(); }
        else api.rect(g, px_ - 16, py - 30 - lift, 32, 30, "#2A55E5");
        fx.forEach(function (f) { if (f.k === "d") api.rect(g, f.x, f.y - cam, 3, 3, "rgba(255,255,255," + (1 - f.t / 0.6) + ")"); });
        /* vidas (canto direito) */
        for (var h = 0; h < lives; h++) { var hx = W - 22 - h * 22, hy = 20; g.fillStyle = "#7A1F2B"; g.fillRect(hx - 8, hy - 6, 16, 12); g.fillStyle = "#E8423F"; g.fillRect(hx - 6, hy - 6, 12, 10); g.fillRect(hx - 8, hy - 8, 6, 6); g.fillRect(hx + 2, hy - 8, 6, 6); g.fillStyle = "#FF8A80"; g.fillRect(hx - 6, hy - 6, 3, 3); }
        if (pop > 0) api.textC(g, "SALVO!", W / 2, 60, 3, "#fff", "#102532");
      },
    };
  },
});
