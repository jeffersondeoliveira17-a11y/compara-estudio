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
    var LEAF = api.img("assets/folhagem.png"), PIG = api.img("assets/porco-azul.png");

    /* ---------- fase (gerada fileira a fileira) ---------- */
    var rows = [], BANK = 26;
    function bankW(y, side) { return BANK + Math.round((Math.sin(y * 0.045 + side * 2 + seed % 7) * 6 + Math.sin(y * 0.11 + side) * 3) / 4) * 4; }
    function row(r) {
      while (rows.length <= r) {
        var n = rows.length, R = rng(seed * 31 + n * 977), prev = rows[n - 1], items = [], lo = BANK + 54, hi = W - BANK - 54;
        var pathX = n === 0 ? W / 2 : Math.max(lo, Math.min(hi, prev.pathX + (R() * 2 - 1) * P.zig));
        var stone = n === 0 || n % P.pedra === 0;
        if (stone) items.push({ x: n === 0 ? W / 2 : pathX, y: -n * ROWH, type: "stone", st: "idle", t: 0, v: 0, r: n });
        else {
          items.push({ x: pathX, y: -n * ROWH + (R() - .5) * 10, type: "real", st: "idle", t: 0, v: Math.floor(R() * 8), r: n });
          var extra = 1 + Math.floor(R() * 2);
          for (var e = 0; e < extra; e++) {
            var x = lo + R() * (hi - lo), ok = true;
            items.forEach(function (o) { if (Math.abs(o.x - x) < 62) ok = false; });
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
          if (p === pig.on || p.st === "gone" || p.st === "sink") return;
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
        var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#1FC4D8"); gr.addColorStop(1, "#27D6BE");
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        var oy = -((cam * 0.9) % 160 + 160) % 160;
        for (var yy = oy - 160; yy < H; yy += 160) for (var xx = 0; xx < W; xx += 160) g.drawImage(TILE, xx, yy);
        /* margens de grama onduladas */
        for (var s = 0; s < 2; s++) {
          for (var y = -8; y < H + 8; y += 4) {
            var wy = y + cam, bw = bankW(wy, s), x0 = s ? W - bw : 0;
            g.fillStyle = "#3FAE4C"; g.fillRect(s ? x0 : 0, y, bw, 4);
            g.fillStyle = "#6FE05A"; g.fillRect(s ? x0 + 4 : bw - 12, y, 8, 4);
            g.fillStyle = "#2C7F46"; g.fillRect(s ? x0 : bw - 4, y, 4, 4);
            if (Math.floor(wy / 4) % 5 === 0) { g.fillStyle = "#B8F56A"; g.fillRect(s ? x0 + 8 : bw - 16, y, 4, 4); }
          }
          /* flores e folhagens fixas no mundo */
          for (var k = Math.floor(cam / 130) - 1; k < Math.floor((cam + H) / 130) + 2; k++) {
            var R = rng(k * 131 + s * 17 + seed % 97), fy = k * 130 + R() * 60 - cam, bwk = bankW(k * 130 + cam * 0, s);
            if (R() < 0.7) { var lw = 30, lh = Math.round(30 * LEAF.naturalHeight / (LEAF.naturalWidth || 1)); if (LEAF.complete && LEAF.naturalWidth) g.drawImage(LEAF, s ? W - bwk - 6 : bwk - lw + 6 - 8 + 8 * (1), fy, lw, lh); }
            var fx0 = s ? W - bwk + 8 + R() * 6 : bwk - 22 - R() * 6; g.fillStyle = "#fff"; g.fillRect(fx0, fy + 36, 4, 4); g.fillStyle = "#FFE24A"; g.fillRect(fx0 + 1, fy + 37, 2, 2);
          }
        }
        /* ondulações */
        fx.forEach(function (f) { if (f.k !== "r") return; var u = f.t / 0.9, rr = (f.big ? 46 : 28) * u + 6; g.strokeStyle = "rgba(255,255,255," + (0.7 * (1 - u)) + ")"; g.lineWidth = 2; g.beginPath(); g.ellipse(f.x, f.y - cam, rr, rr * 0.45, 0, 0, 7); g.stroke(); });
        /* folhas e pedras */
        var list = padsNear(cam - 40, cam + H + 40).slice().sort(function (a, b) { return a.y - b.y; });
        list.forEach(function (p) {
          if (p.st === "gone") return;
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
