/* MODELO — copie este arquivo, troque o id/nome e mexa em create().
   Depois adicione <script src="games/SEU-JOGO.js"></script> no index.html.
   api: W,H (área), g (canvas), P (ajustes), input {x,y,down,keys}, addScore(n), gameOver(),
        img(src), text(g,t,x,y,escala,cor,sombra), textC, rect, rnd, hit, coin */
Studio.register({
  id: "modelo", nome: "Modelo (toque = ponto)",
  params: [
    { k: "vel", nome: "Velocidade", min: 50, max: 400, step: 10, def: 160 },
    { k: "tam", nome: "Tamanho do alvo", min: 16, max: 80, step: 2, def: 40 },
  ],
  create: function (api) {
    var P = api.P, alvo;
    function reset() { alvo = { x: api.W / 2 - P.tam / 2, y: 40, w: P.tam, h: P.tam }; }
    reset();
    return {
      reset: reset,
      onDown: function (x, y) { if (x > alvo.x && x < alvo.x + alvo.w && y > alvo.y && y < alvo.y + alvo.h) { api.addScore(1); alvo.y = 40; alvo.x = api.rnd(10, api.W - alvo.w - 10); } },
      update: function (dt) { alvo.y += P.vel * dt; if (alvo.y > api.H) api.gameOver(); },
      draw: function (g) { api.rect(g, alvo.x, alvo.y, alvo.w, alvo.h, "#F6B003"); },
    };
  },
});
