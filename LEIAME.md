# Estúdio de jogos · Compara

Área de jogo igual à da landing (largura da tela × 378 px). Abra `index.html` (de preferência com um servidor local, ex.: `python -m http.server`).

- **Barra do topo**: escolhe o jogo, o tamanho (celular/tablet/navegador) e reinicia.
- **Painel à direita**: sliders dos `params` do jogo; salvam sozinhos. "Copiar valores" copia o JSON para me mandar.
- **Novo jogo**: copie `games/modelo.js`, mude `id` e `nome`, e inclua o `<script>` no `index.html`.
- O motor já traz: moeda + pontos, coroa + recorde (salvo por jogo), tela de "toque para jogar" e GAME OVER.
- Fonte pixel: `api.text(g, "TEXTO", x, y, escala, cor, sombra)`.
