/* Exemplo: porquinho pega moedas, bigorna = fim de jogo. Arraste/mova para andar. */
Studio.register({
  id: "pega-moedas", nome: "Pega-moedas (exemplo)",
  params: [
    { k: "vel", nome: "Queda (px/s)", min: 60, max: 400, step: 10, def: 150 },
    { k: "freq", nome: "Intervalo (s x100)", min: 20, max: 150, step: 5, def: 70 },
    { k: "porco", nome: "Tamanho do porco", min: 40, max: 110, step: 2, def: 64 },
  ],
  create: function (api) {
    /* som da moeda (código do https://sfxr.me/) */
    var SOM_MOEDA = "34T6PkidP8feZSUjg7JJqtMwjKUNLTeAXLdZrmFjup5s2zy2r5RKJwwu7E73T7BbFdai6DSbazrooNkidz9k8ym47TfF4HtsGBrfYfJkEoJmk4m1EfZ6WFSV5";
    var P = api.P, W = api.W, H = api.H, it, px, tm;
    function reset() { it = []; px = W / 2; tm = 0; }
    reset();
    return {
      reset: reset,
      update: function (dt) {
        var k = api.input.keys; if (k.ArrowLeft) px -= 320 * dt; if (k.ArrowRight) px += 320 * dt;
        if (api.input.down || api.input.x !== W / 2) px += (api.input.x - px) * Math.min(1, 14 * dt);
        px = Math.max(P.porco / 2, Math.min(W - P.porco / 2, px));
        tm -= dt; if (tm <= 0) { tm = P.freq / 100; it.push({ x: api.rnd(14, W - 14), y: -20, bad: Math.random() < 0.2 }); }
        var por = { x: px - P.porco / 2, y: H - P.porco - 4, w: P.porco, h: P.porco * 0.8 };
        it.forEach(function (o) { o.y += P.vel * dt; });
        it = it.filter(function (o) {
          if (api.hit({ x: o.x - 10, y: o.y - 10, w: 20, h: 20 }, por)) { if (o.bad) api.gameOver(); else { api.addScore(1); if (window.Studio && Studio.sfx) Studio.sfx.play(SOM_MOEDA, 0.6); } return false; }
          return o.y < H + 20;
        });
      },
      draw: function (g) {
        it.forEach(function (o) { if (o.bad) api.rect(g, o.x - 10, o.y - 8, 20, 16, "#102532"); else api.coin(g, o.x, o.y, 8); });
        var im = api.img("assets/porco-azul.png");
        if (im.complete && im.naturalWidth) g.drawImage(im, px - P.porco / 2, H - P.porco - 4, P.porco, P.porco * im.naturalHeight / im.naturalWidth);
        else api.rect(g, px - 20, H - 50, 40, 40, "#2A55E5");
      },
    };
  },
});
