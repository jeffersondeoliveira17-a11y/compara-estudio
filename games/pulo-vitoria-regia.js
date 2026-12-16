/* PULO NA VITÓRIA-RÉGIA — porquinho sobe o rio pulando de folha em folha.
   Toque na folha para onde quer pular. Folha falsa afunda logo depois que você pousa.
   Pedra = descanso seguro. Cair = fim da tentativa; vale quantas folhas você sobe sem afundar. */
Studio.register({
  id: "vitoria-regia", nome: "Pulo do Sapo",
  params: [
    { g: "Sapo", k: "sapo", nome: "Tamanho do sapo (%)", min: 40, max: 400, step: 5, def: 230 },
    { g: "Sapo", k: "sapoParadoNormal", nome: "Tamanho do sapo parado, fase normal (%)", min: 20, max: 250, step: 5, def: 100 },
    { g: "Sapo", k: "sapoParadoInv", nome: "Tamanho do sapo parado, fase invertida (%)", min: 20, max: 250, step: 5, def: 115 },
    { g: "Sapo", k: "sapoPulandoNormal", nome: "Tamanho do sapo pulando, fase normal (%)", min: 20, max: 250, step: 5, def: 100 },
    { g: "Sapo", k: "sapoPulandoInv", nome: "Tamanho do sapo pulando, fase invertida (%)", min: 20, max: 250, step: 5, def: 110 },
    { g: "Sapo", k: "sapoSalvoNormal", nome: "Tamanho do sapo na pedra salva, fase normal (%)", min: 20, max: 250, step: 5, def: 78 },
    { g: "Sapo", k: "sapoIlhaY", nome: "Altura do sapo na ilha segura (px pra cima)", min: 0, max: 30, step: 1, def: 8 },
    { g: "Sapo", k: "sapoSalvoInv", nome: "Tamanho do sapo na pedra salva, fase invertida (%)", min: 20, max: 250, step: 5, def: 95 },
    { g: "Sapo", k: "sapoCaindoNormal", nome: "Tamanho do sapo afundando, fase normal (%)", min: 20, max: 250, step: 5, def: 78 },
    { g: "Sapo", k: "sapoCaindoInv", nome: "Tamanho do sapo afundando, fase invertida (%)", min: 20, max: 150, step: 5, def: 78 },
    { g: "Sapo", mais: 1, k: "mosca", nome: "Espera da mosquinha (s, 0 = nunca)", min: 0, max: 20, step: 1, def: 3 },
    { g: "Sombra do sapo", k: "sombra", nome: "Opacidade da sombra (%)", min: 0, max: 300, step: 5, def: 200 },
    { g: "Sombra do sapo", k: "sombraTom", nome: "Tom: 0 claro · 50 azulado · 100 preto", min: 0, max: 100, step: 5, def: 55 },
    { g: "Sombra do sapo", k: "sombraD", nome: "Distância dos pés (px)", min: -10, max: 60, step: 1, def: 3 },
    { g: "Sombra do sapo", k: "sombraC", nome: "Degradê (camadas)", min: 1, max: 8, step: 1, def: 4 },
    { g: "Sombra do sapo", k: "sombraL", nome: "Largura da sombra (%)", min: 30, max: 240, step: 5, def: 165 },
    { g: "Sombra do sapo", k: "luz", nome: "Luz: −100 esquerda · +100 direita", min: -100, max: 100, step: 5, def: 5 },
    { g: "Sombra do sapo", mais: 1, k: "sombraA", nome: "Altura da sombra (%)", min: 30, max: 240, step: 5, def: 100 },
    { g: "Pulo do sapo", mais: 1, k: "salto", nome: "Tamanho do salto na terra (px)", min: 30, max: 140, step: 5, def: 64 },
    { g: "Pulo do sapo", k: "alcance", nome: "Alcance do pulo (px)", min: 90, max: 260, step: 5, def: 200 },
    { g: "Pulo do sapo", k: "pulo", nome: "Velocidade do pulo (%)", min: 50, max: 220, step: 5, def: 100 },
    { g: "Mosca", k: "moscaFalsa", nome: "Moscas voando em volta das folhas (%)", min: 0, max: 100, step: 5, def: 20 },
    { g: "Mosca", k: "moscaT", nome: "Tamanho da mosca (%)", min: 30, max: 250, step: 5, def: 55 },
    { g: "Peixe", k: "peixes", nome: "Peixes na água (% das faixas)", min: 0, max: 100, step: 5, def: 45 },
    { g: "Peixe", k: "peixeLivre", nome: "Nadar em curvas pela água livre (1 = sim, 0 = só na horizontal)", min: 0, max: 1, step: 1, def: 1 },
    { g: "Peixe", k: "peixeT", nome: "Tamanho do peixe (px por quadradinho)", min: 0.5, max: 4, step: 0.1, def: 1.6 },
    { g: "Peixe", k: "peixePulo", nome: "Peixes que pulam (% de chance por ciclo)", min: 0, max: 100, step: 5, def: 75 },
    { g: "Peixe", k: "peixePuloT", nome: "Tamanho do pulo do peixe (%)", min: 30, max: 250, step: 5, def: 100 },
    { g: "Som", k: "somOn", nome: "Sons (0 = mudo · 100 = ligado)", min: 0, max: 100, step: 100, def: 100 },
    { g: "Som", k: "somVol", nome: "Volume dos sons (%)", min: 0, max: 100, step: 5, def: 35 },
    { g: "Som", k: "ambVol", nome: "Som ambiente: água do rio (0 = desligado)", min: 0, max: 100, step: 5, def: 25 },
    { g: "Escolha do sapo", k: "molduraT", nome: "Espessura da moldura (px por quadradinho)", min: 1, max: 8, step: 1, def: 4 },
    { g: "Patinho", k: "pato", nome: "Patinho na lagoa (0 = some · 100 = aparece)", min: 0, max: 100, step: 100, def: 80 },
    { g: "Patinho", k: "patoR", nome: "Girar o patinho (graus)", min: -180, max: 180, step: 5, def: 35 },
    { g: "Patinho", k: "patoSeg", nome: "Água acompanha o giro do patinho (%) · negativo = gira pro outro lado", min: -100, max: 100, step: 25, def: 100 },
    { g: "Patinho", k: "patoRA", nome: "Girar só a água (graus, soma ao anterior)", min: -180, max: 180, step: 5, def: -45 },
    { g: "Título", k: "tituloTr", nome: "Transição do título: 1 zoom · 2 queda com quique · 3 pixelada · 4 varredura · 5 flash neon · 6 blocos", min: 1, max: 6, step: 1, def: 2 },
    { g: "Patinho", k: "patoFixo", nome: "Posição: 0 = parado no ponto X/Y abaixo · 100 = vai e volta na faixa sem folhas (direita da ilha)", min: 0, max: 100, step: 100, def: 250 },
    { g: "Patinho", k: "patoX", nome: "Ponto X do patinho parado (quadradinhos da cena)", min: 40, max: 200, step: 1, def: 95 },
    { g: "Patinho", k: "patoY", nome: "Ponto Y do patinho parado (quadradinhos da cena)", min: 60, max: 170, step: 1, def: 88 },
    { g: "Patinho", k: "patoMais", nome: "Outros patinhos pelo rio (% das faixas)", min: 0, max: 100, step: 5, def: 25 },
    { g: "Patinho", k: "patoT", nome: "Tamanho do patinho (%)", min: 40, max: 300, step: 10, def: 100 },
    { g: "Patinho", k: "patoV", nome: "Velocidade do passeio (quadradinhos por segundo)", min: 1, max: 12, step: 0.5, def: 3 },
    { g: "Folhas acesas (noite)", k: "folhaLuz", nome: "Folha pisada volta à cor normal à noite (%) — 0 desliga", min: 0, max: 100, step: 5, def: 100 },
    { g: "Sombra das folhas", k: "folhaSomb", nome: "Opacidade da sombra (%) — 0 desliga", min: 0, max: 300, step: 5, def: 160 },
    { g: "Sombra das folhas", k: "folhaSombAuto", nome: "Escurece junto com a água (%) — mais forte quando a água fica escura", min: 0, max: 300, step: 10, def: 100 },
    { g: "Sombra das folhas", k: "folhaSombL", nome: "Largura (% da folha)", min: 30, max: 200, step: 5, def: 95 },
    { g: "Sombra das folhas", k: "folhaSombA", nome: "Altura (% da folha)", min: 20, max: 200, step: 5, def: 85 },
    { g: "Sombra das folhas", k: "folhaSombX", nome: "Deslocamento horizontal (px)", min: -20, max: 20, step: 1, def: 3 },
    { g: "Sombra das folhas", k: "folhaSombY", nome: "Deslocamento vertical (px)", min: -20, max: 30, step: 1, def: 6 },
    { g: "Folhas", k: "folha", nome: "Tamanho das folhas (%)", min: 40, max: 300, step: 5, def: 100 },
    { g: "Folhas", k: "folhaVar", nome: "Variação entre folhas (%)", min: 0, max: 70, step: 5, def: 35 },
    { g: "Folhas", k: "dens", nome: "Folhas por fileira", min: 2, max: 6, step: 1, def: 4 },
    { g: "Folhas", mais: 1, k: "fileira", nome: "Distância entre fileiras (px)", min: 44, max: 120, step: 2, def: 62 },
    { g: "Folhas", mais: 1, k: "desal", nome: "Desalinhamento vertical (px)", min: 0, max: 40, step: 2, def: 10 },
    { g: "Folhas", k: "vel", nome: "Velocidade das folhas (px/s)", min: 0, max: 80, step: 2, def: 4 },
    { g: "Folhas", mais: 1, k: "falsas", nome: "Folhas falsas (%)", min: 0, max: 80, step: 5, def: 30 },
    { g: "Folhas", k: "toqueIlha", nome: "Folga extra do toque na ilha / pedra (zona segura, px)", min: 0, max: 40, step: 1, def: 16 },
    { g: "Folhas", k: "toqueTol", nome: "Precisão do toque: folga além da borda da folha (px)", min: 0, max: 30, step: 1, def: 4 },
    { g: "Folhas", k: "quedaVar", nome: "Folhas falsas: quanto algumas afundam mais rápido (%)", min: 0, max: 80, step: 5, def: 45 },
    { g: "Folhas", mais: 1, k: "queda", nome: "Tempo até afundar (s x100)", min: 10, max: 150, step: 5, def: 50 },
    { g: "Folhas", mais: 1, k: "dica", nome: "Dica visual da falsa", min: 0, max: 100, step: 5, def: 25 },
    { g: "Árvore (cenário)", k: "arvX", nome: "Posição horizontal (centro, px)", min: -200, max: 600, step: 2, def: 348 },
    { g: "Árvore (cenário)", k: "arvY", nome: "Posição vertical (topo, px)", min: -200, max: 600, step: 2, def: 156 },
    { g: "Árvore (cenário)", k: "arvAnim", nome: "Árvore: 0 = desenho antigo · 100 = árvore animada nova", min: 0, max: 100, step: 100, def: 100 },
    { g: "Árvore (cenário)", k: "arvSat", nome: "Intensidade do verde (0 = calmo · 100 = vibrante)", min: 0, max: 100, step: 5, def: 40 },
    { g: "Árvore (cenário)", k: "arvT", nome: "Tamanho (px por quadradinho)", min: 0.5, max: 8, step: 0.1, def: 3.2 },
    { g: "Tronco", k: "troncoX", nome: "Posição horizontal (centro, px)", min: -100, max: 500, step: 2, def: 68 },
    { g: "Tronco", k: "troncoY", nome: "Posição vertical (centro, px)", min: 0, max: 400, step: 2, def: 278 },
    { g: "Tronco", k: "troncoR", nome: "Giro do tronco (graus, negativo = ponta direita sobe)", min: -90, max: 90, step: 1, def: -10 },
    { g: "Tronco", k: "troncoT", nome: "Tamanho do tronco (px por quadradinho)", min: 0.5, max: 4, step: 0.1, def: 1.7 },
    { g: "Ondas das ilhas", k: "ilhaOnda", nome: "Ilhas do rio · opacidade (%)", min: 0, max: 100, step: 5, def: 70 },
    { g: "Ondas das ilhas", k: "ilhaOndaD", nome: "Ilhas do rio · distância da borda (quadradinhos)", min: 0, max: 8, step: 0.5, def: 0.5 },
    { g: "Ondas das ilhas", k: "ilhaOndaC", nome: "Ilhas do rio · quanto da volta tem onda (%)", min: 10, max: 100, step: 5, def: 55 },
    { g: "Ondas das ilhas", k: "lagIlhaOnda", nome: "Ilha de começo · opacidade (%)", min: 0, max: 100, step: 5, def: 70 },
    { g: "Ondas das ilhas", k: "lagIlhaD", nome: "Ilha de começo · distância da borda (quadradinhos)", min: 1, max: 10, step: 1, def: 1 },
    { g: "Ondas das ilhas", k: "lagIlhaC", nome: "Ilha de começo · quanto da volta tem onda (%)", min: 10, max: 100, step: 5, def: 55 },
    { g: "Ondas das ilhas", k: "margemOnda", nome: "Encosta da lagoa · opacidade (%)", min: 0, max: 100, step: 5, def: 70 },
    { g: "Ondas das ilhas", k: "margemD", nome: "Encosta da lagoa · distância da borda (quadradinhos)", min: 1, max: 10, step: 1, def: 1 },
    { g: "Ondas das ilhas", k: "margemC", nome: "Encosta da lagoa · quanto da volta tem onda (%)", min: 10, max: 100, step: 5, def: 55 },
    { g: "Ondas das ilhas", k: "ilhaOndaT", nome: "Tamanho das ondinhas das ilhas do rio (%)", min: 40, max: 250, step: 5, def: 100 },
    { g: "Ondas das ilhas", k: "ilhaOndaV", nome: "Velocidade de todas as ondinhas (%)", min: 20, max: 300, step: 10, def: 100 },
    { g: "Sombra das ilhas", k: "ilhaSomb", nome: "Opacidade (%)", min: 0, max: 100, step: 5, def: 45 },
    { g: "Sombra das ilhas", k: "ilhaSombL", nome: "Largura (% da ilha)", min: 40, max: 200, step: 5, def: 105 },
    { g: "Sombra das ilhas", k: "ilhaSombX", nome: "Deslocamento X (px)", min: -60, max: 60, step: 1, def: 11 },
    { g: "Sombra das ilhas", k: "ilhaSombY", nome: "Deslocamento Y (px)", min: -40, max: 60, step: 1, def: 2 },
    { g: "Sombra das ilhas", k: "ilhaSombR", nome: "Girar (graus)", min: -90, max: 90, step: 5, def: 0 },
    { g: "Sombra da ilha de começo", k: "iniSomb", nome: "Opacidade (%)", min: 0, max: 100, step: 5, def: 45 },
    { g: "Sombra da ilha de começo", k: "iniSombL", nome: "Largura (% da ilha)", min: 40, max: 200, step: 5, def: 105 },
    { g: "Sombra da ilha de começo", k: "iniSombX", nome: "Deslocamento X (px)", min: -60, max: 60, step: 1, def: 11 },
    { g: "Sombra da ilha de começo", k: "iniSombY", nome: "Deslocamento Y (px)", min: -40, max: 60, step: 1, def: 2 },
    { g: "Sombra da ilha de começo", k: "iniSombR", nome: "Girar (graus)", min: -90, max: 90, step: 5, def: 0 },
    { g: "Tempo", k: "relogio", nome: "Mostrar o tempo de jogo (0 = não · 100 = sim)", min: 0, max: 100, step: 100, def: 100 },
    { g: "Sombra do tronco", k: "troncoSomb", nome: "Opacidade (%)", min: 0, max: 300, step: 5, def: 240 },
    { g: "Sombra do tronco", k: "troncoSombL", nome: "Largura (%)", min: 20, max: 200, step: 5, def: 95 },
    { g: "Sombra do tronco", k: "troncoSombA", nome: "Altura (%)", min: 10, max: 200, step: 5, def: 40 },
    { g: "Sombra do tronco", k: "troncoSombD", nome: "Distância da base (px)", min: -10, max: 30, step: 1, def: 3 },
    { g: "Água e ilhas", k: "rio", nome: "Água: 0 do jogo · 100 animada (vídeo)", min: 0, max: 100, step: 100, def: 100 },
    { g: "Água e ilhas", k: "rioV", nome: "Velocidade da água (%) — 100 = rápida, 20 = bem devagar", min: 1, max: 150, step: 1, def: 20 },
    { g: "Água e ilhas", k: "fundo", nome: "Fundo de pedras visível sob a água (%)", min: 0, max: 100, step: 1, def: 18 },
    { g: "Algas do fundo", k: "algas", nome: "Visibilidade das algas (%) — 0 desliga", min: 0, max: 100, step: 1, def: 75 },
    { g: "Algas do fundo", k: "algaT", nome: "Tamanho de todas (pixels por quadradinho — 1 = padrão, passo fino)", min: 0.5, max: 4, step: 0.05, def: 1 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE0", nome: "Alga 1 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX0", nome: "Alga 1 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY0", nome: "Alga 1 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO0", nome: "Alga 1 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL0", nome: "Alga 1 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX0", nome: "Alga 1 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY0", nome: "Alga 1 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE1", nome: "Alga 2 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX1", nome: "Alga 2 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY1", nome: "Alga 2 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO1", nome: "Alga 2 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL1", nome: "Alga 2 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX1", nome: "Alga 2 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY1", nome: "Alga 2 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE2", nome: "Alga 3 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX2", nome: "Alga 3 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY2", nome: "Alga 3 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO2", nome: "Alga 3 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL2", nome: "Alga 3 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX2", nome: "Alga 3 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY2", nome: "Alga 3 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE3", nome: "Alga 4 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX3", nome: "Alga 4 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY3", nome: "Alga 4 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO3", nome: "Alga 4 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL3", nome: "Alga 4 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX3", nome: "Alga 4 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY3", nome: "Alga 4 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE4", nome: "Alga 5 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX4", nome: "Alga 5 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY4", nome: "Alga 5 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO4", nome: "Alga 5 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL4", nome: "Alga 5 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX4", nome: "Alga 5 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY4", nome: "Alga 5 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE5", nome: "Alga 6 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX5", nome: "Alga 6 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY5", nome: "Alga 6 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO5", nome: "Alga 6 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL5", nome: "Alga 6 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX5", nome: "Alga 6 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY5", nome: "Alga 6 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE6", nome: "Alga 7 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX6", nome: "Alga 7 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY6", nome: "Alga 7 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO6", nome: "Alga 7 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL6", nome: "Alga 7 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX6", nome: "Alga 7 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY6", nome: "Alga 7 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE7", nome: "Alga 8 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX7", nome: "Alga 8 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY7", nome: "Alga 8 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO7", nome: "Alga 8 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL7", nome: "Alga 8 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX7", nome: "Alga 8 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY7", nome: "Alga 8 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE8", nome: "Alga 9 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX8", nome: "Alga 9 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY8", nome: "Alga 9 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO8", nome: "Alga 9 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL8", nome: "Alga 9 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX8", nome: "Alga 9 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY8", nome: "Alga 9 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE9", nome: "Alga 10 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX9", nome: "Alga 10 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY9", nome: "Alga 10 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO9", nome: "Alga 10 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL9", nome: "Alga 10 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX9", nome: "Alga 10 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY9", nome: "Alga 10 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE10", nome: "Alga 11 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX10", nome: "Alga 11 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY10", nome: "Alga 11 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO10", nome: "Alga 11 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL10", nome: "Alga 11 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX10", nome: "Alga 11 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY10", nome: "Alga 11 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaE11", nome: "Alga 12 · tamanho (% do geral, só reduz, proporcional)", min: 30, max: 100, step: 1, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaX11", nome: "Alga 12 · posição: deslocar horizontal (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaY11", nome: "Alga 12 · posição: deslocar vertical (px)", min: -400, max: 400, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdO11", nome: "Alga 12 · sombra: opacidade (% da geral)", min: 0, max: 300, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdL11", nome: "Alga 12 · sombra: largura (% da geral)", min: 20, max: 200, step: 5, def: 100 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdX11", nome: "Alga 12 · sombra: deslocar horizontal (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Cada alga (individual)", mais: 1, k: "algaSdY11", nome: "Alga 12 · sombra: deslocar vertical (px)", min: -30, max: 30, step: 1, def: 0 },
    { g: "Algas do fundo", k: "algaTinta", nome: "Cor da água sobre a alga (%) — mais = mais fundo", min: 0, max: 100, step: 5, def: 45 },
    { g: "Algas do fundo", k: "algaNoite", nome: "Brilho das algas à noite (%) — 0 = igual ao dia", min: 0, max: 200, step: 5, def: 100 },
    { g: "Algas do fundo", k: "algaN", nome: "Quantidade de algas", min: 0, max: 12, step: 1, def: 12 },
    { g: "Sombra das algas", k: "algaSom", nome: "Opacidade (%) — 0 desliga", min: 0, max: 300, step: 5, def: 150 },
    { g: "Sombra das algas", k: "algaSombL", nome: "Largura (%)", min: 20, max: 200, step: 5, def: 90 },
    { g: "Sombra das algas", k: "algaSombA", nome: "Altura (%)", min: 10, max: 200, step: 5, def: 60 },
    { g: "Sombra das algas", k: "algaSombX", nome: "Deslocamento horizontal (px) — negativo = esquerda", min: -40, max: 40, step: 1, def: 0 },
    { g: "Sombra das algas", k: "algaSombD", nome: "Distância da base (px)", min: -10, max: 30, step: 1, def: 1 },
    { g: "Sombra das pedras", k: "rochaSb", nome: "Opacidade (%) — 0 desliga", min: 0, max: 300, step: 5, def: 150 },
    { g: "Sombra das pedras", k: "rochaSbL", nome: "Largura (%)", min: 20, max: 250, step: 5, def: 95 },
    { g: "Sombra das pedras", k: "rochaSbA", nome: "Altura (%)", min: 10, max: 250, step: 5, def: 45 },
    { g: "Sombra das pedras", k: "rochaSbX", nome: "Deslocamento horizontal (px) — negativo = esquerda", min: -40, max: 40, step: 1, def: 4 },
    { g: "Sombra das pedras", k: "rochaSbY", nome: "Distância da base (px) — positivo = para baixo", min: -30, max: 40, step: 1, def: 2 },
    { g: "Pedras do fundo", k: "rochas", nome: "Visibilidade das pedras (%)", min: 0, max: 100, step: 1, def: 55 },
    { g: "Pedras do fundo", k: "rochaT", nome: "Tamanho (pixels por quadradinho)", min: 1, max: 6, step: 1, def: 2 },
    { g: "Pedras do fundo", k: "rochaN", nome: "Quantidade de pedras", min: 0, max: 8, step: 1, def: 8 },
    { g: "Posição de cada pedra", k: "rochaX0", nome: "Pedra 1: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY0", nome: "Pedra 1: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX1", nome: "Pedra 2: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY1", nome: "Pedra 2: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX2", nome: "Pedra 3: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY2", nome: "Pedra 3: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX3", nome: "Pedra 4: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY3", nome: "Pedra 4: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX4", nome: "Pedra 5: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY4", nome: "Pedra 5: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX5", nome: "Pedra 6: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY5", nome: "Pedra 6: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX6", nome: "Pedra 7: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY6", nome: "Pedra 7: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaX7", nome: "Pedra 8: deslocar horizontal (px)", min: -200, max: 200, step: 1, def: 0 },
    { g: "Posição de cada pedra", k: "rochaY7", nome: "Pedra 8: deslocar vertical (px)", min: -300, max: 300, step: 1, def: 0 },
    { g: "Água e ilhas", k: "fundoPar", nome: "Fundo de pedras: acompanha o rio (% — 0 = parado)", min: 0, max: 100, step: 5, def: 0 },
    { g: "Água e ilhas", k: "fundoE", nome: "Tamanho da textura de pedras (%) — 100 = 1 pixel por quadradinho", min: 25, max: 400, step: 5, def: 100 },
    { g: "Água e ilhas", mais: 1, k: "rioT", nome: "Tamanho da textura da água (%)", min: 60, max: 250, step: 5, def: 125 },
    { g: "Hora do dia", k: "horaOn", nome: "Hora do dia ligada (1 = sim, 0 = sempre dia) — sorteia o momento a cada partida e muda com o placar", min: 0, max: 1, step: 1, def: 1 },
    { g: "Hora do dia", k: "horaPasso", nome: "Folhas pisadas até mudar de momento (amanhecer → dia → tarde → noite)", min: 10, max: 120, step: 5, def: 30 },
    { g: "Hora do dia", k: "horaForca", nome: "Intensidade do efeito (%)", min: 0, max: 150, step: 5, def: 100 },
    { g: "Hora do dia", k: "horaPrev", nome: "SÓ PARA TESTAR NO ESTÚDIO: ver um momento (0 = automático · 1 dia · 2 tarde · 3 noite · 4 amanhecer)", min: 0, max: 4, step: 1, def: 0 },
    { g: "Vagalumes (noite)", k: "vagaN", nome: "Quantidade de vagalumes à noite", min: 0, max: 40, step: 1, def: 18 },
    { g: "Vagalumes (noite)", k: "vagaBrilho", nome: "Brilho (%)", min: 0, max: 200, step: 5, def: 100 },
    { g: "Vagalumes (noite)", k: "vagaT", nome: "Tamanho do ponto (pixels)", min: 2, max: 8, step: 2, def: 4 },
    { g: "Vagalumes (noite)", k: "vagaHalo", nome: "Tamanho do halo (%)", min: 0, max: 300, step: 10, def: 100 },
    { g: "Vagalumes (noite)", k: "vagaVel", nome: "Velocidade do voo (%)", min: 20, max: 300, step: 10, def: 100 },
    { g: "Hora do dia", k: "noiteAzul", nome: "Noite: quanto o azul ‘acende’ as cores (%)", min: 0, max: 200, step: 5, def: 100 },
    { g: "Cor da água", k: "aguaCor", nome: "Intensidade da cor (%) — 0 = água original", min: 0, max: 100, step: 1, def: 0 },
    { g: "Cor da água", k: "aguaMatiz", nome: "Matiz (graus): 190 turquesa · 210 azul · 150 verde-lago · 280 roxo · 20 laranja", min: 0, max: 360, step: 1, def: 190 },
    { g: "Cor da água", k: "aguaBrilho", nome: "Claridade (−50 escurece · +50 clareia)", min: -50, max: 50, step: 1, def: 0 },
    { g: "Água e ilhas", k: "agua", nome: "Água: 0 azul · 100 turquesa", min: 0, max: 100, step: 5, def: 10 },
    { g: "Água e ilhas", mais: 1, k: "ilhas", nome: "Ilhas de descanso (chance por trecho, %)", min: 0, max: 100, step: 5, def: 35 },
  ],
  objetos: [ /* lista do painel "Objetos do jogo": toque para abrir os ajustes do objeto */
    { nome: "Sapo", grupos: ["Sapo", "Sombra do sapo", "Pulo do sapo"] },
    { nome: "Folhas", grupos: ["Folhas", "Sombra das folhas", "Folhas acesas (noite)"] },
    { nome: "Ilhas e sombra das ilhas", grupos: ["Água e ilhas", "Ondas das ilhas", "Sombra das ilhas"] },
    { nome: "Ilha de começo e sombra", grupos: ["Ondas das ilhas", "Sombra da ilha de começo"] },
    { nome: "Tronco e sombra", grupos: ["Tronco", "Sombra do tronco"] },
    { nome: "Árvore", grupos: ["Árvore (cenário)"] },
    { nome: "Pedras do fundo e sombra", grupos: ["Pedras do fundo", "Sombra das pedras", "Posição de cada pedra"] },
    { nome: "Cor da água", grupos: ["Cor da água", "Hora do dia"] },
    { nome: "Vagalumes (noite)", grupos: ["Vagalumes (noite)", "Hora do dia"] },
    { nome: "Algas e sombra", grupos: ["Algas do fundo", "Sombra das algas", "Cada alga (individual)"] },
    { nome: "Patinho", grupos: ["Patinho"] },
    { nome: "Peixe", grupos: ["Peixe"] },
    { nome: "Mosca", grupos: ["Mosca"] },
    { nome: "Relógio (tempo)", grupos: ["Tempo"] }
  ],
  secoes: { "Sapo": "Personagens", "Sombra do sapo": "Personagens", "Pulo do sapo": "Personagens", "Mosca": "Personagens", "Peixe": "Personagens", "Folhas": "Cenário", "Tronco": "Cenário", "Sombra do tronco": "Cenário", "Sombra das ilhas": "Cenário", "Sombra da ilha de começo": "Cenário", "Ondas das ilhas": "Cenário", "Tempo": "Cenário", "Água e ilhas": "Cenário", "Pedras do fundo": "Cenário", "Sombra das pedras": "Cenário", "Posição de cada pedra": "Cenário", "Cor da água": "Cenário", "Hora do dia": "Cenário", "Vagalumes (noite)": "Cenário", "Sombra das folhas": "Cenário", "Folhas acesas (noite)": "Cenário", "Algas do fundo": "Cenário", "Sombra das algas": "Cenário", "Cada alga (individual)": "Cenário" },
  hud: { pontos: "assets/hud-folha.png", recorde: "assets/hud-sapo.png" },
  tags: ["Pixel art", "Vertical", "Toque para pular", "Sapo", "Rio infinito"],
  paleta: [{ c: "#398AB2", n: "Água" }, { c: "#85AD54", n: "Grama" }, { c: "#95B44A", n: "Grama clara" }, { c: "#3B7459", n: "Mato escuro" }, { c: "#B79258", n: "Terra" }, { c: "#45314A", n: "Contorno" }, { c: "#B1DF4C", n: "Folha clara" }, { c: "#7CBF2E", n: "Folha" }, { c: "#5DA52E", n: "Folha escura" }, { c: "#B3A7AE", n: "Pedra" }, { c: "#009A42", n: "Pinheiro claro", t: 22 }, { c: "#007641", n: "Pinheiro médio", t: 22 }, { c: "#1F7D4D", n: "Pinheiro verde", t: 22 }, { c: "#005349", n: "Pinheiro escuro", t: 18 }, { c: "#075F42", n: "Pinheiro sombra", t: 18 }, { c: "#1D3533", n: "Pinheiro tronco", t: 16 }],
  /* imagens fixas na tela (posição vinda do estúdio: x em fração da largura, y em px, w = largura em px) */
  decoracao: [{ src: "plantas2-vetorizadas/planta2_06.svg", nome: "Planta 2 · 06", fx: 0.572, y: 196, w: 64 }],
  biblioteca: [{ src: "assets/vetor/cenario/flor-noite.svg", nome: "Flor da noite (28×40)" }, { src: "assets/hud-folha.png", nome: "Folha do placar" }, { src: "assets/hud-sapo.png", nome: "Rosto do recorde" }, { src: "assets/isla-1.png", nome: "Ilha (zona segura)" }, { src: "assets/inicio-lagoa.png", nome: "Cena inicial (lagoa)" }, { src: "assets/cenario/mosca.png", nome: "Mosca do cenário (4 quadros)" }, { src: "assets/cenario/tronco.png", nome: "Tronco" }, { src: "assets/cenario/peixe.png", nome: "Peixe" }, { src: "assets/cenario/botao-start.png", nome: "Botão START (48 quadros)" }, { src: "assets/sapos/cores/sapo-5-azul.png", nome: "Sapo azul de costas" }, { src: "sprite:real", nome: "Folha verdadeira", sprite: "real" }, { src: "sprite:fake", nome: "Folha falsa", sprite: "fake" }],
  slots: [
    { k: "parado", nome: "Parado", info: "Sapo parado numa folha, enquanto a tela sobe.", def: "sapo-5" },
    { k: "pulando", nome: "Pulando", info: "Sapo no ar, de uma folha para a outra. O jogo espelha sozinho conforme a direção.", def: "sapo-7" },
    { k: "caindo", nome: "Caindo", info: "Sapo que caiu na água (folha falsa ou pulo curto): some afundando.", def: "sapo-13" },
    { k: "salvo", nome: "Pedra salva", info: "Sapo comemorando quando está numa zona segura (ilha/pedra).", def: "sapo-12" },
    { k: "invertida", nome: "Invertida (de frente)", info: "Sapo da fase invertida (tela de cabeça para baixo): fica de frente em todas as poses.", def: "sapo-10" },
    { k: "invertidaSalva", nome: "Invertida pedra salva (de frente)", info: "Sapo de frente comemorando numa zona segura da fase invertida.", def: "sapo-6" },
    { k: "invertidaCaindo", nome: "Invertida caindo (de frente)", info: "Sapo de frente quando a folha cai / ele afunda na fase invertida (assustado, afundando).", def: "sapo-13" },
    { k: "invertidaPulo", nome: "Invertida pulando (de frente)", info: "Sapo de frente no ar, durante o pulo da fase invertida.", def: "sapo-7" },
  ],
  create: function (api) {
    var P = api.P, W = api.W, H = api.H, ROWH = P.fileira, SC = 2; var REF = 226.8, FRY = Math.max(H * 0.6, H - 151.2), DYW = FRY - REF, EY = H > 390 ? H - 394 : 0; /* EY: altura a mais da tela alta do arcade (igual ao Cofrinho do app: 394 de base); as telas de abertura e de escolha se reorganizam com ela /* REF: onde o sapo começa na tela de 378 (tronco, árvore e imagens colocadas foram posicionados assim); DYW: quanto o cenário desceu em tela mais alta, e tudo anda junto */ /* altura (na tela) onde o sapo começa: 60% em 378; em tela mais alta (arcade do app) fica sempre a ~151 px da base, e o resto da altura mostra mais rio para cima */
    var seed = (Math.random() * 1e9) | 0; /* mesma semente = mesmo rio (para jogar online depois) */
    function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function mk(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
    function px(c, x, y, col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); }

    /* ---------- arte (pixel art gerada por código) ---------- */
    function padSprite(variant, fake) {
      /* vitória-régia em pixel art: fatias radiais claras/escuras, entalhe e contorno verde-escuro */
      var w = 32, h = 22, c = mk(w, h), g = c.getContext("2d"), cx = 16, cy = 10, a = 14.5, b = 9.5, na = variant / 8 * Math.PI * 2 + 0.3;
      var d = Math.max(0, Math.min(1, P.dica / 100)), N = 8, TAU = Math.PI * 2, RR = rng(variant * 13 + 5);
      var T = [[218, 249, 114], [177, 223, 76], [124, 191, 46], [93, 165, 46]], F = [[226, 226, 128], [196, 200, 86], [160, 162, 62], [128, 120, 50]];
      var OUT = [6, 45, 27], DEEP = [42, 121, 55], bias = [], i;
      for (i = 0; i < N; i++) bias.push(Math.floor(RR() * 3));
      function col(t) { var base = T[t]; if (!fake) return base; var f = F[t]; return [base[0] + (f[0] - base[0]) * d, base[1] + (f[1] - base[1]) * d, base[2] + (f[2] - base[2]) * d]; }
      function rgb(v) { return "rgb(" + v.map(Math.round) + ")"; }
      function inside(x, y, yo) {
        var dx = (x + .5 - cx) / a, dy = (y + .5 - cy - (yo || 0)) / b;
        if (dx * dx + dy * dy > 1) return false;
        var ang = Math.atan2(dy, dx), da = Math.abs(((ang - na + Math.PI * 3) % TAU) - Math.PI);
        return !(da < 0.22 && dx * dx + dy * dy > 0.03);
      }
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var top = inside(x, y, 0), under = inside(x, y, 2);
        if (!top && !under) continue;
        if (!top) { px(g, x, y, rgb(DEEP)); continue; }
        if (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) { px(g, x, y, rgb(OUT)); continue; }
        var dx = (x + .5 - cx) / a, dy = (y + .5 - cy) / b, r = Math.sqrt(dx * dx + dy * dy), ang = Math.atan2(dy, dx);
        var u = (((ang - na) % TAU) + TAU) % TAU / TAU * N, wi = Math.floor(u), f2 = u - wi;
        var t = [2, 1, 2, 3, 1, 2, 3, 1][(wi + bias[wi]) % 8];
        if (f2 > 0.55) t = Math.max(0, t - 1);
        if (r > 0.82 && dy < 0) t = Math.max(0, t - 1);
        if (dy > 0.55 && r > 0.7) t = Math.min(3, t + 1);
        var out = col(t);
        if (f2 < 0.09 && r > 0.15) out = col(3);
        if (r < 0.12) out = DEEP;
        px(g, x, y, rgb(out));
      }
      if (fake && d > 0.3) {
        g.fillStyle = "rgba(110,70,30," + (0.4 + d * 0.5) + ")"; var rr = rng(variant * 7 + 3), q;
        for (q = 0; q < 4; q++) g.fillRect(9 + Math.floor(rr() * 14), 5 + Math.floor(rr() * 9), 1 + (q % 2), 1);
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
    Studio._sprites = { real: PADS[0], fake: FAKES[0] };
    var oR = api.ovSprite("sprite:real", 32, 22), oF = api.ovSprite("sprite:fake", 32, 22);
    PADS = oR ? PADS.map(function () { return oR; }) : PADS.map(api.tint); FAKES = oF ? FAKES.map(function () { return oF; }) : FAKES.map(api.tint);
    /* água: textura de riscos em diagonal, como o céu da referência */
    var TILE = mk(160, 160), tg = TILE.getContext("2d"), tr = rng(11);
    for (i = 0; i < 70; i++) { var tx = tr() * 160, ty = tr() * 160, l = 8 + tr() * 16; tg.fillStyle = tr() < 0.5 ? "rgba(255,255,255,.16)" : "rgba(8,120,160,.14)"; for (var s = 0; s < l; s += 2) tg.fillRect(Math.round((tx + s * 0.5) % 160), Math.round((ty + s) % 160), 2, 2); }
    /* terra em pixel fino (células de 2px): manchas, terra batida, traços e florzinhas */
    function ngrid(G, R) { var t = []; for (var yy = 0; yy < G; yy++) { t.push([]); for (var xx = 0; xx < G; xx++) t[yy].push(yy === 0 && false ? 0 : R()); } return function (u, v) { var x = (u * G) % G, y = (v * G) % G, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); var x1 = (x0 + 1) % G, y1 = (y0 + 1) % G; return (t[y0][x0] * (1 - fx) + t[y0][x1] * fx) * (1 - fy) + (t[y1][x0] * (1 - fx) + t[y1][x1] * fx) * fy; }; }
    var GR = mk(128, 128), gx2 = GR.getContext("2d"), nr = rng(5), nA = ngrid(6, nr), nB = ngrid(12, nr), nC = ngrid(32, nr), nD = ngrid(5, nr);
    for (var gy = 0; gy < 128; gy++) for (var gx = 0; gx < 128; gx++) {
      var u = gx / 128, v = gy / 128, n1 = nA(u, v), n2 = nB(u, v), n3 = nC(u, v), col = [134, 170, 78];
      if (n1 > 0.58) col = [156, 184, 70]; else if (n1 < 0.4) col = [106, 150, 76];
      if (n2 > 0.66 && n1 > 0.48) col = [177, 190, 66];
      if (n2 < 0.3 && n1 < 0.5) col = [86, 132, 76];
      if (nD(u, v) > 0.8) col = n3 > 0.5 ? [196, 156, 94] : [164, 124, 86];
      if (n3 > 0.8) col = [Math.min(255, col[0] + 22), Math.min(255, col[1] + 22), Math.min(255, col[2] + 10)]; else if (n3 < 0.14) col = [col[0] * 0.8, col[1] * 0.82, col[2] * 0.8];
      px(gx2, gx, gy, "rgb(" + col.map(Math.round) + ")");
    }
    for (i = 0; i < 90; i++) { var sx = nr() * 128, sy = nr() * 128, lt = nr() < 0.55; gx2.fillStyle = lt ? "rgb(190,206,84)" : "rgb(78,122,70)"; for (var q = 0; q < 3; q++) gx2.fillRect(Math.floor(sx + q * 0.5) % 128, Math.floor(sy + q) % 128, 1, 1); }
    for (i = 0; i < 12; i++) { var fx3 = 3 + Math.floor(nr() * 120), fy3 = 3 + Math.floor(nr() * 120), fc = nr() < 0.7 ? "rgb(247,214,62)" : "rgb(255,255,255)"; gx2.fillStyle = fc; gx2.fillRect(fx3, fy3 - 1, 2, 1); gx2.fillRect(fx3, fy3 + 2, 2, 1); gx2.fillRect(fx3 - 1, fy3, 1, 2); gx2.fillRect(fx3 + 2, fy3, 1, 2); gx2.fillStyle = "rgb(255,250,225)"; gx2.fillRect(fx3, fy3, 2, 2); }
    var GRASS = mk(256, 256), gg = GRASS.getContext("2d"); gg.imageSmoothingEnabled = false; gg.drawImage(GR, 0, 0, 256, 256);
    function bushSprite(v) {
      var w = 24, h = 16, c = mk(w, h), g2 = c.getContext("2d"), r = rng(v * 31 + 2), cs = [{ x: 6, y: 9, r: 5.2 }, { x: 12, y: 7, r: 6.4 }, { x: 18, y: 9.5, r: 4.8 }];
      cs.forEach(function (o) { o.x += r() * 2 - 1; o.y += r() * 2 - 1; });
      function ins(x, y) { return cs.some(function (o) { var dx = x + .5 - o.x, dy = y + .5 - o.y; return dx * dx + dy * dy <= o.r * o.r; }); }
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        if (!ins(x, y)) continue;
        if (!ins(x - 1, y) || !ins(x + 1, y) || !ins(x, y - 1) || !ins(x, y + 1)) { px(g2, x, y, "rgb(14,52,50)"); continue; }
        var best = cs[0], bd = 1e9; cs.forEach(function (o) { var d = Math.hypot(x - o.x, y - o.y) - o.r; if (d < bd) { bd = d; best = o; } });
        var lx = (x + .5 - best.x) / best.r, ly = (y + .5 - best.y) / best.r, k = -0.6 * lx - 0.8 * ly, cl = k > 0.35 ? [124, 168, 76] : k > -0.25 ? [70, 132, 82] : [44, 98, 72];
        if (((x * 5 + y * 3) % 9) === 0 && k > -0.1) cl = [150, 190, 80];
        px(g2, x, y, "rgb(" + cl + ")");
      }
      for (var q = 0; q < 3; q++) { var fx = 5 + Math.floor(r() * 14), fy = 4 + Math.floor(r() * 7); if (ins(fx, fy) && ins(fx + 1, fy + 1)) { g2.fillStyle = "rgb(247,214,62)"; g2.fillRect(fx, fy, 2, 2); } }
      return c;
    }
    var BUSH = [bushSprite(1), bushSprite(2), bushSprite(3)].map(api.tint);
    var LEAF = api.img("assets/folhagem.png");

    /* ---------- fase (gerada fileira a fileira) ---------- */
    /* cena inicial (vetorizada da referência, sem o menino): 80x82 células; a água é transparente e o lago continua por cima */
    var SW = 256, SH = 262, CELL = 2 * Math.ceil(W / 512), MC = CELL * 2, SLEFT = Math.round((W - SW * CELL) / 2), FEET = 166, STOP = -FEET * CELL, SBOT = STOP + SH * CELL, SEAMC = 232, SEAM = STOP + SEAMC * CELL; /* SEAM: linha de grama limpa onde a cena se espelha para o segredo */
    var MASK = ["11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111111011111111111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111111100001100011111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111100000000000001111111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111111000000000000000100111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111110000000000000000000111111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111000000000000000000000011111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111111000000000000000000000011111111111111111111111111111111111111111", "11111111111111111111111111111111111111111111111111111111111111110000000000000000000000001111111111111111111111111111111111111000", "00101111111111111111111111111111111111111111111111111111111111000000000000000000000000001111111111111111111111111111111111110000", "00000001111111111111111111111111111111111111111111111111111111000000000000000000000000000111111111111111111111111111111111000000", "00000001111111111111111111111111111111111111111111111111111110000000000000000000000000000011111111111111111111111111111111000000", "00000000011111111111111111111111111111111111111111111111111100000000000000000000000000000001111111111111111111111111111110000000", "00000000011111111111111111111111111111111111111111111111111000000000000000000000000000000000001111111111111111111111111100000000", "00000000001111111111111111111111111111111111111111111111111000000000000000000000000000000000000111111111111111111111111000000000", "00000000000111111111111111111111111111111111111111111111111000000000000000000000000000000000000111111111111111111111111000000000", "00000000000111111111111111111111111111111111111111111111111000000000000000000000000000000000001111111111111111111111111000000000", "00000000000011111111111111111111111111111111111111111111111111000000000000000000000000000000001111111111111111111111100000000000", "00000000000001111111111111111111111111111111111111111111111111100101001110000001010000000000000111111111111111111111100000000000", "00000000000000111111111111111111111111111111111111111111111111111111111101111111111110000000111111111111111111111111110000000000", "00000000000000011111111111111111111111111111111111111111111111111111111111111111111111110011111111111111111111111111100000000000", "00000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000", "00000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000", "00000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111011100000000000", "00000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000", "00000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000", "00000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000", "00000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000", "00000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000", "00000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000", "00000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000", "00000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000", "00000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000", "00000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000", "00000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000", "00000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000", "00000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000", "00000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111101000000000000000000000000000000", "00000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000", "00000000000000000000000000000001111111111111111111111111111111111111111111111111111111111000111000000000000000000000000000000000", "00000000000000000000000000000000111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000", "00000000000000000000000000000000001111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000011111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000", "00000000000000000000000011100111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000001111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000001111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000011111111111111111111111111111111111110100000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000001111111111111111111111111110000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000001111111111111111100100000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000001111111111111011000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000111111110000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000011111111000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"];
    var WALK = ["00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000001110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000001111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000011111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000011111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111100000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111100000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111110000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111100000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111110011100000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111100000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111110000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111110000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111110000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111110000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111100000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111110000000000000000000000000000", "00000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000011110000000000000000000000000000000", "00000000000000000001111110000000000000000000000000000000000000000000000000000000000000000000001100000000000000000000000000000000", "00000000000000000011111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000011111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111111110000000000000000000000000000000000000000000000000111100000000000000000000000000000000000000000000", "00000000000000000000111111111111100000000000000000000000000000000000000000000000011110000000000000000000000000000000000000000000", "00000000000000000000011111111111110000000000000000000000000000000000000000000000001111100000000000000000000000000000000000000000", "00000000000000000000011111111111111000000000000000000000000000000000000000000000000011100000000000000000000000000000000000000000", "00000000000000000000011111111111111100000000000000000000000000000000010000000000000001000000000000000000000000000000000000000000", "00000000000000000000001111111111111110000000000000000000000000000001111111000000100001000000000000000000000000000000000000000000", "00000000000000000000000111111111111111110000000000000000000000011111111111111111100011100000000000000000000000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000", "00000000000000000000000011111111111111111111111111111111111111111111111111110111111111000000000000000000000000000000000000000000", "00000000000000000000000001111111111111111111111111111111111111111111111111101110000000000000000000000000000000000000000000000000", "00000000000000000000000001111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000", "00000000000000000000000001111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000", "00000000000000000000000011111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000", "00000000000000000000000111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000", "00000000000000000000001111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000", "00000000000000000000001111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000", "00000000000000000000011111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000", "00000000000000000000111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000", "00000000000000000001111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000001111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000001111111111110111111111111111000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000011111111111100000111111111100000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000111111111111000000011111111000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000111111111110000000001111110000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111111111100000000001111111000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111111111000000000011111111110000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111111110000000000011111111110000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111111000000000000011111111111000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111110000000000000011111111111000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000001111100000000000000001111111111000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000001111111111000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000001111111110000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000111111100000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"]; /* onde o sapo pode pisar na terra: só grama, longe da água e da terra nua */
    var SKINS = [{ k: "verde", nome: "VERDE" }, { k: "azul", nome: "AZUL" }, { k: "laranja", nome: "LARANJA" }], skin = "verde", SKC = {};
    try { skin = localStorage.getItem("st_skin_vitoria-regia") || "verde"; } catch (_) {}
    function applyHud() { var G = Studio.games["vitoria-regia"]; if (G && G.hud) G.hud.recorde = skin === "verde" ? "assets/hud-sapo.png" : "assets/hud-sapo-" + skin + ".png"; } /* sapinho do placar na cor escolhida */
    applyHud();
    function skinSprite(sp, k) { /* mesmo desenho do slot, na cor escolhida (verde = original) */
      if (!sp || k === "verde") return sp;
      var key = sp.id + "-" + k, c = SKC[key];
      if (c === undefined) { var a = (Studio.assets || []).filter(function (x) { return x.id === key; })[0]; c = SKC[key] = a ? { id: key, img: api.img(a.src), w: a.w, h: a.h, olha: a.olha } : null; }
      return c || sp;
    }
    var slotOrig = api.slot; api.slot = function (n) { return skinSprite(slotOrig(n), skin); };
    var btnDown = false, intro = true, VID = null;
    var VID2 = null, VCUR = null, VSN = null; /* abertura em loop SEM piscar: dois vídeos se revezam (o próximo já espera no 1º quadro) e um retrato do último quadro cobre qualquer falha */
    function mkVid() { var v = document.createElement("video"); v.src = "assets/abertura/abertura-lagoa-v15.mp4"; v.muted = true; v.loop = false; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; return v; }
    function vid() { if (VID) return VCUR; VID = mkVid(); VID2 = mkVid(); VCUR = VID; var pr = VID.play(); if (pr && pr.catch) pr.catch(function () {}); try { VID2.load(); } catch (_) {} return VCUR; }
    function vidTroca() { /* chegou ao fim: o outro vídeo (parado no quadro 1, já pronto) assume na hora */
      var V = VCUR, O = V === VID ? VID2 : VID, d = V.duration || 20;
      if (!(V.ended || (d && V.currentTime >= d - 0.07))) return V;
      if (O.readyState >= 2 && O.currentTime < 0.2) { var pp = O.play(); if (pp && pp.catch) pp.catch(function () { try { V.currentTime = 0; V.play(); } catch (_) {} }); VCUR = O; try { V.pause(); V.currentTime = 0; } catch (_) {} return O; }
      return V; /* o outro ainda não está pronto: segura o último quadro (sem piscar) */
    }
    /* ===== TELA DE TÍTULO (depois da abertura): título + INSERT COIN → PRESS START + (c) 2026 COMPARA, igual à abertura do cofrinho ===== */
    var TIT = api.img("assets/abertura/titulo-pulo-do-sapo.png"), COINS = api.img("assets/abertura/moeda-giro.png"), tp = 0, tT = 0, introT0 = 0, SIGN = null;
    function buildSign() { /* assinatura "© 2026 COMPARA" em pixel: mesmo desenho e mesmas medidas da abertura do cofrinho */
      var AF = {
    A: ["..###..", ".##.##.", "##...##", "##...##", "#######", "##...##", "##...##"],
    B: ["######.", "##...##", "##...##", "######.", "##...##", "##...##", "######."],
    C: ["..####.", ".##..##", "##.....", "##.....", "##.....", ".##..##", "..####."],
    D: ["#####..", "##..##.", "##...##", "##...##", "##...##", "##..##.", "#####.."],
    E: ["#######", "##.....", "##.....", "######.", "##.....", "##.....", "#######"],
    F: ["#######", "##.....", "##.....", "######.", "##.....", "##.....", "##....."],
    G: ["..#####", ".##....", "##.....", "##..###", "##...##", ".##..##", "..#####"],
    H: ["##...##", "##...##", "##...##", "#######", "##...##", "##...##", "##...##"],
    I: ["#######", "..###..", "..###..", "..###..", "..###..", "..###..", "#######"],
    J: [".....##", ".....##", ".....##", ".....##", "##...##", "##...##", ".#####."],
    K: ["##...##", "##..##.", "##.##..", "####...", "#####..", "##.###.", "##..###"],
    L: ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######"],
    M: ["##...##", "###.###", "#######", "#######", "##.#.##", "##...##", "##...##"],
    N: ["##...##", "###..##", "####.##", "#######", "##.####", "##..###", "##...##"],
    O: [".#####.", "##...##", "##...##", "##...##", "##...##", "##...##", ".#####."],
    P: ["######.", "##...##", "##...##", "##...##", "######.", "##.....", "##....."],
    Q: [".#####.", "##...##", "##...##", "##...##", "##.####", "##..##.", ".####.#"],
    R: ["######.", "##...##", "##...##", "##..###", "#####..", "##.###.", "##..###"],
    S: [".####..", "##..##.", "##.....", ".#####.", ".....##", "##...##", ".#####."],
    T: ["#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
    U: ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", ".#####."],
    V: ["##...##", "##...##", "##...##", "###.###", ".#####.", "..###..", "...#..."],
    W: ["##...##", "##...##", "##...##", "##.#.##", "#######", "###.###", "##...##"],
    X: ["##...##", "###.###", ".#####.", "..###..", ".#####.", "###.###", "##...##"],
    Y: ["##...##", "##...##", "##...##", ".#####.", "..###..", "..###..", "..###.."],
    Z: ["#######", "....###", "...###.", "..###..", ".###...", "###....", "#######"],
    "?": [".#####.", "##...##", ".....##", "...###.", "..##...", ".......", "..##..."],
    "!": ["..###..", "..###..", "..###..", "..###..", "..###..", ".......", "..###.."],
    ">": ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"],
    0: [".#####.", "##..###", "##.####", "###.###", "####.##", "###..##", ".#####."],
    1: ["..###..", ".####..", "..###..", "..###..", "..###..", "..###..", "#######"],
    2: [".#####.", "##...##", ".....##", "...###.", "..###..", ".###...", "#######"],
    3: ["######.", ".....##", ".....##", "..####.", ".....##", ".....##", "######."],
    4: ["##...##", "##...##", "##...##", "#######", ".....##", ".....##", ".....##"],
    5: ["#######", "##.....", "######.", ".....##", ".....##", "##...##", ".#####."],
    6: [".#####.", "##.....", "######.", "##...##", "##...##", "##...##", ".#####."],
    7: ["#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##..."],
    8: [".#####.", "##...##", "##...##", ".#####.", "##...##", "##...##", ".#####."],
    9: [".#####.", "##...##", "##...##", ".######", ".....##", ".....##", ".#####."],
  };
      var UY = 3, UC = 3, GAPC = 4, PAD = 6, CP = ["..#####..", ".#.....#.", "#..###..#", "#.#.....#", "#.#.....#", "#.#.....#", "#..###..#", ".#.....#.", "..#####.."];
      function glyphs(c, t, x0, cw, ch, ex, y0, gap) { var x = x0; for (var i = 0; i < t.length; i++) { var gl = AF[t[i]]; if (gl) for (var r = 0; r < 7; r++) for (var k = 0; k < 7; k++) if (gl[r][k] === "#") c.fillRect(x + k * cw, y0 + r * ch, cw + ex, ch); x += 8 * cw + (gap || 0); } return x; }
      var Ht = 9 * UY + 2, Wt = 9 * UY + UY * 3 + 4 * 8 * UY + UY * 9 + 7 * (8 * 4 + GAPC), T = document.createElement("canvas");
      T.width = Wt + PAD * 2; T.height = Ht + PAD * 2; var c = T.getContext("2d"); c.fillStyle = "#fff"; var cy = PAD + Ht / 2;
      for (var r = 0; r < 9; r++) for (var k = 0; k < 9; k++) if (CP[r][k] === "#") c.fillRect(PAD + k * UY, Math.round(cy - 4.5 * UY) + r * UY, UY, UY);
      var x = PAD + 9 * UY + UY * 3; x = glyphs(c, "2026", x, UY, UY, 0, Math.round(cy - 3.5 * UY)); x += UY * 9; glyphs(c, "COMPARA", x, 4, UC, 1, Math.round(cy - 3.5 * UC), GAPC);
      var D = document.createElement("canvas"); D.width = T.width; D.height = T.height; var d = D.getContext("2d"); d.drawImage(T, 0, 0); d.globalCompositeOperation = "source-in"; d.fillStyle = "#020a24"; d.fillRect(0, 0, D.width, D.height);
      var O = document.createElement("canvas"); O.width = T.width; O.height = T.height; var o = O.getContext("2d");
      for (var a = -3; a <= 3; a += 3) for (var b = -3; b <= 3; b += 3) if (a || b) o.drawImage(D, a, b);
      o.drawImage(D, 0, 3); o.drawImage(T, 0, 0); return O;
    }
    var TMP = null;
    function titleArt(g, p, e) { /* o título entra de um jeito escolhido no editor (P.tituloTr) */
      var th = 270, ty = 18 + Math.round(EY * 0.4), mode = Math.round(P.tituloTr || 2), asp = TIT.naturalWidth / TIT.naturalHeight, ww = th * asp, x = W / 2 - ww / 2;
      g.save(); g.imageSmoothingEnabled = true;
      if (mode === 2) { /* cai do alto e quica */
        var b = p < 1 ? (function (u) { var n1 = 7.5625, d1 = 2.75; if (u < 1 / d1) return n1 * u * u; if (u < 2 / d1) return n1 * (u -= 1.5 / d1) * u + 0.75; if (u < 2.5 / d1) return n1 * (u -= 2.25 / d1) * u + 0.9375; return n1 * (u -= 2.625 / d1) * u + 0.984375; })(p) : 1;
        g.globalAlpha = Math.min(1, p * 5); g.drawImage(TIT, x, ty - (1 - b) * (ty + th + 20), ww, th);
      } else if (mode === 3) { /* pixelada: começa em blocos grandes e vai afinando até ficar nítida */
        var bs = Math.max(1, Math.round(28 * (1 - e))), sw = Math.max(1, Math.round(ww / bs)), sh = Math.max(1, Math.round(th / bs));
        if (!TMP) TMP = document.createElement("canvas"); TMP.width = sw; TMP.height = sh; var tc = TMP.getContext("2d"); tc.clearRect(0, 0, sw, sh); tc.imageSmoothingEnabled = true; tc.drawImage(TIT, 0, 0, sw, sh);
        g.globalAlpha = Math.min(1, p * 3); g.imageSmoothingEnabled = bs <= 1; g.drawImage(TMP, x, ty, ww, th);
      } else if (mode === 4) { /* varredura da esquerda pra direita com uma faixa de luz na frente */
        var cw = ww * e; g.beginPath(); g.rect(x, ty, cw, th); g.clip(); g.drawImage(TIT, x, ty, ww, th); g.restore(); g.save();
        if (p < 1) { var gr = g.createLinearGradient(x + cw - 26, 0, x + cw + 4, 0); gr.addColorStop(0, "rgba(160,255,200,0)"); gr.addColorStop(1, "rgba(220,255,235,.85)"); g.fillStyle = gr; g.fillRect(x + cw - 26, ty, 30, th); }
      } else if (mode === 5) { /* flash branco e o título "estoura" (passa do tamanho e assenta) */
        var u = Math.min(1, p / 0.7), c1 = 1.70158, c3 = c1 + 1, bk = 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2), sc = 0.4 + 0.6 * bk, hh = th * sc, w2 = ww * sc;
        g.globalAlpha = Math.min(1, p * 6); g.drawImage(TIT, W / 2 - w2 / 2, ty + th / 2 - hh / 2, w2, hh); g.restore(); g.save();
        if (p < 0.4) { g.fillStyle = "rgba(255,255,255," + (0.85 * (1 - p / 0.4)).toFixed(3) + ")"; g.fillRect(0, 0, W, H); }
      } else if (mode === 6) { /* aparece em quadradinhos, em ordem embaralhada */
        var B = 12, nx = Math.ceil(ww / B), ny = Math.ceil(th / B), iw = TIT.naturalWidth / ww * B, ih = TIT.naturalHeight / th * B;
        for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var hv = (((i * 73856093) ^ (j * 19349663)) >>> 0) % 1000 / 1000; if (hv < e * 1.15) g.drawImage(TIT, i * iw, j * ih, iw, ih, x + i * B, ty + j * B, B, B); }
      } else { /* 1: aparece crescendo de leve */
        var s1 = 1.18 - 0.18 * e, h1 = th * s1, w1 = h1 * asp; g.globalAlpha = e; g.drawImage(TIT, W / 2 - w1 / 2, ty + th / 2 - h1 / 2, w1, h1);
      }
      g.restore();
    }
    function drawTitulo(g, now) {
      var p = tp >= 1 ? Math.min(1, (now - tT0()) / TDUR) : 0, e = 1 - Math.pow(1 - p, 3), t = now / 1000;
      if (p > 0) {
        g.fillStyle = "rgba(2,10,36," + (0.62 * e).toFixed(3) + ")"; g.fillRect(0, 0, W, H);
        if (TIT.complete && TIT.naturalWidth) titleArt(g, p, e);
        if (!SIGN) SIGN = buildSign(); var sc2 = 1.0475, w2 = SIGN.width / 3 * sc2; g.save(); g.globalAlpha = 0.95 * e; g.imageSmoothingEnabled = false; g.drawImage(SIGN, Math.round(195.5 - w2 / 2) + Math.round((W - 390) / 2), 356 + (EY ? EY - SIGNK : 0), w2, SIGN.height / 3 * sc2); g.restore();
      }
      var blink = Math.floor(t * 2.4) % 2 === 0, YT = 309 + (EY ? EY - 40 : 0); /* INSERT COIN / PRESS START: mesma posição do Cofrinho (rodapé, 40 acima) */
      if (tp === 1 && p >= 1) { var tw = api.textW("INSERT COIN", 1.6), cx = Math.round((W - tw) / 2) - 22; g.save(); g.imageSmoothingEnabled = false; if (COINS.complete) g.drawImage(COINS, (Math.floor(t * 10) % 7) * 12, 0, 12, 16, cx, YT, 15, 20); if (blink) { g.shadowColor = "#ffd54a"; g.shadowBlur = 7; api.text(g, "INSERT COIN", cx + 22, YT + 5, 1.6, "#ffd54a"); } g.restore(); }
      else if (tp === 1.5) { var q = Math.min(1, (now - tT) / 700), s2 = 1 - q * 0.35, yc = YT - 72 + q * 80; g.save(); g.imageSmoothingEnabled = false; if (COINS.complete) g.drawImage(COINS, (Math.floor(t * 14) % 7) * 12, 0, 12, 16, W / 2 - 18 * s2 + 0.5, yc - 24 * s2, 36 * s2, 48 * s2); g.restore(); if (q >= 1) { tp = 2; tT = now; } }
      else if (tp === 2 && blink) { g.save(); g.shadowColor = "#3dffb0"; g.shadowBlur = 8; api.textC(g, "PRESS START", W / 2, YT + 3, 2, "#3dffb0"); g.restore(); }
      if (tp === 3) { var f = Math.min(1, (now - tT) / 350); g.fillStyle = "rgba(255,248,232," + f.toFixed(3) + ")"; g.fillRect(0, 0, W, H); if (f >= 1) { intro = false; tp = 0; } }
    }
    var TDUR = 1100, tT1 = 0; function tT0() { return tT1; }
    var SIGNK = 19; /* ajuste fino do ©2026 COMPARA para cair onde cai no Cofrinho */
    function pkD() { return [Math.round(EY * 0.15), Math.round(EY * 0.35), Math.round(EY * 0.6)]; } /* descidas: textos, cartões, botão START */
    function btnBox() { return { x: Math.round(W / 2 - 62), y: 297 + pkD()[2], w: 124, h: 58 }; }
    /* sons sintetizados (códigos do https://sfxr.me/): troque o código e o som muda */
    function overImg() { return api.img("assets/gameover/game-over-" + (skin === "azul" ? "azul" : skin === "verde" ? "verde" : "laranja") + ".png"); } /* título do game over na cor do sapo */
    var SND = { escolher: "34T6Pkv88hHe2BHBBRqgMzJJnj4AqfGdUJC1b8Fj4CE8RfC98hoPq1F9NwrmGW6URbzyP5SXXwbwNCKdc8KipKEvJvBxzcsRmj7BJkzaxQoVit5PParewY5dq", mesmo: "34T6PkrTf6ZmGekfgCW6B4HGBAhSx1iLQziYn2nHYXWRctveTvmRCZ168tiV2UypiCXzzDrUwbib6dHxhNm9AFGbkXFQ9cajiuHn8oXhdn9jd45KgvG6JyhAf", apertar: "11111BFZZ5akhLLth3gSfWiMPAxA4i7sDE2fswQPkZ1rnD9gfkkG953qTqW5Yrr86dvoMxdPHm63N81287fGoF6ZVMZSV4C9BvAdsRVmtkkMLs72mk9wkQXZ", comecar: "34T6PktrEGFyJnoFdzd56SruCskMeg4cLyviWgDBXxRHURCbn3vfHE3eCSSQMD2ivWquBjzLMnDj387RhsVH2RJUk99uCmmWC4cnkEg4rer7czeefkFBTSnbq" }, somVolAtual = -1;
    function som(nome, v) { var X = window.Studio && Studio.sfx; if (!X || P.somOn <= 0 || !SND[nome]) return; if (somVolAtual !== P.somVol) { somVolAtual = P.somVol; X.vol(P.somVol / 100); } X.play(SND[nome], v == null ? 1 : v); }
    /* som de quando o sapo afunda (soundcn: m-death-impact-medium-water-a, Kenney, CC0) */
    /* som ambiente (água de riacho, react-sounds · MIT): toca baixinho em loop de fundo, sem emenda. Começa no primeiro toque (navegador exige) e pausa quando a aba/app some */
    var AMB = { ctx: null, g: null, src: null, el: null, on: false, t0: 0, ok: false };
    function ambGain() { var v = Math.max(0, Math.min(1, (P.ambVol || 0) / 100)), f = AMB.t0 ? Math.min(1, (performance.now() - AMB.t0) / 2500) : 0; return v * f; }
    function ambIniciar() {
      if (AMB.on || P.ambVol <= 0 || P.somOn <= 0) return; AMB.on = true; AMB.t0 = performance.now();
      var url = "assets/sons/ambiente-agua-rio.mp3", AC = window.AudioContext || window.webkitAudioContext;
      function viaTag() { try { var el = AMB.el = new Audio(url); el.loop = true; el.volume = 0; var pp = el.play(); if (pp && pp.catch) pp.catch(function () { AMB.on = false; }); } catch (_) { AMB.on = false; } }
      if (!AC || !window.fetch) { viaTag(); return; }
      try { var cx = AMB.ctx = new AC(); AMB.g = cx.createGain(); AMB.g.gain.value = 0; AMB.g.connect(cx.destination); if (cx.resume) cx.resume();
        fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { cx.decodeAudioData(b, ok, no); }); }).then(function (buf) { var sr = cx.createBufferSource(); sr.buffer = buf; sr.loop = true; sr.connect(AMB.g); sr.start(0); AMB.src = sr; AMB.ok = true; }).catch(function () { try { cx.close(); } catch (_) {} AMB.ctx = null; viaTag(); }); /* abrindo direto do arquivo (file://) o fetch não deixa: cai no <audio> em loop */
      } catch (_) { viaTag(); }
    }
    function ambAtualizar() { if (!AMB.on) return; var g = ambGain(); if (AMB.g) AMB.g.gain.value = g; if (AMB.el) AMB.el.volume = g; }
    function ambPausar(p) { try { if (AMB.ctx) { if (p) AMB.ctx.suspend(); else AMB.ctx.resume(); } if (AMB.el) { if (p) AMB.el.pause(); else { var pp = AMB.el.play(); if (pp && pp.catch) pp.catch(function () {}); } } } catch (_) {} }
    document.addEventListener("visibilitychange", function () { ambPausar(document.hidden); });
    var MP3 = {};
    function tocar(arq) { if (P.somOn <= 0) return; try { var a = MP3[arq] || (MP3[arq] = new Audio("assets/sons/" + arq + ".mp3")); a.volume = Math.max(0, Math.min(1, P.somVol / 100)); a.currentTime = 0; var pp = a.play(); if (pp && pp.catch) pp.catch(function () {}); } catch (_) {} }
    function jingle() { tocar("m-death-impact-medium-water-a"); }
    function pickBox(i) { var cw = 100, gp = 8, x0 = Math.round((W - (cw * 3 + gp * 2)) / 2); return { x: x0 + i * (cw + gp), y: 128 + pkD()[1], w: cw, h: 128 }; }
    var DUCK = api.img("assets/animais/patinho.png");
    var LANE = [[362, -282], [312, -282]] /* faixa de água onde nenhuma folha passa: direita da ilha; vai até o fim e volta */, DWP = [[92, 112], [120, 118], [130, 101], [102, 104]], ducks = {}, duckKey = "";
    function newDuck(wp) { return { x: 0, y: 0, vx: 0, wp: 0, wait: 2, dir: -1, last: -1, mv: false, wps: wp, ok: false }; }
    function duckPads(d, dw) { var near = padsNear(d.y - 150, d.y + 150), out = []; for (var ib = Math.max(0, Math.floor(-(d.y + 150) / BH)); ib <= Math.floor(-(d.y - 150) / BH); ib++) band(ib).forEach(function (o) { out.push({ x: o.x, y: o.y, r: o.w * 0.5 + dw * 0.5 + 6 }); }); /* ilhas-obstáculo: o pato dá a volta */ near.forEach(function (q) { if (q.st === "gone" || q.dp === 0) return; var spr = q.type === "fake" ? FAKES[q.v] : PADS[q.v]; out.push({ x: q.x, y: q.y, r: (spr && spr.width ? spr.width * SC * P.folha / 100 / 2 : 34) + dw * 0.5 + 10 }); }); return out; }
    function duckStep(d, dw, lagoon) { /* o patinho passeia devagar e se afasta das folhas */
      var dt = clock - d.last; d.last = clock;
      if (dt < 0 || dt > 0.25) dt = 0;
      if (lagoon && P.patoFixo < 50) { d.x = SLEFT + P.patoX * CELL; d.y = STOP + P.patoY * CELL; d.mv = false; return; }
      if (dt <= 0) return;
      var sp = Math.max(0.2, P.patoV) * CELL, tw = d.wps[d.wp], tx = tw[0], ty = tw[1], dx = tx - d.x, dy = ty - d.y, dd = Math.sqrt(dx * dx + dy * dy), vx = 0, vy = 0;
      if (d.wait > 0) d.wait -= dt; else if (dd < 2) { d.wp = (d.wp + 1) % d.wps.length; d.wait = 2.5; } else { vx = dx / dd * sp; vy = dy / dd * sp; }
      var bx = 0, by = 0;
      duckPads(d, dw).forEach(function (q) { var ex = d.x - q.x, ey = d.y - q.y, ed = Math.sqrt(ex * ex + ey * ey) || 1; if (ed < q.r + 40) { var f = Math.min(1, (q.r + 40 - ed) / 40); bx += ex / ed * f * sp * 3; by += ey / ed * f * sp * 3; } });
      var nx = d.x + (vx + bx) * dt, ny = d.y + (vy + by) * dt;
      var pl = duckPads(d, dw);
      for (var it = 0; it < 3; it++) pl.forEach(function (q) { var ex = nx - q.x, ey = ny - q.y, ed = Math.sqrt(ex * ex + ey * ey) || 1, hr = q.r + 4; if (ed < hr) { nx = q.x + ex / ed * hr; ny = q.y + ey / ed * hr; } }); /* regra dura: nunca entra na folha (nem na que está sumindo) */
      if (waterAt(nx - dw * 0.4, ny) && waterAt(nx + dw * 0.4, ny) && waterAt(nx, ny - dw * 0.3) && waterAt(nx, ny + 6)) { d.x = nx; d.y = ny; d.vx = vx + bx; } else d.vx = 0;
      pl.forEach(function (q) { var g2 = Math.sqrt((d.x - q.x) * (d.x - q.x) + (d.y - q.y) * (d.y - q.y)) - q.r; d.gap = d.gap === undefined ? g2 : Math.min(g2, d.gap); d.gl = g2; });
      if (Math.abs(d.vx) > 0.15 * sp) d.dir = d.vx > 0 ? 1 : -1;
      d.mv = Math.sqrt(vx * vx + vy * vy + bx * bx + by * by) > 0.25 * sp;
    }
    function duckSpot(bb, dw) { /* acha, na faixa bb, um ponto de água sem folha por perto */
      var R = rng(bb * 104729 + seed + 17), y0 = -(bb + 0.3 + R() * 0.4) * BH, sg = segOf(y0); if (!sg) return null;
      var a0 = sg[0] + 30, b0 = sg[1] - 30; if (b0 - a0 < 70) return null;
      var pads = duckPads({ y: y0 }, dw), best = null, bs = -1e9;
      for (var i = 0; i <= 30; i++) for (var k = -3; k <= 3; k++) { var x = a0 + (b0 - a0) * i / 30, y = y0 + k * BH * 0.14, sc = 1e9; pads.forEach(function (q) { var dd = Math.sqrt((x - q.x) * (x - q.x) + (y - q.y) * (y - q.y)) - q.r; if (dd < sc) sc = dd; }); if (waterAt(x, y) && sc > bs) { bs = sc; best = [x, y, a0, b0]; } }
      return bs > 22 ? best : null; /* só põe o patinho onde há água livre: folha por perto = sem patinho */
    }
    function drawDuckOne(g, cam, d, dw, dh, pc) {
      var dir = d.dir, moving = d.mv, cxp = Math.round(d.x / CELL) * CELL, bob = Math.floor(clock * 1.4 + d.x * 0.01) % 2;
      var left = cxp - Math.round(dw / 2), top = Math.round(d.y - cam) - dh + bob * CELL, wl = top + Math.round(dh * 0.74);
      if (top > H + 40 || top + dh < -40) return;
      g.save(); g.imageSmoothingEnabled = false;
      if (INV) { g.translate(0, 2 * (top + dh / 2)); g.scale(1, -1); } /* em pé na fase invertida */
      var th = (P.patoR || 0) * Math.PI / 180, tw = ((P.patoR || 0) * (P.patoSeg == null ? 100 : P.patoSeg) / 100 + (P.patoRA || 0)) * Math.PI / 180, cs = Math.cos(tw), sn = Math.sin(tw), mir = dir > 0 ? -1 : 1;
      /* água: anel pequeno que se mexe só 2 px (1 quadradinho) de lá pra cá, no mesmo ângulo */
      var st = Math.floor(clock * 2) % 2;
      var pcx = cxp + mir * (-Math.sin(th) * dh * 0.24), pcy = top + dh / 2 + Math.cos(th) * dh * 0.24; /* centro da água gira junto com o corpo do patinho */
      [0, 1].forEach(function (q) { var r = (8 + q * 5 + ((st + q) % 2)) * CELL * pc, ry = r * 0.3; g.fillStyle = "rgba(225,247,255," + (q ? 0.45 : 0.8) + ")"; for (var an = 0; an < 6.2832; an += 1 / (r / CELL)) { var lx = Math.cos(an) * r, ly = Math.sin(an) * ry, rx2 = mir * (lx * cs - ly * sn), ry2 = lx * sn + ly * cs; g.fillRect(Math.round((pcx + rx2) / CELL) * CELL, Math.round((pcy + ry2) / CELL) * CELL, CELL, CELL); } });
      if (moving) for (var q = 1; q <= 4; q++) { var wx = cxp - dir * (dw * 0.35 + q * 5 * CELL * pc), wy = wl + ((q + Math.floor(clock * 2)) % 2) * CELL; g.fillStyle = "rgba(235,250,255," + (0.8 - q * 0.17).toFixed(2) + ")"; g.fillRect(Math.round(wx / CELL) * CELL, Math.round(wy / CELL) * CELL, CELL * 2, CELL); }
      var ccx = left + dw / 2, ccy = top + dh / 2; g.translate(ccx, ccy); if (dir > 0) g.scale(-1, 1); /* o desenho olha para a esquerda */ if (P.patoR) g.rotate(th); g.translate(-ccx, -ccy);
      g.drawImage(DUCK, left, top, dw, dh);
      g.restore();
    }
    function drawDuck(g, cam) { /* patinhos: um na lagoa da cena inicial e outros espalhados pelo rio, sempre longe das folhas */
      if (P.pato <= 0 || !DUCK.complete || !DUCK.naturalWidth) return;
      var pc = P.patoT / 100, dw = Math.round(DUCK.naturalWidth * CELL * pc), dh = Math.round(DUCK.naturalHeight * CELL * pc);
      var key = seed + "|" + P.patoMais; if (key !== duckKey) { duckKey = key; ducks = {}; }
      if (!ducks.L || clock < ducks.L.last) { ducks.L = newDuck(LANE.map(function (w) { return [w[0], w[1]]; })); ducks.L.x = ducks.L.wps[0][0]; ducks.L.y = ducks.L.wps[0][1]; }
      duckStep(ducks.L, dw, true); drawDuckOne(g, cam, ducks.L, dw, dh, pc);
      if (P.patoMais <= 0) return;
      for (var bb = Math.max(2, Math.floor(-(cam + H + 80) / BH)); bb <= Math.floor(-(cam - 80) / BH); bb++) {
        if (rng(bb * 7727 + seed + 3)() * 100 >= P.patoMais) continue;
        var d = ducks[bb]; if (d === undefined) { var sp = duckSpot(bb, dw); if (sp) { d = newDuck([[sp[0], sp[1]], [Math.min(sp[3], sp[0] + 16 * CELL), sp[1]], [Math.min(sp[3], sp[0] + 16 * CELL), sp[1] + 10], [sp[0], sp[1] + 10]]); d.x = sp[0]; d.y = sp[1]; d.last = clock; d.wait = 1 + (bb % 3); ducks[bb] = d; } else ducks[bb] = d = null; }
        if (!d) continue; duckStep(d, dw, false); drawDuckOne(g, cam, d, dw, dh, pc);
      }
    }
    var ARV = api.img("assets/cenario/arvore.png"), TRONCO = api.img("assets/cenario/tronco.png"), PEIXE = api.img("assets/cenario/peixe.png"), SPL = api.img("assets/cenario/splash-peixe.png");
    var ARVA = api.tint(api.img("assets/cenario/arvore-animada.png")), ARVA_N = 8; function arvaOk() { return ARVA.tagName === "IMG" ? (ARVA.complete && ARVA.naturalWidth) : ARVA.ready !== false && ARVA.width > 1; } /* árvore animada (8 quadros de 58x92), só a árvore, sem a ilha */
    var ARV2 = api.img("assets/cenario/arvore-suave.png"); /* mesma árvore com verde mais calmo; o editor mistura as duas */
    var fishB = {};
    function fishOf(bb) { /* peixe da faixa bb (mesmo rio = mesmos peixes) */
      if (fishB[bb] !== undefined) return fishB[bb];
      var R = rng(seed * 5 + bb * 977), f = null;
      if (bb >= 1 && R() * 100 < P.peixes) { var y = -(bb + 0.2 + R() * 0.6) * BH; if (y < STOP - 70) { var sg = segOf(y), a0 = sg[0] + 26, b0 = sg[1] - 26; if (b0 - a0 > 40) f = { y: y, a: a0, b: b0, v: (14 + R() * 18) * (R() < 0.5 ? -1 : 1), p: R() * 400, ph: R() * 6, S: 5 + R() * 3.5, t0: R() * 8 }; } }
      return (fishB[bb] = f);
    }
    /* peixes: nadam por baixo das folhas e de vez em quando pulam da água de um ponto A a um ponto B */
    function fishSlot(fi, k) { if (fi.jm[k]) return fi.jm[k]; var R = rng(Math.floor(fi.y * 7) + k * 7919 + seed), list = [], sz = P.peixePuloT / 100; if (R() * 100 < P.peixePulo) { var n = R() < 0.28 ? 2 : 1, o = 0.7 + R() * 1.5; for (var q = 0; q < n; q++) { var vert = R() < 0.5, fhh = Math.round((PEIXE.naturalHeight || 12) * P.peixeT), d, L, H; /* dois tipos: em diagonal (sai da água uns 35–45° e cai do outro lado) e na vertical (sobe reto e cai de volta) */ if (vert) { d = 0.95 + R() * 0.3; H = (18 + R() * 22) * sz; L = (4 + R() * 6) * sz; } else { d = 0.9 + R() * 0.35; H = (2 + R() * 8) * sz; L = Math.min(80, 4 * (fhh * 0.8 + H * 1.2) / Math.tan((38 + R() * 12) * Math.PI / 180)); } list.push({ o: o, d: d, L: L, H: H, vert: vert }); o += d + 0.25 + R() * 0.2; } } return (fi.jm[k] = list); }
    function fishCum(fi, k) { var key = P.peixePulo + "|" + P.peixePuloT + "|" + P.peixeT; if (fi.key !== key) { fi.key = key; fi.cum = [0]; fi.jm = []; } while (fi.cum.length <= k) { var kk = fi.cum.length - 1, t = 0; fishSlot(fi, kk).forEach(function (j) { t += j.L; }); fi.cum.push(fi.cum[kk] + t); } return fi.cum[k]; }
    function fishAt(fi, c) { var tt = c + fi.t0, k = Math.floor(tt / fi.S), ts = tt - k * fi.S, boost = fishCum(fi, k), jmp = null, u = 0, jl = fishSlot(fi, k); for (var q = 0; q < jl.length; q++) { var j = jl[q], uu = (ts - j.o) / j.d; if (uu >= 1) boost += j.L; else if (uu > 0) { boost += j.L * (uu - Math.sin(6.2832 * uu) / 6.2832); jmp = j; u = uu; } /* a velocidade extra sobe e desce suave (sem arrancada) */ } var span = fi.b - fi.a, s = fi.p + fi.v * c + (fi.v > 0 ? 1 : -1) * boost, pp = ((s % (2 * span)) + 2 * span) % (2 * span); return { x: fi.a + (pp < span ? pp : 2 * span - pp), movR: (fi.v > 0) === (pp < span), jmp: jmp, u: u }; }
    function padOver(x, y) { var hit = false; padsNear(y - 40, y + 40).forEach(function (p) { if (hit || p.st === "gone" || p.type === "start" || p.dp === 0) return; var spr = p.type === "fake" ? FAKES[p.v] : PADS[p.v] || { width: 30, height: 20 }; var rx = spr.width * SC * P.folha / 100 / 2 + 6, ry = spr.height * SC * P.folha / 100 / 2 + 6, ex = (x - p.x) / rx, ey = (y - p.y) / ry; if (ex * ex + ey * ey <= 1) hit = true; }); for (var bb = Math.floor(-(y + 60) / BH); !hit && bb <= Math.floor(-(y - 60) / BH); bb++) if (bb >= 0) band(bb).forEach(function (o) { if (Math.abs(x - o.x) < o.w / 2 + 16 && Math.abs(y - o.y) < o.h / 2 + 16) hit = true; }); return hit; } /* peixe não pula por dentro de folha: passa por baixo */
    function fishSteer(fi, st, pass) { /* o peixe passeia em curvas pela água livre (desvia das folhas), em vez de só ir e voltar na horizontal */
      if (pass !== 1) return; var dt = clock - (fi.lc === undefined ? clock : fi.lc); fi.lc = clock; if (fi.dy === undefined) { fi.dy = 0; fi.vy = 0; fi.tc = -9; fi.tg = 0; }
      if (st.jmp || dt <= 0 || dt > 0.3) { fi.vy = 0; return; }
      if (!P.peixeLivre) { fi.dy = 0; fi.vy = 0; return; }
      if (clock - fi.tc > 0.15 || clock < fi.tc) {
        fi.tc = clock; var des = 70 * Math.sin(clock * 0.16 + fi.ph * 2.1) + 24 * Math.sin(clock * 0.37 + fi.ph), xa = st.x + (st.movR ? 1 : -1) * 22, best = null, bc = 1e9, d, y, c;
        for (d = -140; d <= 140; d += 10) { y = fi.y + d; if (!waterAt(st.x, y) || !waterAt(xa, y) || padOver(st.x, y) || padOver(xa, y)) continue; c = Math.abs(d - des) + 0.7 * Math.abs(d - fi.dy); if (c < bc) { bc = c; best = d; } }
        fi.tg = best === null ? fi.dy : best;
      }
      var stp = Math.max(-16 * dt, Math.min(16 * dt, fi.tg - fi.dy)); fi.dy += stp; fi.vy = stp / dt;
    }
    function jBlocked(fi, j, te) { /* pulo bloqueado se o caminho (saída → queda) passa por folha, ilha ou patinho */
      if (j.bk && Math.abs(j.bk.te - te) < 0.05) return j.bk.v;
      var xa = fishAt(fi, te + 1e-4).x, xb = fishAt(fi, te + j.d - 1e-4).x, lo = Math.min(xa, xb) - 6, hi = Math.max(xa, xb) + 6, v = false, x;
      for (x = lo; !v && x <= hi; x += 8) if (padOver(x, fi.y + (fi.dy || 0))) v = true;
      var dl = []; for (var kd in ducks) if (ducks[kd]) dl.push(ducks[kd]);
      dl.forEach(function (d) { if (!v && Math.abs(d.y - fi.y - (fi.dy || 0)) < 55 && d.x > lo - 40 && d.x < hi + 40) v = true; });
      j.bk = { te: te, v: v }; return v;
    }
    function fishPass(g, cam, pass) { /* pass 1: nadando e respingos (por baixo das folhas) · pass 2: peixe no ar (por cima) */
      if (P.peixes <= 0 || !PEIXE.complete || !PEIXE.naturalWidth) return;
      var s = P.peixeT, nw = PEIXE.naturalWidth, nh = PEIXE.naturalHeight, fw = nw * s, fh = Math.round(nh * s);
      for (var fb = Math.floor(-(cam + H + 60) / BH); fb <= Math.floor(-(cam - 60) / BH); fb++) {
        var fi = fishOf(fb); if (!fi) continue; fishCum(fi, 0); var st = fishAt(fi, clock); fishSteer(fi, st, pass); var base = Math.round(fi.y + (fi.dy || 0) - cam); if (st.jmp && jBlocked(fi, st.jmp, clock - st.u * st.jmp.d)) { st = { x: st.x, movR: st.movR, u: 0, jmp: null }; } if (base > H + 40 || base < -60) continue;
        if (pass === 1) { /* anéis e gotas do pulo, perto da água */
          var k0 = Math.floor((clock + fi.t0) / fi.S);
          for (var kk = k0 - 1; kk <= k0; kk++) { if (kk < 0) continue; fishSlot(fi, kk).forEach(function (j) { [0, 1].forEach(function (landing) { var te = kk * fi.S + j.o - fi.t0 + (landing ? j.d : 0), age = clock - te; if (age < 0 || age > 0.85) return; var ex = Math.round(fishAt(fi, te + (landing ? 0.0001 : 0)).x), r = age / 0.85, blk0 = jBlocked(fi, j, kk * fi.S + j.o - fi.t0), rx = (5 + 17 * r) * (landing ? 1 : 0.85), ry = rx * 0.38; if (blk0) return; if (SPL.complete && SPL.naturalWidth) { var fq = Math.min(10, Math.floor(r * 11)), ss = 2 * P.peixePuloT / 100 * (landing ? 0.9 : 1); g.save(); g.imageSmoothingEnabled = false; g.drawImage(SPL, fq * 40, 0, 40, 24, Math.round(ex - 21.5 * ss), Math.round(base - 18 * ss), Math.round(40 * ss), Math.round(24 * ss)); g.restore(); return; } /* respingo em pixel (GIF do jefferson) */ g.fillStyle = "rgba(225,247,255," + (0.75 * (1 - r)).toFixed(2) + ")"; for (var an = 0; an < 6.2832; an += 2 / rx) g.fillRect(Math.round((ex + Math.cos(an) * rx) / 2) * 2, Math.round((base + Math.sin(an) * ry) / 2) * 2, 2, 2); if (age < 0.5) for (var q = 0; q < 5; q++) { var vx = (q - 2) * 11 + 4 * Math.sin(q * 7.3), vy = (landing ? 34 : 48) + (q % 3) * 9, dx = ex + vx * age, dy = base - (vy * age - 0.5 * 230 * age * age); g.fillStyle = "rgba(255,255,255," + (1 - age / 0.5).toFixed(2) + ")"; g.fillRect(Math.round(dx / 2) * 2, Math.round(dy / 2) * 2, 2, 2); } }); }); }
        }
        if ((pass === 1) === !!st.jmp) continue;
        var air = !!st.jmp, pk = air ? fh * 0.8 + st.jmp.H * 1.2 : 0, hgt = air ? pk * 4 * st.u * (1 - st.u) : 0, top = Math.round(base - fh / 2 - hgt + (air ? 0 : Math.sin(clock * 2 + fi.ph) * 2));
        if (air) { var sr = fw * 0.3 * (1 - 0.4 * Math.min(1, hgt / pk)); g.fillStyle = "rgba(8,36,64,0.22)"; g.fillRect(Math.round((st.x - sr * 0.6) / 2) * 2, base - 2, Math.round(sr * 1.2 / 2) * 2, 2); g.fillRect(Math.round((st.x - sr) / 2) * 2, base, Math.round(sr * 2 / 2) * 2, 2); g.fillRect(Math.round((st.x - sr * 0.6) / 2) * 2, base + 2, Math.round(sr * 1.2 / 2) * 2, 2); }
        var tl = 0, rot = air ? 0 : Math.atan2(fi.vy || 0, Math.max(10, Math.abs(fi.v))) * 0.9 * (st.movR ? 1 : -1), wagA = air ? 2.2 : 1.0; if (air) { var jd = st.jmp.d, vyS = -pk * 4 * (1 - 2 * st.u) / jd, vxS = Math.max(st.jmp.L / jd, 14); rot = Math.atan2(vyS, vxS) * (st.movR ? 1 : -1); /* o peixe aponta a cabeça na direção do movimento */ } var ph = clock * (air ? 16 : 9) + fi.ph;
        /* a parte que está dentro da água fica fosca; a que saiu da água tem a cor viva */
        var parts = air && top + fh > base ? [[-1e4, base, 1], [base, 1e4, 0]] : [[-1e4, 1e4, air ? 1 : 0]];
        parts.forEach(function (pt) {
          g.save(); g.beginPath(); g.rect(-10, pt[0], W + 20, pt[1] - pt[0]); g.clip();
          if (INV) { g.translate(0, 2 * (top + fh / 2)); g.scale(1, -1); } /* peixe em pé na fase invertida */
          g.save(); g.translate(Math.round(st.x), top + fh / 2); g.rotate(rot); if (st.movR) g.scale(-1, 1); g.globalAlpha = pt[2] ? 1 : (air ? 0.7 : 0.8);
          for (var cx = 0; cx < nw; cx++) { var wag = wagA * Math.sin(ph - cx * 0.4) * Math.max(0, Math.min(1, (cx - 7) / 14)), oy = Math.round(Math.round(-tl * (nw / 2 - cx) + wag) * s), x0 = Math.round(cx * s), x1 = Math.round((cx + 1) * s); g.drawImage(PEIXE, cx, 0, 1, nh, Math.round(-fw / 2) + x0, Math.round(-fh / 2) + oy, Math.max(1, x1 - x0), fh); }
          g.restore(); g.restore();
        });
        if (air) { /* marola na linha da água enquanto o peixe ainda está entrando/saindo + gotas escorrendo */
          if (top + fh > base - 2) { var fr = Math.min(1, (top + fh - base + 2) / 10); g.fillStyle = "rgba(235,250,255," + (0.85 * fr).toFixed(2) + ")"; var ww = Math.round(fw * 0.5 / 2) * 2; g.fillRect(Math.round(st.x / 2) * 2 - ww / 2, Math.round(base / 2) * 2 - 2, ww, 2); }
          for (var q = 1; q <= 5; q++) { var age = q * 0.055, s2 = fishAt(fi, clock - age); if (!s2.jmp || s2.jmp !== st.jmp) break; var h2 = pk * 4 * s2.u * (1 - s2.u), dx = s2.x + (q % 2 ? -1 : 1) * (3 + q * 1.5), dy = base - h2 - fh * 0.1 + 0.5 * 200 * age * age; if (dy >= base) continue; g.fillStyle = "rgba(235,250,255," + (1 - q / 6).toFixed(2) + ")"; g.fillRect(Math.round(dx / 2) * 2, Math.round(dy / 2) * 2, 2, 2); }
        }
      }
    }
    var MOSCA = api.img("assets/cenario/mosca.png");
    /* moscas do cenário: voam em volta de uma folha; se a folha afunda (ou some), voam para outra */
    var flies = [];
    function flyOk(p) { return p.type !== "start" && p.type !== "stone" && p.st === "idle" && !p.hid && (p.dp === undefined || p.dp >= 1); }
    function flyPick(f, cam) { var cand = [], tot = 0; padsNear(cam - 30, cam + H + 30).forEach(function (p) { if (p === f.host || !flyOk(p)) return; var d = Math.hypot(p.x - f.x, p.y - 18 - f.y); if (d < 30 || d > 240) return; var w = (p.type === "fake" ? 1.8 : 1) * (1 - d / 320); cand.push([p, w]); tot += w; }); if (!cand.length) return null; var r = Math.random() * tot; for (var i = 0; i < cand.length; i++) { r -= cand[i][1]; if (r <= 0) return cand[i][0]; } return cand[0][0]; }
    function updateFlies(dt, cam) {
      if (P.moscaFalsa > 0) padsNear(cam - 30, cam + H + 30).forEach(function (p) {
        if (!flyOk(p)) return; var key = p.born || 0; if (p.fchk === key) return; p.fchk = key;
        var mh = ((p.r * 73856093) ^ (p.k * 19349663) ^ seed ^ (Math.floor(key * 997) * 83492791)) >>> 0, pr = p.type === "fake" ? P.moscaFalsa : P.moscaFalsa * 0.3;
        if (mh % 100 < pr && flies.length < 14) flies.push({ host: p, t: 0, age: 0, ph: (mh >> 8) % 628 / 100, ph2: (mh >> 12) % 628 / 100, mode: "hover", x: p.x, y: p.y - 18, tg: null, leave: -1, dash: 1 + Math.random() * 2, dx: 0, dy: 0, fail: 0, retry: 0, die: 0 });
      });
      flies = flies.filter(function (f) {
        f.t += dt; f.age += dt; var h = f.host;
        if (f.mode === "hover") {
          var bad = h.st === "wob" || h.st === "sink" || h.st === "gone" || h.hid || (h.dp !== undefined && h.dp < 1);
          if (bad) { if (f.leave < 0) f.leave = 0.1 + Math.random() * 0.3; else { f.leave -= dt; if (f.leave <= 0) { var tg = flyPick(f, cam); if (tg) { f.tg = tg; f.mode = "travel"; f.leave = -1; f.fail = 0; } else { f.mode = "drift"; f.retry = 0.5; } } } }
          f.dash -= dt; if (f.dash <= 0) { f.dash = 1.2 + Math.random() * 2.6; f.dx = (Math.random() - 0.5) * 44; f.dy = (Math.random() - 0.5) * 16; }
          f.dx *= Math.exp(-2.2 * dt); f.dy *= Math.exp(-2.2 * dt);
          var tx = h.x + 25 * Math.sin(f.t * 1.4 + f.ph) + 9 * Math.sin(f.t * 3.7 + f.ph2) + f.dx, ty = h.y - 18 + 11 * Math.sin(f.t * 2.1 + f.ph2) + 4 * Math.sin(f.t * 5.3) + f.dy, k = Math.min(1, 6 * dt);
          f.x += (tx - f.x) * k; f.y += (ty - f.y) * k;
        } else if (f.mode === "travel") {
          var tg2 = f.tg; if (!tg2 || !flyOk(tg2)) { var nt = flyPick(f, cam); if (nt) f.tg = tg2 = nt; else { f.mode = "drift"; f.retry = 0.5; return true; } }
          var gx = tg2.x - f.x, gy = tg2.y - 18 - f.y, d = Math.hypot(gx, gy) || 1, sp = 120 + Math.min(80, d), ux = gx / d, uy = gy / d;
          f.x += (ux * sp + -uy * 36 * Math.sin(f.t * 13)) * dt; f.y += (uy * sp + ux * 36 * Math.sin(f.t * 13)) * dt;
          if (d < 14) { f.host = tg2; f.mode = "hover"; f.tg = null; }
        } else { /* drift: sem folha por perto, paira e tenta de novo */
          f.x += Math.sin(f.t * 2.3 + f.ph) * 14 * dt; f.y += Math.sin(f.t * 3.1 + f.ph2) * 10 * dt; f.retry -= dt;
          if (f.retry <= 0) { var t3 = flyPick(f, cam); if (t3) { f.tg = t3; f.mode = "travel"; } else if (++f.fail > 5) f.die = 0.4; else f.retry = 0.5; }
        }
        if (f.die > 0) { f.die -= dt; if (f.die <= 0) return false; }
        return f.y - cam < H + 160 && f.y - cam > -260;
      });
    }
    function drawFlies(g, cam) {
      if (!MOSCA.complete || !MOSCA.naturalWidth) return;
      var mw = MOSCA.naturalWidth / 4, mhh = MOSCA.naturalHeight, ms = 2 * P.moscaT / 100, dw = Math.round(mw * ms), dh = Math.round(mhh * ms);
      flies.forEach(function (f) {
        var sx = Math.round(f.x / 2) * 2, sy = Math.round((f.y - cam) / 2) * 2; if (sy < -40 || sy > H + 40) return;
        var al = Math.min(1, f.age / 0.35) * (f.die > 0 ? f.die / 0.4 : 1), fr = Math.floor(clock * 10 + f.ph * 2) % 4;
        g.fillStyle = "rgba(8,36,64," + (0.2 * al).toFixed(2) + ")"; var gy = Math.round((f.host.y - cam + 6) / 2) * 2, sw = Math.round(dw * 0.5 / 2) * 2; g.fillRect(sx - sw / 2, gy, sw, 2); g.fillRect(sx - sw / 2 + 2, gy + 2, sw - 4, 2);
        g.globalAlpha = al; if (INV) { g.save(); g.translate(0, 2 * sy); g.scale(1, -1); } g.drawImage(MOSCA, fr * mw, 0, mw, mhh, sx - Math.round(dw / 2), sy - Math.round(dh / 2), dw, dh); if (INV) g.restore(); g.globalAlpha = 1;
      });
    }
    var ONDS = { m: api.img("assets/cenario/ondas-margem.png"), i: api.img("assets/cenario/ondas-lagoa-ilha.png") }, ONDK = {}, ONDT = null;
    function ondCov(key, cov) { /* máscara de pedaços: só parte da volta tem onda (blocos de 9 quadradinhos sorteados) */
      var kk = key + cov; if (!ONDK[kk]) { var c = document.createElement("canvas"); c.width = 256; c.height = 232; var x = c.getContext("2d"); x.fillStyle = "#fff"; var salt = key === "m" ? 3.1 : 7.7; for (var cy = 0; cy * 9 < 232; cy++) for (var cx = 0; cx * 9 < 256; cx++) { var h = Math.sin(cx * 12.9898 + cy * 78.233 + salt) * 43758.5453; h -= Math.floor(h); if (h < cov / 100) x.fillRect(cx * 9, cy * 9, 9, 9); } ONDK[kk] = c; } return ONDK[kk]; }
    function ondLagoa(g, cam, key, opac, dist, cov) { /* ondinhas da encosta / da ilha de começo: dois anéis tracejados que andam 1 quadradinho (igual ao patinho) */
      var S = ONDS[key]; if (opac <= 0 || !S.complete || !S.naturalWidth) return; var st = Math.floor(clock * 2 * (P.ilhaOndaV == null ? 100 : P.ilhaOndaV) / 100) % 2;
      if (!ONDT) { ONDT = document.createElement("canvas"); ONDT.width = 256; ONDT.height = 232; } var x = ONDT.getContext("2d"); x.clearRect(0, 0, 256, 232); x.globalCompositeOperation = "source-over";
      [[dist + st, 0.8], [dist + 3 + ((st + 1) % 2), 0.45]].forEach(function (r) { var d = Math.max(1, Math.min(12, Math.round(r[0]))); x.globalAlpha = r[1]; x.drawImage(S, 0, (d - 1) * 232, 256, 232, 0, 0, 256, 232); });
      x.globalCompositeOperation = "destination-in"; x.globalAlpha = 1; x.drawImage(ondCov(key, cov), 0, 0);
      g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = opac / 100; g.drawImage(ONDT, 0, 0, 256, 232, SLEFT, Math.round(STOP - cam), SW * CELL, SEAMC * CELL); g.restore();
    }
    var SCENE = api.tint(api.img("assets/inicio-lagoa.png")), ILMASK = api.img("assets/cenario/ilha-lagoa.png"), SCENE2 = { ready: false }, ILAGOA = { ready: false }, ILX = 106, ILY = 16, ILW = 94, ILH = 46, SPLIT = false; /* a ilha da lagoa separada, para ficar em pé na fase invertida */
    function splitScene() { /* separa a ilha da MESMA imagem da cena (inclusive se você trocou a arte ou a paleta), assim o verde fica igual nas duas metades */
      if (SPLIT) return; var ok = SCENE.tagName === "IMG" ? (SCENE.complete && SCENE.naturalWidth) : SCENE.ready !== false; if (!ok || !(ILMASK.complete && ILMASK.naturalWidth)) return; SPLIT = true;
      var w = SCENE.naturalWidth || SCENE.width, h = SCENE.naturalHeight || SCENE.height, c1 = document.createElement("canvas"), c2 = document.createElement("canvas"), x1 = c1.getContext("2d"), x2 = c2.getContext("2d");
      c1.width = w; c1.height = h; x1.drawImage(SCENE, 0, 0); x1.globalCompositeOperation = "destination-out"; for (var rp = 0; rp < 6; rp++) x1.drawImage(ILMASK, ILX, ILY); /* repete para tirar também a espuma semitransparente */
      c2.width = ILW; c2.height = ILH; x2.drawImage(SCENE, ILX, ILY, ILW, ILH, 0, 0, ILW, ILH);
      SCENE2 = c1; ILAGOA = c2;
    }
    function sceneRow(y) { /* extensão da água na linha y (mundo) dentro da cena */
      var r = Math.max(0, Math.min(MASK.length - 1, Math.floor((y - STOP) / MC))), m = MASK[r], a = m.indexOf("1"), b = m.lastIndexOf("1");
      return a < 0 ? { L: W / 2 - 40, R: W / 2 + 40 } : { L: SLEFT + a * MC, R: SLEFT + (b + 1) * MC };
    }
    var flipFx = null; /* transição suave da fase invertida: escurece, vira, clareia */
    var INV = false; /* fase invertida: o mesmo rio, visto de cabeça para baixo (a água segue para BAIXO) */
    var SECRET = false, secN = 0, secFlash = 0; /* segredo: mosquinha + 5 pulinhos simples para baixo liberam o sentido contrário */
    function treeBase() { var T = P.arvT, ah = ARV.naturalHeight * T; return INV ? P.arvY - REF + 3 * T : P.arvY - REF + ah - 3 * T; } /* na fase invertida a árvore fica em pé na caixa espelhada: o pé dela está do outro lado */ /* y do mundo onde a árvore "pisa" */
    function drawTree(g, cam) {
      if (ARV.complete && ARV.naturalWidth) { var aw2 = Math.round(ARV.naturalWidth * P.arvT), ah2 = Math.round(ARV.naturalHeight * P.arvT), ay2 = Math.round(P.arvY - REF - cam), ax2 = Math.round(P.arvX - aw2 / 2); if (P.arvAnim >= 50 && arvaOk()) { var fw = (ARVA.naturalWidth || ARVA.width) / ARVA_N, fh = (ARVA.naturalHeight || ARVA.height), bw = Math.round(fw * P.arvT), bh = Math.round(fh * P.arvT), by = ay2 + ah2 - Math.round(90 * P.arvT), /* o pé do tronco (linha 87 do desenho) fica no mesmo lugar da árvore antiga; a sombra com os anéis verdes passa por baixo */ fr = Math.floor(clock / 0.12) % ARVA_N; if (by < H && by + bh > 0) { g.save(); if (INV) { g.translate(0, H); g.scale(1, -1); by = H - (by + bh); } g.imageSmoothingEnabled = false; g.drawImage(ARVA, fr * fw, 0, fw, fh, Math.round(P.arvX - bw / 2), by, bw, bh); g.restore(); } return; }
      if (ay2 < H && ay2 + ah2 > 0) { if (INV) { g.save(); g.translate(0, H); g.scale(1, -1); ay2 = H - (ay2 + ah2); } g.imageSmoothingEnabled = false; if (ARV2.complete && ARV2.naturalWidth && P.arvSat < 100) g.drawImage(ARV2, ax2, ay2, aw2, ah2); g.globalAlpha = Math.min(1, P.arvSat / 100); g.drawImage(ARV, ax2, ay2, aw2, ah2); g.globalAlpha = 1; if (INV) g.restore(); } }
    }
    function walkable(x, y) { /* só a grama, longe da água; abaixo da linha de espelho a grama é toda livre (segredo) */
      if (ARV.complete && ARV.naturalWidth) { var tb = treeBase(), tw3 = ARV.naturalWidth * P.arvT * 0.14; if (Math.abs(x - P.arvX) < tw3 && (INV ? (y > tb - 6 && y < tb + 14 * P.arvT) : (y > tb - 14 * P.arvT && y < tb + 6))) return false; } /* tronco da árvore: não dá para pisar */
      if (y > SEAM) { if (!SECRET) return false; y = 2 * SEAM - y; }
      if (y < STOP || y < -195) return false;
      var cx = Math.floor((x - SLEFT) / MC), cy = Math.floor((y - STOP) / MC);
      if (cy >= 96) return x >= 16 && x <= W - 16; /* gramado inteiro, sem água */
      return cy >= 0 && cy < WALK.length && cx >= 0 && cx < WALK[0].length && WALK[cy].charAt(cx) === "1";
    }
    function waterAt(x, y) { if (y > SEAM) y = 2 * SEAM - y; if (y < STOP) return true; var cx = Math.floor((x - SLEFT) / MC), cy = Math.floor((y - STOP) / MC); if (cy >= MASK.length || cx < 0 || cx >= MASK[0].length) return false; return MASK[cy].charAt(cx) === "1"; }
    function freeSpot(x, y) { for (var dx = -18; dx <= 18; dx += 9) for (var dy = -10; dy <= 10; dy += 10) if (!waterAt(x + dx, y + dy)) return false; return true; }
    var rows = [], WMIN = Math.max(210, W * 0.58), WMAX = W - 64, PH = rng(seed)(), P1 = PH * 6, P2 = PH * 17, P3 = PH * 11;
    function q4(v) { return Math.round(v / 2) * 2; }
    /* margens da lagoa: a largura e o formato mudam conforme sobe */
    function chan(y) { return y >= STOP ? sceneRow(y) : { L: 0, R: W }; }
    function cliffAmt(y, s) { return Math.min(1, 0.5 + 0.5 * Math.sin(y * 0.021 + s * 3 + P2) * Math.cos(y * 0.007 + P1) + Math.max(0, 1 - (STOP - y) / 300) * 0.5); }
    var SHM = api.img("assets/sombras/sombra-oval-larga.png"), SHC = {};
    function islOnda(g, o, ix, iy) { /* ondinhas de água em volta da ilha do rio: anéis em quadradinhos como os do patinho, só em alguns pedaços da volta */
      if (P.ilhaOnda <= 0) return; var st = Math.floor(clock * 2 * (P.ilhaOndaV == null ? 100 : P.ilhaOndaV) / 100) % 2, sc = P.ilhaOndaT / 100, cx = ix + o.w / 2, cy = iy + o.h * 0.8, cov = (P.ilhaOndaC == null ? 55 : P.ilhaOndaC) / 100, d0 = P.ilhaOndaD == null ? 0.5 : P.ilhaOndaD, sd = o.x * 0.37 + o.y * 0.11;
      g.save(); g.imageSmoothingEnabled = false;
      [0, 1].forEach(function (q) { var rx = o.w * 0.42 + (d0 + q * 3 + ((st + q) % 2)) * CELL * sc, ry = o.h * 0.22 + (d0 * 0.6 + q * 2 + ((st + q) % 2)) * CELL * sc; g.fillStyle = "rgba(225,247,255," + ((q ? 0.45 : 0.8) * P.ilhaOnda / 100).toFixed(2) + ")"; for (var an = 0; an < 6.2832; an += CELL / Math.max(rx, 8)) { var ch = Math.floor(an / 6.2832 * 20), hh = Math.sin(ch * 12.9898 + q * 4.1 + sd) * 43758.5453; hh -= Math.floor(hh); if (hh >= cov) continue; g.fillRect(Math.round((cx + Math.cos(an) * rx) / CELL) * CELL, Math.round((cy + Math.sin(an) * ry) / CELL) * CELL, CELL, CELL); } });
      g.restore();
    }
    function islShadow(g, o, ix, iy, K) { /* sombra em pixel art embaixo da ilha: tamanho, posição (luz), giro e opacidade ajustáveis */
      K = K || "ilhaSomb"; var pO = P[K], pL = P[K + "L"], pX = P[K + "X"], pY = P[K + "Y"], pR = P[K + "R"];
      if (pO <= 0 || !SHM.complete || !SHM.naturalWidth) return;
      var sw = Math.round(o.w * pL / 100), k = sw / SHM.naturalWidth, a = pR * Math.PI / 180, img = SHM, iw = SHM.naturalWidth, ih = SHM.naturalHeight;
      if (pR) { var kk = pR; if (!SHC[kk]) { var S = Math.ceil(Math.abs(iw * Math.cos(a)) + Math.abs(ih * Math.sin(a))) + 2, T = Math.ceil(Math.abs(iw * Math.sin(a)) + Math.abs(ih * Math.cos(a))) + 2, c = document.createElement("canvas"); c.width = S; c.height = T; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.translate(S / 2, T / 2); x.rotate(a); x.drawImage(SHM, -iw / 2, -ih / 2); SHC[kk] = c; } img = SHC[kk]; iw = img.width; ih = img.height; }
      var dw2 = Math.round(iw * k), dh2 = Math.round(ih * k), cx = ix + o.w / 2 + pX, cy = iy + o.h * 0.82 + pY;
      g.globalAlpha = pO / 100; g.drawImage(img, Math.round(cx - dw2 / 2), Math.round(cy - dh2 / 2), dw2, dh2); g.globalAlpha = 1;
    }
    var ISL = [api.tint(api.img("assets/isla-1.png")), api.img("assets/isla-2.png")], ISZ = [[75, 41], [61, 32]], BH = ROWH * 3, isl = {};
    function band(b) { /* ilhas-obstáculo acima da lagoa inicial: no máximo uma por faixa */
      if (isl[b]) return isl[b];
      var R = rng(seed * 13 + b * 811), cy = -(b + 0.5) * BH, o = [];
      if (cy < STOP - 90 && R() < P.ilhas / 100) { var k = 0; var ix0 = 50 + R() * (W - 100), iy0 = cy + (R() - .5) * 50; o.push({ x: ix0, y: iy0, k: k, w: ISZ[k][0] * CELL, h: ISZ[k][1] * CELL, pad: { x: ix0 - 12, y: iy0 - 8, type: "stone", st: "idle", t: 0, v: 0, r: Math.max(1, Math.round(-iy0 / ROWH)) } }); }
      return (isl[b] = o);
    }
    /* ---- água animada: trecho só de água do vídeo do rio (assets/cenario/agua.webm/.mp4), em laço, repetido espelhando (sem emenda) por todo o fundo, inclusive embaixo da lagoa inicial ---- */
    /* água por quadros (folha com 80 quadros num ciclo fechado): o próprio jogo escolhe o quadro pelo relógio, então não há vídeo para reiniciar nem piscada; velocidade livre, com mistura entre quadros vizinhos */
    var RIOS = api.img("assets/cenario/agua-quadros.jpg"), RIOC = null, rioPh = 0, rioLast = 0, FUNDO = api.img("assets/cenario/fundo-pedras.svg"), ROCHAI = [1, 2, 3, 4].map(function (n) { return api.img("assets/vetor/natureza/pedra-" + n + ".svg"); }), ROCHAS = [[0.14, 0.16, 0, 0, 0], [0.80, 0.07, 1, 1, 1], [0.52, 0.31, 2, 0, -1], [0.90, 0.47, 3, 1, 0], [0.08, 0.60, 0, 1, 1], [0.60, 0.74, 1, 0, 0], [0.30, 0.90, 2, 1, -1], [0.85, 0.93, 3, 0, 1]], ROCHAS_C = null, ALGAI = [api.img("assets/vetor/cenario/alga.svg"), api.img("assets/vetor/cenario/alga-2.svg")], ALGAS = [[0.20, 0.10, 0, 0], [0.37, 0.115, 1, 1], [0.66, 0.40, 1, 1], [0.83, 0.415, 0, 0], [0.55, 0.20, 0, 1], [0.10, 0.31, 1, 0], [0.88, 0.62, 0, 1], [0.38, 0.50, 1, 0], [0.18, 0.68, 0, 1], [0.60, 0.78, 1, 0], [0.35, 0.90, 0, 0], [0.80, 0.93, 1, 1]];; /* algas: [x, y (fração), espelhar, qual das 2 algas] — os 2 primeiros pares ficam a ~25 px um do outro */ /* [x, y (fração da tela), qual das 4 pedras, espelhar, variação de tamanho (quadradinhos)] */
    function rioOn() { return P.rio > 0 && RIOS.complete && RIOS.naturalWidth > 0; }
    var RIOM = null, RIOT = null;
    function rioWater(g, cam) { /* sem espelhar (a água corre sempre para o mesmo lado): azulejos lado a lado + uma 2ª camada deslocada meio azulejo, com bordas esmaecidas, que cobre as emendas da 1ª */
      if (!RIOC) { RIOC = document.createElement("canvas"); RIOC.width = 328; RIOC.height = 624; }
      var nowt = performance.now(), dtt = Math.min(100, Math.max(0, nowt - rioLast)); rioLast = nowt; rioPh = (rioPh + dtt / 1000 * 25 * Math.max(0.5, P.rioV == null ? 20 : P.rioV) / 100) % 80;
      var fi0 = Math.floor(rioPh), fr0 = rioPh - fi0, fi1 = (fi0 + 1) % 80, cx0 = RIOC.getContext("2d"); cx0.imageSmoothingEnabled = true; cx0.globalAlpha = 1; cx0.drawImage(RIOS, (fi0 % 10) * 164, Math.floor(fi0 / 10) * 312, 164, 312, 0, 0, 328, 624); if (fr0 > 0.02) { cx0.globalAlpha = fr0; cx0.drawImage(RIOS, (fi1 % 10) * 164, Math.floor(fi1 / 10) * 312, 164, 312, 0, 0, 328, 624); cx0.globalAlpha = 1; }
      if (!RIOM) { RIOM = document.createElement("canvas"); RIOM.width = 328; RIOM.height = 624; var mx = RIOM.getContext("2d"), md = mx.createImageData(328, 624), F = 0.15; function sm(u) { var s = Math.max(0, Math.min(1, Math.min(u, 1 - u) / F)); return s * s * (3 - 2 * s); } for (var yy = 0; yy < 624; yy++) { var wy = sm((yy + 0.5) / 624); for (var xx = 0; xx < 328; xx++) { var k = (yy * 328 + xx) * 4; md.data[k] = md.data[k + 1] = md.data[k + 2] = 255; md.data[k + 3] = Math.round(255 * wy * sm((xx + 0.5) / 328)); } } mx.putImageData(md, 0, 0); RIOT = document.createElement("canvas"); RIOT.width = 328; RIOT.height = 624; }
      var tx = RIOT.getContext("2d"); tx.globalCompositeOperation = "source-over"; tx.clearRect(0, 0, 328, 624); tx.drawImage(RIOC, 0, 0, 328, 624); tx.globalCompositeOperation = "destination-in"; tx.drawImage(RIOM, 0, 0); tx.globalCompositeOperation = "source-over";
      var TW = Math.round(164 * P.rioT / 100), TH = Math.round(312 * P.rioT / 100), oy = cam * 0.9, j0 = Math.floor(oy / TH) - 1, j1 = Math.floor((oy + H) / TH) + 1, i1 = Math.ceil(W / TW) + 1; g.imageSmoothingEnabled = true;
      for (var j = j0; j <= j1; j++) for (var i = 0; i <= i1; i++) g.drawImage(RIOC, 0, 0, 328, 624, i * TW, Math.round(j * TH - oy), TW + 1, TH + 1);
      for (var j2 = j0; j2 <= j1; j2++) for (var i2 = -1; i2 <= i1; i2++) g.drawImage(RIOT, 0, 0, 328, 624, i2 * TW + Math.round(TW / 2), Math.round(j2 * TH - oy + TH / 2), TW + 1, TH + 1);
      g.imageSmoothingEnabled = false;
      if (P.fundo > 0 && FUNDO.complete && FUNDO.naturalWidth) { /* fundo de pedras: textura quadrada que se repete sem emenda nos dois sentidos; quase parada (profundidade) */
        var BS = Math.max(24, Math.round(96 * (P.fundoE == null ? 100 : P.fundoE) / 100)), boy = cam * (P.fundoPar == null ? 0 : P.fundoPar) / 100, /* 0 = fundo parado (padrão) */ bj0 = Math.floor(boy / BS) - 1, bj1 = Math.floor((boy + H) / BS) + 1, bi1 = Math.ceil(W / BS); g.globalAlpha = P.fundo / 100; g.imageSmoothingEnabled = false; /* pixel art no grid: cada quadradinho vira um número inteiro de pixels */
        for (var bj = bj0; bj <= bj1; bj++) { var by0 = Math.round(bj * BS - boy), by1 = Math.round((bj + 1) * BS - boy); for (var bi = 0; bi <= bi1; bi++) g.drawImage(FUNDO, bi * BS, by0, BS, by1 - by0); } /* azulejos encostados, sem sobrepor */
        g.globalAlpha = 1; g.imageSmoothingEnabled = false;
      }
      if (P.algas > 0) drawAlgas(g);
      if (P.rochas > 0) drawRochas(g); /* pedras do fundo do rio: tamanho, posição de cada uma e sombra no estúdio (Cenário › Pedras do fundo) */
      envPasso(); if (ENV.wa > 0.005 || ENV.wbri !== 0) { g.save(); g.globalCompositeOperation = "color"; g.globalAlpha = Math.min(1, ENV.wa); g.fillStyle = "rgb(" + Math.round(ENV.wr) + "," + Math.round(ENV.wg) + "," + Math.round(ENV.wb) + ")"; if (ENV.wa > 0.005) g.fillRect(0, 0, W, H); if (Math.abs(ENV.wbri) > 0.5) { g.globalCompositeOperation = "source-over"; g.globalAlpha = Math.abs(ENV.wbri) / 100; g.fillStyle = ENV.wbri < 0 ? "#04141c" : "#cfeff5"; g.fillRect(0, 0, W, H); } g.restore(); } /* hora do dia: cor da água */
      if (P.aguaCor > 0 || P.aguaBrilho !== 0) { /* cor da água: pinta tudo que está debaixo da superfície (água animada, pedras, algas), sem mexer nas folhas/ilhas */
        g.save(); g.globalCompositeOperation = "color"; g.globalAlpha = Math.min(1, P.aguaCor / 100); g.fillStyle = "hsl(" + Math.round(P.aguaMatiz) + ",60%,50%)"; if (P.aguaCor > 0) g.fillRect(0, 0, W, H);
        if (P.aguaBrilho !== 0) { g.globalCompositeOperation = "source-over"; g.globalAlpha = Math.abs(P.aguaBrilho) / 100; g.fillStyle = P.aguaBrilho < 0 ? "#04141c" : "#cfeff5"; g.fillRect(0, 0, W, H); }
        g.restore();
      }
    }
    var ROCHA_PER = 700; /* as pedras ficam no fundo do rio: andam com o cenário (paradas no mundo) e a cada 700 px o desenho se repete */
    function rochaY(y0, cp) { var sy = y0 - ((cam || 0) - (cam0 || 0)); sy = ((sy % ROCHA_PER) + ROCHA_PER) % ROCHA_PER; return Math.round(cp ? sy - ROCHA_PER : sy); }
    function rochaGeom(i, cp) { /* posição e tamanho (px) da pedra i na tela; sai null se não carregou ou está desligada */
      var rc = ROCHAS[i], im = ROCHAI[rc[2]]; if (!im || !im.complete || !im.naturalWidth || i >= P.rochaN) return null;
      var us = Math.max(1, Math.round(P.rochaT) + rc[4]), nw = im.naturalWidth / 4, nh = im.naturalHeight / 4, rw = Math.round(nw * us), rh = Math.round(nh * us);
      return { im: im, us: us, nw: nw, nh: nh, w: rw, h: rh, x: Math.round(rc[0] * W - rw / 2 + (P["rochaX" + i] || 0)), y: rochaY(rc[1] * ROCHA_PER - rh / 2 + (P["rochaY" + i] || 0), cp || 0), fl: rc[3] };
    }
    function rochaSil(im) { /* silhueta escura da pedra (para a sombra) */
      if (!ROCHAS_C) ROCHAS_C = {}; var k = im.src; if (ROCHAS_C[k]) return ROCHAS_C[k];
      var c = document.createElement("canvas"); c.width = im.naturalWidth / 4; c.height = im.naturalHeight / 4; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-in"; x.fillStyle = "#0b2a33"; x.fillRect(0, 0, c.width, c.height); return (ROCHAS_C[k] = c);
    }
    function sombraOval(g, cx0, cy0, rx, ry, tal) { /* sombra projetada oval, pixelada, em camadas (mesma do sapo / tronco / ilhas) */
      var ttm = Math.min(1, P.sombraTom / 100 + 0.2), tcc = ttm < 0.5 ? [8 + 142 * (0.5 - ttm) * 2, 36 + 149 * (0.5 - ttm) * 2, 64 + 141 * (0.5 - ttm) * 2] : [8 * (1 - (ttm - 0.5) * 2), 36 * (1 - (ttm - 0.5) * 2), 64 * (1 - (ttm - 0.5) * 2)], nL = Math.max(1, Math.round(P.sombraC));
      for (var l = 0; l < nL; l++) { var t2 = nL > 1 ? l / (nL - 1) : 0, ex = rx * (1 - 0.3 * t2), ey = ry * (1 - 0.36 * t2); g.fillStyle = "rgba(" + Math.round(tcc[0]) + "," + Math.round(tcc[1]) + "," + Math.round(tcc[2]) + "," + Math.min(1, (0.13 + 0.03 * t2) * 2 / nL * tal) + ")"; for (var dy = -ey; dy < ey; dy += 2) { var hw = ex * Math.sqrt(1 - Math.pow((dy + 1) / ey, 2)); g.fillRect(Math.round((cx0 - hw) / 2) * 2, Math.round((cy0 + dy) / 2) * 2, Math.max(2, Math.round(hw)) * 2, 2); } }
    }
    function rochaToca(r) { /* alguma parte da pedra (com folga de 8 px) está sobre a terra? */
      var m = 8, cm = cam || 0; if (r.x < -2 || r.x + r.w > W + 2) return true; /* cortada pela borda da tela também some */
      for (var iy = 0; iy <= 4; iy++) for (var ix = 0; ix <= 4; ix++) { var px = r.x - m + (r.w + 2 * m) * ix / 4, py = r.y - m + (r.h + 2 * m) * iy / 4; if (!waterAt(px, py + cm)) return true; }
      return false;
    }
    function drawRochas(g) {
      g.save(); g.imageSmoothingEnabled = false;
      for (var ri = 0; ri < ROCHAS.length * 2; ri++) {
        var r = rochaGeom(ri >> 1, ri & 1); if (!r || r.y > H || r.y + r.h < 0) continue;
        if (rochaToca(r)) continue; /* pedra do fundo que encostaria na margem/terra não aparece (ficava espiando por baixo da terra) */
        if (P.rochaSb > 0) { g.globalAlpha = P.rochas / 100; sombraOval(g, r.x + r.w / 2 + P.rochaSbX, r.y + r.h - Math.round(r.h * 0.08) + P.rochaSbY, Math.max(6, r.w * 0.5 * P.rochaSbL / 100), Math.max(3, r.h * 0.3 * P.rochaSbA / 100), Math.min(3, P.rochaSb / 100)); }
        g.globalAlpha = P.rochas / 100;
        if (r.fl) { g.save(); g.translate(r.x + r.w, r.y); g.scale(-1, 1); g.drawImage(r.im, 0, 0, r.im.naturalWidth, r.im.naturalHeight, 0, 0, r.w, r.h); g.restore(); } else g.drawImage(r.im, 0, 0, r.im.naturalWidth, r.im.naturalHeight, r.x, r.y, r.w, r.h);
      }
      g.restore();
    }
    function algaGeom(i, cp) { /* posição e tamanho (px) da alga i na tela */
      var ac = ALGAS[i], im = ALGAI[ac[3] || 0]; if (!im.complete || !im.naturalWidth || i >= P.algaN) return null;
      var us = Math.max(0.2, P.algaT) * Math.min(100, Math.max(30, P["algaE" + i] || 100)) / 100, rw = Math.max(1, Math.round(im.naturalWidth / 4 * us)), rh = Math.max(1, Math.round(im.naturalHeight / 4 * us)); /* mesma escala nos dois sentidos: nunca achata */
      return { im: im, w: rw, h: rh, x: Math.round(ac[0] * W - rw / 2 + (P["algaX" + i] || 0)), y: rochaY(ac[1] * ROCHA_PER - rh / 2 + (P["algaY" + i] || 0), cp || 0), fl: ac[2] };
    }
    /* ---------- hora do dia: sorteia o momento a cada partida e avança com as folhas pisadas ---------- */
    var TOD = [ /* 0 amanhecer · 1 dia · 2 tarde · 3 noite: cor sobre a cena [r,g,b,alfa], cor da água [r,g,b,alfa], claridade da água, escuridão */
      { t: [255, 196, 218, 0.30], w: [200, 130, 190, 0.12], b: -2, e: 0.12, c: [255, 160, 200, 0.06], s: [0, 0, 0, 0] },
      { t: [255, 255, 255, 0], w: [57, 138, 178, 0], b: 0, e: 0, c: [255, 255, 255, 0], s: [0, 0, 0, 0] },
      { t: [255, 190, 120, 0.32], w: [235, 150, 90, 0.11], b: -5, e: 0.25, c: [255, 140, 60, 0.08], s: [0, 0, 0, 0] },
      { t: [70, 95, 175, 0.58], w: [30, 60, 140, 0.40], b: -20, e: 0.75, c: [50, 100, 235, 0.20], s: [26, 62, 135, 0.22] }
    ], ENV = { tr: 255, tg: 255, tb: 255, ta: 0, wr: 57, wg: 138, wb: 178, wa: 0, wbri: 0, esc: 0, cr: 255, cg: 255, cb: 255, ca: 0, sr: 0, sg: 0, sb: 0, sa: 0 }, todStart = 1, folhasN = 0, envLast = 0, TODNOME = ["Amanhecer", "Dia", "Tarde", "Noite"];
    function todAlvo() { if (!P.horaOn) return 1; if (P.horaPrev > 0) return [1, 1, 2, 3, 0][Math.round(P.horaPrev)]; return (todStart + Math.floor(folhasN / Math.max(1, P.horaPasso))) % 4; }
    function envPasso(snap) { /* aproxima a cor atual da do momento (suave); snap = salta direto */
      var now = performance.now(), dt = Math.min(0.1, Math.max(0, (now - envLast) / 1000)); envLast = now; var T = TOD[todAlvo()], f = (P.horaOn ? P.horaForca : 0) / 100, k = snap ? 1 : Math.min(1, dt * 0.9);
      function lr(a, b) { return a + (b - a) * k; }
      ENV.tr = lr(ENV.tr, T.t[0]); ENV.tg = lr(ENV.tg, T.t[1]); ENV.tb = lr(ENV.tb, T.t[2]); ENV.ta = lr(ENV.ta, T.t[3] * f);
      ENV.wr = lr(ENV.wr, T.w[0]); ENV.wg = lr(ENV.wg, T.w[1]); ENV.wb = lr(ENV.wb, T.w[2]); ENV.wa = lr(ENV.wa, T.w[3] * f); ENV.wbri = lr(ENV.wbri, T.b * f); ENV.esc = lr(ENV.esc, T.e * f);
      var nf = f * (todAlvo() === 3 ? Math.max(0, P.noiteAzul) / 100 : 1); ENV.cr = lr(ENV.cr, T.c[0]); ENV.cg = lr(ENV.cg, T.c[1]); ENV.cb = lr(ENV.cb, T.c[2]); ENV.ca = lr(ENV.ca, T.c[3] * nf); ENV.sr = lr(ENV.sr, T.s[0]); ENV.sg = lr(ENV.sg, T.s[1]); ENV.sb = lr(ENV.sb, T.s[2]); ENV.sa = lr(ENV.sa, T.s[3] * nf);
    }
    var VAG = []; for (var vi = 0; vi < 40; vi++) { var vr = rng(vi * 7919 + 13); VAG.push({ x: vr(), y: vr(), ph: vr() * 6.28, sp: 0.5 + vr() * 0.9, d: 1 }); }
    function vagSobTerra(x, wy) { /* ponto do mundo sobre terra? (lagoa inicial, árvore, ilhas) */
      if (!INV && !waterAt(x, wy)) return true;
      if (ARV.complete && ARV.naturalWidth) { var aw = ARV.naturalWidth * P.arvT, ah = ARV.naturalHeight * P.arvT, ay = P.arvY - REF; if (Math.abs(x - P.arvX) < aw / 2 + 6 && wy > ay - 6 && wy < ay + ah + 6) return true; }
      for (var bb = Math.floor(-(wy + 60) / BH); bb <= Math.floor(-(wy - 60) / BH); bb++) if (bb >= 0) { var hit = false; band(bb).forEach(function (o) { if (Math.abs(x - o.x) < o.w / 2 + 10 && Math.abs(wy - o.y) < o.h / 2 + 10) hit = true; }); if (hit) return true; }
      return false;
    }
    var LSN = null, LMK = null, litEpoch = 1; /* cai na água: as folhas acesas apagam */
    function litSnap(g) { /* foto da cena antes do tom da noite, para devolver a cor normal às folhas pisadas */
      var c = g.canvas; if (!LSN || LSN.width !== c.width || LSN.height !== c.height) { LSN = document.createElement("canvas"); LSN.width = c.width; LSN.height = c.height; LMK = document.createElement("canvas"); LMK.width = c.width; LMK.height = c.height; }
      var x = LSN.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, LSN.width, LSN.height); x.drawImage(c, 0, 0); return LSN;
    }
    function drawFolhasNormais(g, sn, L, fr, k) { /* folha pisada fica na cor normal (sem o tom da noite) e continua assim depois que o sapo sai; o sapo em cima dela também */
      var c = g.canvas, dpr = c.width / W, m = LMK.getContext("2d"), lit = {};
      m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = "source-over"; m.globalAlpha = 1; m.clearRect(0, 0, c.width, c.height); m.setTransform(dpr, 0, 0, dpr, 0, 0); m.imageSmoothingEnabled = false;
      L.forEach(function (o) { o.p.litA = o.p.lit === litEpoch ? Math.min(1, (o.p.litA || 0) + 0.05) : Math.max(0, (o.p.litA || 0) - 0.03); if (o.p.litA <= 0) o.p.lit = 0; var al = Math.min(1, k * o.p.litA * o.a); lit[o.p.id == null ? L.indexOf(o) : o.p.id] = al; o.al = al; m.globalAlpha = al; if (INV) { m.save(); m.translate(0, 2 * o.iy); m.scale(1, -1); } m.drawImage(o.im, o.x, o.y, o.w, o.h); if (INV) m.restore(); });
      if (fr && fr.on && fr.on.lit === litEpoch) { var fal = 0; L.forEach(function (o) { if (o.p === fr.on) fal = o.al; }); if (fal > 0) { m.globalAlpha = fal; if (fr.inv) { m.save(); m.translate(0, H); m.scale(1, -1); } if (fr.flip) { m.save(); m.translate(fr.px, 0); m.scale(-1, 1); m.drawImage(fr.im, Math.round(-fr.w / 2), fr.y, fr.w, fr.h); m.restore(); } else m.drawImage(fr.im, Math.round(fr.px - fr.w / 2), fr.y, fr.w, fr.h); if (fr.inv) m.restore(); } }
      m.setTransform(1, 0, 0, 1, 0, 0); m.globalAlpha = 1; m.globalCompositeOperation = "source-in"; m.drawImage(sn, 0, 0); m.globalCompositeOperation = "source-over";
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(LMK, 0, 0); g.restore();
    }
    function drawVagalumes(g) { /* vagalumes só à noite: brilham e piscam, flutuam devagar e ficam presos ao cenário (sobem a tela com o rio, ficam para trás) */
      var k = Math.max(0, Math.min(1, (ENV.esc - 0.25) / 0.5)); if (k <= 0.01 || P.vagaN <= 0 || P.vagaBrilho <= 0) return;
      var t = performance.now() / 1000 * P.vagaVel / 100, T2 = Math.max(2, Math.round(P.vagaT / 2) * 2), n = Math.min(40, P.vagaN), span = H + 80;
      g.save(); g.imageSmoothingEnabled = false; g.globalCompositeOperation = "lighter";
      for (var i = 0; i < n; i++) {
        var f = VAG[i], x = f.x * W + Math.sin(t * f.sp + f.ph) * 16 + Math.sin(t * f.sp * 0.43 + f.ph * 2) * 9, yy = f.y * span - (cam || 0) * f.d + Math.cos(t * f.sp * 0.8 + f.ph) * 10; yy = ((yy % span) + span) % span - 40;
        f.m = f.m == null ? 1 : f.m; f.m += ((vagSobTerra(x, yy + (cam || 0)) ? 0 : 1) - f.m) * 0.2; if (f.m < 0.02) continue; /* some sobre terra (moita, grama do tronco, ilhas): só brilham sobre a água */
        var bl = 0.5 + 0.5 * Math.sin(t * 1.9 * f.sp + f.ph * 3), a = f.m * k * P.vagaBrilho / 100 * (0.25 + 0.75 * bl * bl), hx = Math.round(x / 2) * 2, hy = Math.round(yy / 2) * 2, hs = Math.max(T2 * 2, Math.round(T2 * 3 * P.vagaHalo / 100 / 2) * 2);
        var cx3 = hx + T2 / 2, cy3 = hy + T2 / 2;
        if (P.vagaHalo > 0) for (var hl = 0; hl < 3; hl++) { var rr = hs * (1.7 - hl * 0.5), aa = a * (0.10 + hl * 0.10); g.fillStyle = "rgba(205,255,70," + Math.min(1, aa) + ")"; for (var dy3 = -rr; dy3 < rr; dy3 += 2) { var hw3 = Math.sqrt(Math.max(0, rr * rr - (dy3 + 1) * (dy3 + 1))); g.fillRect(Math.round((cx3 - hw3) / 2) * 2, Math.round((cy3 + dy3) / 2) * 2, Math.max(2, Math.round(hw3)) * 2, 2); } } /* halo redondo em degraus */
        g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(236,255,140," + Math.min(1, a * 1.15) + ")"; g.fillRect(hx, hy, T2, T2); g.globalCompositeOperation = "lighter";
      }
      g.restore();
    }
    function ambEscuro() { return ENV.esc; } /* escuridão do ambiente (hora do dia) — 0 a 1 */
    var ALGA_C = {};
    function algaTinta(im) { /* alga "por baixo da água": cópia pintada com a cor da água */
      var t = Math.round(P.algaTinta || 0), k = im.src + t; if (ALGA_C[k]) return ALGA_C[k];
      var c = document.createElement("canvas"); c.width = im.naturalWidth / 4; c.height = im.naturalHeight / 4; var x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-atop"; x.globalAlpha = t / 100; x.fillStyle = "#3a8fa0"; x.fillRect(0, 0, c.width, c.height); return (ALGA_C[k] = c);
    }
    function algaNaAgua(r) { /* alga só aparece onde é água: nas margens da lagoa inicial (terra) ela some */
      var wy = r.y + (cam || 0), by = wy + r.h - 2, my = wy + r.h * 0.5; return waterAt(r.x + 3, by) && waterAt(r.x + r.w / 2, by) && waterAt(r.x + r.w - 3, by) && waterAt(r.x + r.w / 2, my);
    }
    function drawAlgas(g) { /* algas no fundo do lago: andam com o cenário; sombra projetada (mesma das folhas/ilhas); tamanho e sombra no estúdio */
      g.save(); g.imageSmoothingEnabled = false;
      for (var ai = 0; ai < ALGAS.length * 2; ai++) {
        var r = algaGeom(ai >> 1, ai & 1); if (!r || r.y > H || r.y + r.h < 0 || !algaNaAgua(r)) continue;
        if (P.algaSom > 0) { /* sombra pixelada no chão, embaixo da alga (igual à do tronco) */
          var ii = ai >> 1, tal = Math.min(3, P.algaSom / 100 * (P["algaSdO" + ii] == null ? 100 : P["algaSdO" + ii]) / 100), ttm = Math.min(1, P.sombraTom / 100 + 0.2), tcc = ttm < 0.5 ? [8 + 142 * (0.5 - ttm) * 2, 36 + 149 * (0.5 - ttm) * 2, 64 + 141 * (0.5 - ttm) * 2] : [8 * (1 - (ttm - 0.5) * 2), 36 * (1 - (ttm - 0.5) * 2), 64 * (1 - (ttm - 0.5) * 2)], tnL = Math.max(1, Math.round(P.sombraC)), tlx = Math.round(-P.luz / 100 * r.w * 0.12 / 2) * 2 + P.algaSombX + (P["algaSdX" + ii] || 0), trx = Math.max(6, r.w * 0.5 * P.algaSombL / 100 * (P["algaSdL" + ii] == null ? 100 : P["algaSdL" + ii]) / 100), try_ = Math.max(3, r.h * 0.3 * P.algaSombA / 100 * 0.4), tcy = r.y + r.h - Math.round(r.h * 0.05) + P.algaSombD + (P["algaSdY" + ii] || 0), cx0 = r.x + r.w / 2;
          g.globalAlpha = P.algas / 100;
          for (var tl = 0; tl < tnL; tl++) { var tt2 = tnL > 1 ? tl / (tnL - 1) : 0, tcx = cx0 + tlx * (1 - 0.2 * tt2), ex = trx * (1 - 0.34 * tt2), ey = try_ * (1 - 0.38 * tt2); g.fillStyle = "rgba(" + Math.round(tcc[0]) + "," + Math.round(tcc[1]) + "," + Math.round(tcc[2]) + "," + Math.min(1, (0.13 + 0.03 * tt2) * 2 / tnL * tal) + ")"; for (var dy = -ey; dy < ey; dy += 2) { var hw = ex * Math.sqrt(1 - Math.pow((dy + 1) / ey, 2)); g.fillRect(Math.round((tcx - hw) / 2) * 2, Math.round((tcy + dy) / 2) * 2, Math.max(2, Math.round(hw)) * 2, 2); } }
        }
        var src = algaTinta(r.im); g.globalAlpha = P.algas / 100;
        var nk = Math.max(0, Math.min(1, (ENV.esc - 0.25) / 0.5)) * (P.algaNoite || 0) / 100; /* à noite as algas ficam mais claras/brilhantes */
        for (var np = 0; np < (nk > 0.01 ? 2 : 1); np++) {
          if (np) { g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.min(1, P.algas / 100 * nk * 0.7); }
          if (r.fl) { g.save(); g.translate(r.x + r.w, r.y); g.scale(-1, 1); g.drawImage(src, 0, 0, src.width, src.height, 0, 0, r.w, r.h); g.restore(); } else g.drawImage(src, 0, 0, src.width, src.height, r.x, r.y, r.w, r.h);
        }
        g.globalCompositeOperation = "source-over";
      }
      g.restore();
    }
    function blocked(x, y) {
      if (y >= STOP) return !waterAt(x, y);
      var b = Math.floor(-y / BH), bs = [b - 1, b, b + 1];
      for (var i = 0; i < 3; i++) if (bs[i] >= 0) { var o = band(bs[i]); for (var j = 0; j < o.length; j++) { var dx = (x - o[j].x) / (o[j].w * 0.44 + 14), dy = (y - o[j].y) / (o[j].h * 0.4 + 10); if (dx * dx + dy * dy < 1) return true; } }
      return false;
    }
    var clock = 0, SPAN = W + 88, KMAX = 6;
    function segOf(y) { /* maior trecho de água livre na linha y (considera o desalinho vertical) */
      var best = null, a0 = null, x, f;
      for (x = 0; x <= W; x += 6) {
        f = !(blocked(x, y) || blocked(x, y - 18) || blocked(x, y + 18));
        if (f && a0 === null) a0 = x;
        if ((!f || x + 6 > W) && a0 !== null) { var b0 = f ? x : x - 6; if (!best || b0 - a0 > best[1] - best[0]) best = [a0, b0]; a0 = null; }
      }
      return best || [W / 2 - 30, W / 2 + 30];
    }
    function cntOf(inf) { /* nunca mais folhas do que cabem sem se encostar: espaço mínimo = folha grande (+35%) */
      var n = inf.fix || (inf.mode === "wrap" ? P.dens : Math.max((inf.b - inf.a) > 90 ? 2 : 1, Math.min(P.dens, Math.round(P.dens * (inf.b - inf.a) / W))));
      var room = inf.mode === "wrap" ? SPAN : inf.b - inf.a, minSp = 92 * P.folha / 100;
      return Math.max(1, Math.min(n, Math.floor(room / minSp)));
    }
    function row(r) {
      while (rows.length <= r) {
        var n = rows.length, R = rng(seed * 31 + n * 977), items = [], rj = R() * 2 - 1, u = R(), dir = n % 2 ? 1 : -1, spd = 0.8 + R() * 0.4, inf = { mode: "wrap", a: 0, b: W, fix: 0 };
        if (n === 0) items.push({ x: SLEFT + 97.6 * CELL, y: 0, type: "start", st: "idle", t: 0, v: 0, r: 0 });
        else {
          var stone = false;
          if (stone) { var sx = W / 2 + (R() - .5) * 120; for (var tr = 0; tr < 12 && blocked(sx, -n * ROWH); tr++) sx = 40 + R() * (W - 80); items.push({ x: sx, y: -n * ROWH, type: "stone", st: "idle", t: 0, v: 0, r: n }); }
          else {
            var sg = segOf(-n * ROWH); if (n <= 3) inf.fix = [0, 1, 2, 1][n];
            if (sg[1] - sg[0] < W - 12 || n <= 3) { inf.mode = "pp"; inf.a = sg[0] + 22; inf.b = Math.max(inf.a + 60, sg[1] - 22); }
            for (var k = 0; k < KMAX; k++) items.push({ mv: 1, row: inf, k: k, u: u, rj: rj, pj: R() * 2 - 1, jx: R() * 2 - 1, z: R() * 2 - 1, dir: dir, spd: spd, x: 0, y: -n * ROWH, type: k > 0 && R() * 100 < P.falsas ? "fake" : "real", st: "idle", t: 0, v: Math.floor(R() * 8), r: n });
          }
        }
        rows.push({ items: items });
      }
      return rows[r];
    }
    function tri(v) { v = ((v % 1) + 1) % 1; return Math.abs(v * 2 - 1); }
    function place(p) { /* posição de uma folha que desliza, em função do relógio */
      var inf = p.row, n = cntOf(inf); p.y = -p.r * ROWH + Math.max(-(ROWH - 50) / 2, Math.min((ROWH - 50) / 2, P.desal * (p.rj * 0.8 + p.pj * 0.2))); /* fileiras vizinhas nunca chegam a se encostar */
      if (inf.mode === "pp") { /* desliza dentro do trecho livre; perto da terra afunda e renasce do outro lado */
        var len = inf.b - inf.a, v = ((p.k + p.u * 0.5) / n * len + p.dir * P.vel * p.spd * clock) % len; if (v < 0) v += len;
        p.x = inf.a + v; var Z = Math.min(40, len / 3), dist = Math.min(v, len - v); p.dp = dist >= Z ? 1 : dist / Z;
      } else {
        var sp = SPAN / n, jam = Math.max(0, Math.min(0.1 * sp, (sp - 92 * P.folha / 100) / 2)); /* o desvio nunca aproxima duas vizinhas abaixo do espaço mínimo */ var x0 = -44 + SPAN * ((p.k + p.u) / n) + p.jx * jam;
        var x = x0 + p.dir * P.vel * p.spd * clock; x = ((x % SPAN) + SPAN) % SPAN; p.x = x - 44;
        var dd = 1; for (var d = 0; d <= 48; d += 12) if (blocked(p.x - d, p.y) || blocked(p.x + d, p.y)) { dd = d / 48; break; } p.dp = dd;
      }
      p.hid = p.dp < 0.5;
    }
    function padsNear(y0, y1) { /* mundo: y0 < y1 */
      var out = [], r0 = Math.max(0, Math.floor(-y1 / ROWH) - 1), r1 = Math.ceil(-y0 / ROWH) + 1;
      for (var r = r0; r <= r1; r++) row(r).items.forEach(function (p) { if (p.mv) { if (p.k >= cntOf(p.row)) return; place(p); } out.push(p); });
      for (var bb2 = Math.max(0, Math.floor(-y1 / BH) - 1); bb2 <= Math.floor(-y0 / BH) + 1; bb2++) band(bb2).forEach(function (o) { if (o.pad && o.pad.y >= y0 - 40 && o.pad.y <= y1 + 40) out.push(o.pad); }); /* a ilha é zona segura: dá para pousar nela */
      return out;
    }

    /* ---------- estado ---------- */
    function S_isOver() { return false; }
    var pig, cam, cam0 = 0, fx, climbed, pop, fallT, idleT = 0, fly = null;
    var VIDAS = 5, lives = VIDAS, ck = null, lifeFx = 0; /* 5 vidas (as 5 barras: verde, verde menor, laranja, laranja menor, vermelho): cair na água tira um pedaço da barra e o sapo volta ao último ponto salvo (ilha / pedra) */
    function reset() {
      INV = false; flipFx = null; idleT = 0; fly = null; clock = 0; rows = []; seed = (Math.random() * 1e9) | 0; var s0 = row(0).items[0];
      pig = { face: -1, x: s0.x, y: s0.y, on: s0, st: "idle", t: 0, from: null, to: null, sq: 0 };
      cam = s0.y - FRY; cam0 = cam; fx = []; climbed = 0; pop = 0; fallT = 0; lives = VIDAS; ck = s0; lifeFx = 0; todStart = Math.floor(Math.random() * 4); folhasN = 0; envPasso(true);
    }
    reset();
    function ripple(x, y, big) { fx.push({ k: "r", x: x, y: y, t: 0, big: big }); }
    function jumpTo(p) {
      var ddx = p.x - pig.x; if (ddx > 3) pig.face = 1; else if (ddx < -3) pig.face = -1;
      pig.st = "jump"; pig.t = 0; pig.from = { x: pig.x, y: pig.y }; pig.to = p;
      if (pig.on && pig.on.type === "stone") ripple(pig.on.x, pig.on.y + 6, 0);
      pig.on = null;
    }
    function fall() {
      if (pig.st !== "fall") { jingle(); litEpoch++; }
      pig.st = "fall"; pig.t = 0; fallT = 0; ripple(pig.x, pig.y + 4, 1);
      for (var k = 0; k < 8; k++) fx.push({ k: "d", x: pig.x, y: pig.y, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 90, t: 0 });
    }
    function voltarAoPonto() { /* perdeu uma vida: volta ao último ponto salvo (a câmera desliza de volta sozinha) */
      pig.st = "idle"; pig.on = ck; pig.x = ck.x; pig.y = ck.y; pig.hq = []; pig.from = null; pig.to = null; pig.t = 0; pig.sq = 0.2; fallT = 0; pop = ck.type === "stone" ? 1.2 : 0; ripple(ck.x, ck.y + 6, 1);
    }
    function land(p) {
      if (p.st === "gone" || p.st === "sink") { pig.x = p.x; pig.y = p.y; fall(); return; }
      pig.st = "idle"; pig.on = p; pig.x = p.x; pig.y = p.y; pig.sq = 0.18; if (p.type !== "start") ripple(p.x, p.y + 6, 0); else pig.hw = 0.07;
      if (p.type === "real" || p.type === "fake") p.lit = litEpoch; /* folha pisada fica acesa à noite */
      if ((p.type === "real" || p.type === "fake") && !p.cnt) { p.cnt = 1; folhasN++; api.addScore(1); } /* conta 1 por folha pisada (uma vez só); pular por cima e ilhas não contam */
      if (p.type === "stone") { pop = 1.2; ripple(p.x, p.y + 6, 1); }
      if (p.type === "stone" || p.type === "start") ck = p; /* ponto salvo */
      if (p.type === "fake") { p.st = "wob"; p.t = 0; p.qk = 1 - Math.random() * P.quedaVar / 100; } /* cada folha falsa tem seu tempo: algumas afundam mais rápido */
    }

    function flipWorld() { /* passa da cena normal para a invertida (e de volta): o espelho é perfeito, então a tela continua igual */
      var sy = INV ? H - (pig.y - cam) : pig.y - cam;
      INV = !INV; pig.y = 2 * SEAM - pig.y; pig.on = { x: pig.x, y: pig.y, type: "start", st: "idle", t: 0, v: 0, r: 0 }; pig.hq = []; ck = pig.on;
      cam = pig.y - (INV ? H - sy : sy); fx = []; fly = null; idleT = 0; secFlash = 0;
    }
    Studio._dbg = { vidas: function () { return { lives: lives, ck: ck && ck.type, st: pig.st, y: Math.round(pig.y), cam: Math.round(cam) }; }, fishDy: function () { var o = []; for (var fb = 1; fb < 14; fb++) { var fi = fishOf(fb); if (fi && fi.dy !== undefined) o.push(Math.round(fi.dy)); } return o; }, fishStat: function () { var n = 0, bl = 0; for (var fb = 1; fb < 40; fb++) { var fi = fishOf(fb); if (!fi) continue; fishCum(fi, 0); for (var k = 0; k < 8; k++) fishSlot(fi, k).forEach(function (j) { n++; if (jBlocked(fi, j, k * fi.S + j.o - fi.t0)) bl++; }); } return [n, bl]; }, reseed: function () { reset(); }, duckPadsDbg: function (y, dw) { return duckPads({ y: y }, dw || 0); }, lagoonInfo: function () { return JSON.stringify({ SLEFT: SLEFT, STOP: STOP, CELL: CELL, W: W, H: H, ROWH: ROWH, BH: BH, SBOT: SBOT, SEAM: SEAM }); }, duckInfo: function () { return JSON.stringify(Object.keys(ducks).map(function (k) { var d = ducks[k]; return [k, d && Math.round(d.x), d && Math.round(d.y), d && d.gap !== undefined ? Math.round(d.gap) : null, d && d.gl !== undefined ? Math.round(d.gl) : null]; if (d && d.gl !== undefined) d.gap = undefined; })) + " BH=" + BH + " pm=" + P.patoMais; }, flip: function () { flipWorld(); }, isl: function () { var r = []; for (var bb = 0; bb < 40; bb++) band(bb).forEach(function (o) { r.push([Math.round(o.x), Math.round(o.y), o.k]); }); return r; }, fall: function () { pig.st = "fall"; pig.t = 0; fallT = 0; }, secret: function () { SECRET = true; }, inv: function () { return INV; }, pig: function () { return pig; }, flies: function () { return flies; }, padsNear: padsNear, cam: function () { return cam; }, goto: function (p) { land(p); },  setClock: function (t) { clock = t; }, row: row, reachProbe: function (alc) { var ok = 0, N = 12, last = 0; for (var t = 0; t < N; t++) { clock = t * 5.7; var all = []; for (var n = 0; n <= 60; n++) row(n).items.forEach(function (p) { if (p.mv) { if (p.k >= cntOf(p.row)) return; place(p); if (p.hid || (p.type === "fake" && 0)) return; } all.push(p); }); var seen = [all[0]], q = [all[0]], mx = 0; while (q.length) { var c = q.pop(); mx = Math.max(mx, c.r); all.forEach(function (o) { if (seen.indexOf(o) < 0 && Math.hypot(o.x - c.x, o.y - c.y) <= alc) { seen.push(o); q.push(o); } }); } if (mx >= 60) ok++; last += mx; } return [ok, N, last / N]; }, pig: function () { return pig; }, cam: function () { return cam; }, pads: function () { return padsNear(cam - 40, cam + H + 40); } };
    return {
      drone: function (d) { if (!pig) return; cam += d; if (cam > cam0 + 40) cam = cam0 + 40; }, /* vista de drone do estúdio: com o jogo pausado, rola a câmera para ver o cenário lá em cima */
      droneGo: function () { /* ao sair do drone: o sapo vai para a folha / pedra mais próxima do ponto onde a câmera está e o jogo continua dali */
        if (!pig || S_isOver()) return; var ty = cam + FRY, c = padsNear(ty - 150, ty + 70).filter(function (p) { return p.type !== "fake" && p.st !== "sink" && p.st !== "gone" && !p.hid; });
        if (!c.length) return; c.sort(function (a, b) { return (Math.abs(a.y - ty) + Math.abs(a.x - W / 2) * 0.35) - (Math.abs(b.y - ty) + Math.abs(b.x - W / 2) * 0.35); });
        var p = c[0]; pig.st = "idle"; pig.on = p; pig.x = p.x; pig.y = p.y; pig.hq = []; pig.from = null; pig.to = null; pig.t = 0; fallT = 0; ck = p; if (p.r > climbed) climbed = p.r;
      },
      destroy: function () { try { if (AMB.src) AMB.src.stop(); if (AMB.ctx) AMB.ctx.close(); if (AMB.el) AMB.el.pause(); } catch (_) {} AMB.on = false; AMB.ctx = AMB.g = AMB.src = AMB.el = null; }, decFoot: true, decInline: true, scrollY: function () { return cam - cam0 - DYW; }, objBoxes: function () { /* caixas dos objetos do cenário que o estúdio deixa pegar e arrastar na tela */
        var out = []; if (INV) return out;
        if (ARV.complete && ARV.naturalWidth) { var aw = Math.round(ARV.naturalWidth * P.arvT), ah = Math.round(ARV.naturalHeight * P.arvT); out.push({ nome: "Árvore", x: Math.round(P.arvX - aw / 2), y: Math.round(P.arvY - REF - cam), w: aw, h: ah, kx: "arvX", ky: "arvY" }); }
        if (TRONCO.complete && TRONCO.naturalWidth) { var tw = Math.round(TRONCO.naturalWidth * P.troncoT), th = Math.round(TRONCO.naturalHeight * P.troncoT); out.push({ nome: "Tronco e sombra", x: Math.round(P.troncoX - tw / 2), y: Math.round(P.troncoY - REF - cam - th / 2), w: tw, h: th, kx: "troncoX", ky: "troncoY" }); }
        for (var bb = Math.floor(-(cam + H + 80) / BH); bb <= Math.floor(-(cam - 80) / BH); bb++) if (bb >= 0) band(bb).forEach(function (o) { var ix = Math.round(o.x - o.w / 2), iy = Math.round(o.y - cam - o.h / 2); if (iy < H && iy + o.h > 0) out.push({ nome: "Ilhas e sombra das ilhas", x: ix, y: iy, w: o.w, h: o.h }); }); /* ilhas: dá para selecionar (abre os ajustes), mas elas nascem sozinhas, então não arrastam */
        for (var rk = 0; rk < ROCHAS.length * 2; rk++) { var rg = rochaGeom(rk >> 1, rk & 1); if (rg && P.rochas > 0 && rg.y < H && rg.y + rg.h > 0) out.push({ nome: "Pedras do fundo e sombra", id: "pedra" + (rk >> 1), rotulo: "Pedra " + ((rk >> 1) + 1), x: rg.x, y: rg.y, w: rg.w, h: rg.h, kx: "rochaX" + (rk >> 1), ky: "rochaY" + (rk >> 1), foco: ["rochaX" + (rk >> 1), "rochaY" + (rk >> 1), "rochas", "rochaT", "rochaSb", "rochaSbL", "rochaSbA", "rochaSbX", "rochaSbY"] }); }
        for (var ak = 0; ak < ALGAS.length * 2; ak++) { var ag = algaGeom(ak >> 1, ak & 1); if (ag && P.algas > 0 && ag.y < H && ag.y + ag.h > 0 && algaNaAgua(ag)) { var an = ak >> 1; out.push({ nome: "Algas e sombra", id: "alga" + an, rotulo: "Alga " + (an + 1), x: ag.x, y: ag.y, w: ag.w, h: ag.h, kx: "algaX" + an, ky: "algaY" + an, foco: ["algaE" + an, "algaX" + an, "algaY" + an, "algaSdO" + an, "algaSdL" + an, "algaSdX" + an, "algaSdY" + an] }); } }
        var iby = Math.round(STOP - cam) + ILY * CELL; if (iby < H && iby + ILH * CELL > 0) out.push({ nome: "Ilha de começo e sombra", x: SLEFT + ILX * CELL, y: iby, w: ILW * CELL, h: ILH * CELL }); /* ilha da lagoa inicial: seleciona e abre os ajustes da sombra e das ondas */
        return out; }, decHide: function () { return INV; }, /* imagens do estúdio andam junto com o cenário */
      readyDown: function (sx, sy) {
        if (intro) { var n0 = performance.now(); if (tp === 0) { tp = 1; tT = tT1 = n0; } else if (tp === 1 && n0 - tT1 > TDUR) { tp = 1.5; tT = n0; som("comecar"); } else if (tp === 2) { tp = 3; tT = n0; som("escolher"); } return true; } /* abertura: toque pula pro título · INSERT COIN · PRESS START · escolha do sapo */ /* tela de escolha do sapo: tocar num cartão escolhe; tocar no botão aperta (começa ao soltar); tocar fora começa o jogo */
        var bb = btnBox(); if (sx >= bb.x - 8 && sx <= bb.x + bb.w + 8 && sy >= bb.y - 8 && sy <= bb.y + bb.h + 8) { btnDown = true; return true; }
        for (var i = 0; i < 3; i++) { var b = pickBox(i); if (sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h) { som(skin === SKINS[i].k ? "mesmo" : "escolher"); skin = SKINS[i].k; applyHud(); try { localStorage.setItem("st_skin_vitoria-regia", skin); } catch (_) {} return true; } }
        return false;
      },
      drawReady: function (g) {
        if (intro) {
          var V = vid(); V = vidTroca(); g.imageSmoothingEnabled = false;
          if (V.readyState >= 2) { if (V.paused && !V.ended && (V.currentTime || 0) < (V.duration || 20) - 0.1) { var pp = V.play(); if (pp && pp.catch) pp.catch(function () {}); } var ar = W / H, vw, vh, vy; if (EY) { vw = Math.min(400, 712 * ar); vh = vw / ar; vy = Math.max(0, Math.min(712 - vh, 344 - vh / 2)); } else { vw = ar < 400 / 388 ? 388 * ar : 400; vh = ar < 400 / 388 ? 388 : 400 / ar; vy = 150 + (388 - vh) / 2; } g.drawImage(V, (400 - vw) / 2, vy, vw, vh, 0, 0, W, H); if (!VSN || VSN.width !== W || VSN.height !== H) { VSN = document.createElement("canvas"); VSN.width = W; VSN.height = H; } VSN.getContext("2d").drawImage(V, (400 - vw) / 2, vy, vw, vh, 0, 0, W, H); /* retrato do último quadro bom */ /* tela alta: mostra mais do vídeo (sapinhos mais afastados), sempre proporcional */ /* preenche a tela sem esticar: mantém a proporção e corta o que sobra */ } else if (VSN) { g.drawImage(VSN, 0, 0); /* vídeo ainda não pronto (volta do loop, aba em 2º plano): mostra o último quadro em vez de piscar */ } else { g.fillStyle = "#2BA79F"; g.fillRect(0, 0, W, H); }
          var nw = performance.now(); if (!introT0) introT0 = nw; if (tp === 0 && nw - introT0 > 3200) { tp = 1; tT = tT1 = nw; } /* depois de ~3 s de lagoa o título entra sozinho */
          drawTitulo(g, nw);
          return;
        }
        g.fillStyle = "rgba(255,248,232,.82)"; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = false;
        var d1 = pkD()[0]; api.textC(g, "PULO DO", W / 2, 26 + d1, 3, "#102532", "#F6B003"); api.textC(g, "SAPO", W / 2, 56 + d1, 5, "#102532", "#F6B003");
        api.textC(g, "ESCOLHA SEU SAPO", W / 2, 106 + pkD()[1], 1.6, "#102532");
        SKINS.forEach(function (sk, i) {
          var b = pickBox(i), on = sk.k === skin;
          var MOL = on && api.img("assets/selecao/moldura-" + sk.k + ".png");
          if (MOL && MOL.complete && MOL.naturalWidth) { /* escolhido: cartão cresce 4 px pra cada lado e ganha a moldura em pixel (verde/azul/laranja conforme o sapo) */
            var gx = b.x - 4, gy = b.y - 4, gw = b.w + 8, gh = b.h + 8, cu = Math.max(1, Math.round(P.molduraT || 4)), cc = 6, cw = cc * cu, mid = 11;
            g.fillStyle = "#FFFFFF"; g.fillRect(gx + cw / 2, gy + cw / 2, gw - cw, gh - cw);
            g.drawImage(MOL, 0, 0, cc, cc, gx, gy, cw, cw); g.drawImage(MOL, 22 - cc, 0, cc, cc, gx + gw - cw, gy, cw, cw);
            g.drawImage(MOL, 0, 22 - cc, cc, cc, gx, gy + gh - cw, cw, cw); g.drawImage(MOL, 22 - cc, 22 - cc, cc, cc, gx + gw - cw, gy + gh - cw, cw, cw);
            g.drawImage(MOL, mid, 0, 1, cc, gx + cw, gy, gw - 2 * cw, cw); g.drawImage(MOL, mid, 22 - cc, 1, cc, gx + cw, gy + gh - cw, gw - 2 * cw, cw);
            g.drawImage(MOL, 0, mid, cc, 1, gx, gy + cw, cw, gh - 2 * cw); g.drawImage(MOL, 22 - cc, mid, cc, 1, gx + gw - cw, gy + cw, cw, gh - 2 * cw);
          } else {
            g.fillStyle = on ? "#FFFFFF" : "rgba(255,255,255,.5)"; g.fillRect(b.x, b.y, b.w, b.h);
            g.fillStyle = on ? "#F6B003" : "rgba(16,37,50,.25)"; var t = on ? 4 : 2; g.fillRect(b.x, b.y, b.w, t); g.fillRect(b.x, b.y + b.h - t, b.w, t); g.fillRect(b.x, b.y, t, b.h); g.fillRect(b.x + b.w - t, b.y, t, b.h);
          }
          var a = (Studio.assets || []).filter(function (x) { return x.id === (sk.k === "verde" ? "sapo-2" : "sapo-2-" + sk.k); })[0], im = a && api.img(a.src);
          if (im && im.complete && im.naturalWidth) {
            var sc = on ? 3 : 2.6, dw = Math.round(a.w * sc), dh = Math.round(a.h * sc), fx0 = Math.round(b.x + b.w / 2 - dw / 2), fy0 = Math.round(b.y + 54 - dh / 2 - (on ? 3 : 0)), scx = b.x + b.w / 2, scy = fy0 + dh - 2, sal = Math.min(2.5, P.sombra / 100 * 2.5);
            for (var sl = 0; sl < 2; sl++) { var srx = Math.round(dw * (sl ? 0.3 : 0.46)), sry = Math.round(dw * (sl ? 0.07 : 0.11)); g.fillStyle = "rgba(8,36,64," + (sl ? 0.16 : 0.13) * sal + ")"; for (var sdy = -sry; sdy < sry; sdy += 2) { var shw = srx * Math.sqrt(1 - Math.pow((sdy + 1) / sry, 2)); g.fillRect(Math.round((scx - shw) / 2) * 2, Math.round((scy + sdy) / 2) * 2, Math.max(2, Math.round(shw) * 2), 2); } }
            g.drawImage(im, fx0, fy0, dw, dh);
          }
          api.textC(g, sk.nome, b.x + b.w / 2, b.y + 100, 1.6, on ? "#102532" : "rgba(16,37,50,.6)");
        });
        var BT = api.img("assets/cenario/botao-start.png"), BB = btnBox();
        if (BT && BT.complete && BT.naturalWidth) g.drawImage(BT, (btnDown ? 2 : 0) * 62, 0, 62, 29, BB.x, BB.y, BB.w, BB.h); /* botão START parado (2 px por célula, 58 px de altura); afunda ao apertar */
        else api.textC(g, "TOQUE PARA JOGAR", W / 2, 292, 2, "#102532");
      },
      overImg: overImg,
      readyUp: function (sx, sy) { var was = btnDown, bb = btnBox(); btnDown = false; var ok = was && sx >= bb.x - 8 && sx <= bb.x + bb.w + 8 && sy >= bb.y - 8 && sy <= bb.y + bb.h + 8; return ok; },
      reset: function () { reset(); ambIniciar(); }, /* o som da água entra baixinho só quando a fase começa (depois do START) */
      onDown: function (sx, sy) {
        if (pig.st !== "idle" || flipFx) return;
        var wx = sx, wy = (INV ? H - sy : sy) + cam, best = null, bd = 60;
        pig.hq = [];
        if (pig.on && pig.on.type === "start" && wy >= STOP && !waterAt(wx, wy)) { /* na terra: o sapo vai saltando até onde você tocou */
          var near = false; padsNear(wy - 30, wy + 30).forEach(function (p) { if (p.type !== "start" && !p.hid && Math.hypot(p.x - wx, p.y - wy) < 26) near = true; });
          if (!near) {
            var tx = Math.max(16, Math.min(W - 16, wx)), ty = wy, dx = tx - pig.x, dy = ty - pig.y, dd = Math.hypot(dx, dy) || 1, GAPMAX = 110;
            var pts = [], lastT = 0, lastOk = 0, gapStart = -1, bad = false;
            for (var st2 = 4; st2 <= dd && !bad; st2 += 4) { /* anda pela terra; atravessa um vão curto de água/pedra pulando até a próxima terra */
              var qx = pig.x + dx / dd * st2, qy = pig.y + dy / dd * st2;
              if (walkable(qx, qy)) {
                if (gapStart >= 0) { if (st2 - gapStart <= GAPMAX) { pts.push({ x: qx, y: qy }); lastT = st2; lastOk = st2; } else bad = true; gapStart = -1; }
                else { lastOk = st2; if (st2 - lastT >= P.salto) { pts.push({ x: qx, y: qy }); lastT = st2; } }
              } else if (gapStart < 0) gapStart = st2 - 4;
            }
            if (gapStart >= 0 && !bad) { /* terminou no vão: fica na última terra */ }
            if (lastOk > lastT + 8) pts.push({ x: pig.x + dx / dd * lastOk, y: pig.y + dy / dd * lastOk });
            if (!SECRET) { /* segredo: com a mosquinha por perto, 5 toques seguidos logo abaixo do sapo, cada um dando um único pulinho */
              var secOk = (secN > 0 || !!fly) && wy - pig.y > 6 && Math.abs(wx - pig.x) <= 48 && pts.length === 1;
              if (secOk) { secN++; if (secN >= 5) { SECRET = true; secN = 0; secFlash = 2.2; ripple(pig.x, pig.y + 6, 1); } } else secN = 0;
            }
            if (pts.length) {
              pts = pts.map(function (q) { return { x: q.x, y: q.y, type: "start", st: "idle", t: 0, v: 0, r: 0 }; });
              pig.hq = pts; pig.hw = 0; jumpTo(pig.hq.shift());
            }
            return;
          }
        }
        padsNear(wy - 90, wy + 90).forEach(function (p) {
          if (p === pig.on || p.type === "start" || p.st === "gone" || p.st === "sink" || p.hid || p.x < 6 || p.x > W - 6) return;
          var spr = p.type === "fake" ? FAKES[p.v] : PADS[p.v] || { width: 60, height: 44 }; /* só vale tocar em cima da folha (mais uma folga pequena) */
          var sc = p.type === "stone" ? 1 : SC * P.folha / 100 * (p.z != null ? 1 + p.z * P.folhaVar / 100 : 1), tl2 = P.toqueTol + (p.type === "stone" ? P.toqueIlha : 0), rx = spr.width * sc / 2 + tl2, ry = spr.height * sc / 2 + tl2, ex = (p.x - wx) / rx, ey = (p.y - wy) / ry;
          if (ex * ex + ey * ey > 1) return;
          var d = Math.hypot((p.x - wx) * 0.8, (p.y - wy) * 1.3); if (d < bd) { bd = d; best = p; }
        });
        if (best && Math.hypot(best.x - pig.x, best.y - pig.y) <= P.alcance) jumpTo(best);
      },
      update: function (dt) {
        ambAtualizar();
        clock += dt;
        /* mosquinha: parado na terra sem tocar, o sapo pega uma com a língua */
        var onLand = pig.st === "idle" && pig.on && (pig.on.type === "start" || pig.on.type === "stone");
        if (!onLand || P.mosca <= 0) { idleT = 0; fly = null; }
        else if (!fly) { idleT += dt; if (idleT > P.mosca) fly = { t: 0 }; }
        else { fly.t += dt; if (fly.t > 6) { fly = null; idleT = 0; } }
        if (pig.on && pig.st === "idle") { pig.x = pig.on.x; if (pig.on.mv && (pig.x < 6 || pig.x > W - 6 || pig.on.hid)) { pig.on = null; fall(); } }
        /* câmera */
        cam += ((pig.y - FRY) - cam) * Math.min(1, 5 * dt);
        padsNear(cam - 40, cam + H + 40).forEach(function (p) {
          if (p.st === "wob") { p.t += dt; if (p.t > P.queda / 100 * (p.qk || 1)) { p.st = "sink"; p.t = 0; ripple(p.x, p.y + 6, 0); } }
          else if (p.st === "sink") { p.t += dt; if (pig.on === p && p.t > 0.12 && pig.st === "idle") { pig.on = null; fall(); } if (p.t > 0.5) { p.st = "gone"; p.t = 0; } }
          else if (p.st === "gone" && p.mv) { p.t += dt; if (p.t > 0.8) { var Rn = Math.random; p.u = Rn(); p.jx = Rn() * 2 - 1; p.z = Rn() * 2 - 1; p.pj = Rn() * 2 - 1; p.v = Math.floor(Rn() * 8); p.type = p.k > 0 && Rn() * 100 < P.falsas ? "fake" : "real"; p.st = "idle"; p.t = 0; p.born = clock; } }
        });
        updateFlies(dt, cam);
        if (pig.st === "idle" && pig.hq && pig.hq.length) { pig.hw -= dt; if (pig.hw <= 0) jumpTo(pig.hq.shift()); }
        if (pig.sq > 0) pig.sq = Math.max(0, pig.sq - dt * 0.9);
        if (pig.st === "jump") {
          var T = (0.2 + Math.hypot(pig.to.x - pig.from.x, pig.to.y - pig.from.y) / 520) * 100 / P.pulo; pig.t += dt; var u = Math.min(1, pig.t / T);
          pig.x = pig.from.x + (pig.to.x - pig.from.x) * u; pig.y = pig.from.y + (pig.to.y - pig.from.y) * u;
          if (u >= 1) land(pig.to);
        } else if (pig.st === "fall") {
          fallT += dt; if (fallT > 0.7) { lives--; lifeFx = 1.4; if (lives <= 0) { tocar("sfx-game-over"); api.gameOver(); return; } voltarAoPonto(); }
        }
        if (!flipFx && SECRET && pig.st === "idle" && pig.on && pig.on.type === "start" && pig.y > SEAM + 6) flipFx = { t: 0, did: false };
        if (flipFx) { flipFx.t += dt; if (!flipFx.did && flipFx.t >= 0.55) { flipWorld(); flipFx.did = true; } if (flipFx.t >= 1.5) flipFx = null; }
        if (pop > 0) pop -= dt;
        fx.forEach(function (f) { f.t += dt; if (f.k === "d") { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; } });
        fx = fx.filter(function (f) { return f.t < (f.k === "r" ? 0.9 : 0.6); });
      },
      draw: function (g) {
        ambAtualizar();
        g.imageSmoothingEnabled = false;
        var gr = g.createLinearGradient(0, 0, 0, H); var wa = P.agua / 100; function lm(a, b) { return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * wa); }) + ")"; } var dA = api.delta("Água"); function sh(a) { return [a[0] + dA[0], a[1] + dA[1], a[2] + dA[2]].map(function (v) { return Math.max(0, Math.min(255, v)); }); } gr.addColorStop(0, lm(sh([57, 138, 178]), sh([31, 196, 216]))); gr.addColorStop(1, lm(sh([67, 147, 184]), sh([39, 214, 190])));
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        if (INV) { g.save(); g.translate(0, H); g.scale(1, -1); } /* fase invertida */
        var oy = -((cam * 0.9) % 160 + 160) % 160;
        if (rioOn()) rioWater(g, cam); else
        for (var yy = oy - 160; yy < H; yy += 160) for (var xx = 0; xx < W; xx += 160) g.drawImage(TILE, xx, yy);
        /* ondulações */
        fx.forEach(function (f) { if (f.k !== "r") return; var u = f.t / 0.9, rr = (f.big ? 46 : 28) * u + 6; g.strokeStyle = "rgba(255,255,255," + (0.7 * (1 - u)) + ")"; g.lineWidth = 2; g.beginPath(); g.ellipse(f.x, f.y - cam, rr, rr * 0.45, 0, 0, 7); g.stroke(); });
        /* cena inicial */
        if (INV) splitScene();
        if (SEAM - cam > 0) { ondLagoa(g, cam, "m", P.margemOnda, P.margemD, P.margemC); ondLagoa(g, cam, "i", P.lagIlhaOnda, P.lagIlhaD, P.lagIlhaC); } /* ondinhas na encosta da lagoa e em volta da ilha de começo, por baixo da cena */
        if (SEAM - cam > 0 && SCENE.ready !== false) {
          if (INV && SCENE2.ready !== false && ILAGOA.ready !== false) { /* fase invertida: lagoa virada, mas a ilha fica em pé */
            g.drawImage(SCENE2, 0, 0, SW, SEAMC, SLEFT, Math.round(STOP - cam), SW * CELL, SEAMC * CELL);
            var idx = SLEFT + ILX * CELL, idy = Math.round(STOP - cam) + ILY * CELL; g.save(); g.translate(0, 2 * idy + ILH * CELL); g.scale(1, -1); islShadow(g, { w: ILW * CELL, h: ILH * CELL }, idx, idy, "iniSomb"); g.drawImage(ILAGOA, idx, idy, ILW * CELL, ILH * CELL); g.restore();
          } else { islShadow(g, { w: ILW * CELL, h: ILH * CELL }, SLEFT + ILX * CELL, Math.round(STOP - cam) + ILY * CELL, "iniSomb"); g.drawImage(SCENE, 0, 0, SW, SEAMC, SLEFT, Math.round(STOP - cam), SW * CELL, SEAMC * CELL); }
        }
        /* segredo: a mesma cena virada de cabeça para baixo logo abaixo (a grama continua, lago invertido embaixo) */
        if (SEAM - cam < H && SCENE.ready !== false) { g.save(); g.translate(SLEFT, Math.round(SEAM - cam) + SEAMC * CELL); g.scale(1, -1); if (INV && SCENE2.ready !== false && ILAGOA.ready !== false) { g.drawImage(SCENE2, 0, 0, SW, SEAMC, 0, 0, SW * CELL, SEAMC * CELL); islShadow(g, { w: ILW * CELL, h: ILH * CELL }, ILX * CELL, ILY * CELL, "iniSomb"); g.drawImage(ILAGOA, ILX * CELL, ILY * CELL, ILW * CELL, ILH * CELL); } else { islShadow(g, { w: ILW * CELL, h: ILH * CELL }, ILX * CELL, ILY * CELL, "iniSomb"); g.drawImage(SCENE, 0, 0, SW, SEAMC, 0, 0, SW * CELL, SEAMC * CELL); } g.restore(); } /* na fase invertida as duas metades usam a mesma imagem (sem tom diferente na emenda) */
        /* tronco na grama (cena inicial) */
        if (TRONCO.complete && TRONCO.naturalWidth) { var tw = Math.round(TRONCO.naturalWidth * P.troncoT), th = Math.round(TRONCO.naturalHeight * P.troncoT), ty = Math.round(P.troncoY - REF - cam - th / 2); if (ty < H && ty + th > 0) {
          if (INV) { g.save(); g.translate(0, H); g.scale(1, -1); ty = H - (ty + th); } /* tronco fica em pé */
          g.save(); g.translate(P.troncoX, ty + th / 2); g.rotate(P.troncoR * Math.PI / 180); g.translate(-P.troncoX, -(ty + th / 2)); /* tronco inclinado */
          if (P.troncoSomb > 0) { /* mesma sombra pixelada do sapo, um pouco mais escura */
            var tal = Math.min(3, P.troncoSomb / 100), ttm = Math.min(1, P.sombraTom / 100 + 0.2), tcc = ttm < 0.5 ? [8 + 142 * (0.5 - ttm) * 2, 36 + 149 * (0.5 - ttm) * 2, 64 + 141 * (0.5 - ttm) * 2] : [8 * (1 - (ttm - 0.5) * 2), 36 * (1 - (ttm - 0.5) * 2), 64 * (1 - (ttm - 0.5) * 2)], tnL = Math.max(1, Math.round(P.sombraC)), tlx = Math.round(-P.luz / 100 * tw * 0.12 / 2) * 2, trx = Math.max(6, tw * 0.5 * P.troncoSombL / 100), try_ = Math.max(3, th * 0.3 * P.troncoSombA / 100), tcy = ty + th - Math.round(th * 0.06) + P.troncoSombD;
            for (var tl = 0; tl < tnL; tl++) { var tt2 = tnL > 1 ? tl / (tnL - 1) : 0, tcx = P.troncoX + tlx * (1 - 0.2 * tt2), ex = trx * (1 - 0.34 * tt2), ey = try_ * (1 - 0.38 * tt2); g.fillStyle = "rgba(" + Math.round(tcc[0]) + "," + Math.round(tcc[1]) + "," + Math.round(tcc[2]) + "," + Math.min(1, (0.13 + 0.03 * tt2) * 2 / tnL * tal) + ")"; for (var dy = -ey; dy < ey; dy += 2) { var hw = ex * Math.sqrt(1 - Math.pow((dy + 1) / ey, 2)); g.fillRect(Math.round((tcx - hw) / 2) * 2, Math.round((tcy + dy) / 2) * 2, Math.max(2, Math.round(hw)) * 2, 2); } }
          }
          g.drawImage(TRONCO, Math.round(P.troncoX - tw / 2), ty, tw, th);
          g.restore(); if (INV) g.restore();
        } }
        /* árvore: atrás do sapo quando ele está à frente dela; na frente dele quando ele está atrás (ver depois do sapo) */
        var treeFront = INV ? pig.y > treeBase() : pig.y < treeBase(); if (!treeFront) drawTree(g, cam);
        /* peixes nadando (por baixo das folhas) */
        fishPass(g, cam, 1); drawDuck(g, cam); /* patinho: atrás das folhas, mas ele foge delas */
        /* folhas e pedras */
        var litL = [], frogR = null;
        var list = padsNear(cam - 40, cam + H + 40).slice().sort(function (a, b) { return a.y - b.y; });
        list.forEach(function (p) {
          if (p.st === "gone" || p.type === "start" || p.type === "stone" || p.dp === 0) return;
          var sx = p.x, sy = p.y - cam, spr = p.type === "fake" ? FAKES[p.v] : PADS[p.v];
          var sc = SC * P.folha / 100 * (p.z != null ? 1 + p.z * P.folhaVar / 100 : 1), a = 1, off = 0;
          if (p.dp < 1) { var ud = 1 - p.dp; sc *= 1 - ud * 0.4; a *= 1 - ud; sy += ud * 8; }
          if (p.born != null && clock - p.born < 0.4) { var gu = (clock - p.born) / 0.4; sc *= 0.3 + 0.7 * gu; a *= gu; }
          if (p.st === "wob") off = Math.sin(p.t * 60) * 1.5;
          if (p.st === "sink") { var u = p.t / 0.5; sc *= 1 - u * 0.4; a *= 1 - u; sy += u * 8; }
          if (pig.on === p && pig.st === "idle" && p.type !== "stone") sy += 2 + Math.sin(performance.now() / 220);
          if (P.folhaSomb > 0 && a > 0.02) { /* sombra projetada na água, embaixo da folha (mais forte quando a água está escura) */
            var lw = spr.width * sc, lh = spr.height * sc, sdk = Math.max(0, -P.aguaBrilho) / 50 + (P.aguaCor / 100) * 0.25 + ambEscuro(), tal2 = Math.min(3, P.folhaSomb / 100 * (1 + sdk * P.folhaSombAuto / 100)), ttm2 = Math.min(1, P.sombraTom / 100 + 0.2 + sdk * 0.15), tcc2 = ttm2 < 0.5 ? [8 + 142 * (0.5 - ttm2) * 2, 36 + 149 * (0.5 - ttm2) * 2, 64 + 141 * (0.5 - ttm2) * 2] : [8 * (1 - (ttm2 - 0.5) * 2), 36 * (1 - (ttm2 - 0.5) * 2), 64 * (1 - (ttm2 - 0.5) * 2)], nL2 = Math.max(1, Math.round(P.sombraC)), rx2 = Math.max(6, lw * 0.5 * P.folhaSombL / 100), ry2 = Math.max(3, lh * 0.5 * P.folhaSombA / 100), cx2 = sx + P.folhaSombX + off, cy2 = sy + P.folhaSombY;
            for (var tl2 = 0; tl2 < nL2; tl2++) { var tt3 = nL2 > 1 ? tl2 / (nL2 - 1) : 0, ex2 = rx2 * (1 - 0.28 * tt3), ey2 = ry2 * (1 - 0.32 * tt3); g.fillStyle = "rgba(" + Math.round(tcc2[0]) + "," + Math.round(tcc2[1]) + "," + Math.round(tcc2[2]) + "," + (Math.min(1, (0.13 + 0.03 * tt3) * 2 / nL2 * tal2) * a) + ")"; for (var dy2 = -ey2; dy2 < ey2; dy2 += 2) { var hw2 = ex2 * Math.sqrt(1 - Math.pow((dy2 + 1) / ey2, 2)); g.fillRect(Math.round((cx2 - hw2) / 2) * 2, Math.round((INV ? 2 * sy - cy2 : cy2) / 2) * 2 + (INV ? -dy2 : dy2), Math.max(2, Math.round(hw2)) * 2, 2); } }
          }
          if (p.lit && (p.type === "real" || p.type === "fake") && a > 0.02) litL.push({ im: spr, x: Math.round(sx - spr.width * sc / 2 + off), y: Math.round(sy - spr.height * sc / 2), w: spr.width * sc, h: spr.height * sc, a: a, p: p, iy: sy });
          g.globalAlpha = a; if (INV) { g.save(); g.translate(0, 2 * sy); g.scale(1, -1); } g.drawImage(spr, Math.round(sx - spr.width * sc / 2 + off), Math.round(sy - spr.height * sc / 2), spr.width * sc, spr.height * sc); if (INV) g.restore(); g.globalAlpha = 1;
          if (pig.st === "fall" || pig.st === "idle" || pig.st === "jump") { /* pig é desenhado depois */ }
        });
        fishPass(g, cam, 2); drawFlies(g, cam);
        /* ilhas-obstáculo */
        for (var bb = Math.floor(-(cam + H + 80) / BH); bb <= Math.floor(-(cam - 80) / BH); bb++) if (bb >= 0) band(bb).forEach(function (o) { var ix = Math.round(o.x - o.w / 2), iy = Math.round(o.y - cam - o.h / 2); if (iy < H && iy + o.h > 0) if (ISL[o.k].ready !== false) { if (INV) { g.save(); g.translate(0, 2 * iy + o.h); g.scale(1, -1); } islOnda(g, o, ix, iy); islShadow(g, o, ix, iy); g.drawImage(ISL[o.k], ix, iy, o.w, o.h); if (INV) g.restore(); } });
        /* sapo: pixels inteiros, sem esticar */
        var px_ = Math.round(pig.x), py = Math.round(INV ? H - (pig.y - cam) : pig.y - cam), lift = 0, K = P.sapo / 100;
        if (api.decBack) api.decBack(py + 4); /* imagens do estúdio que ficam atrás do sapo (base acima dos pés) */
        if (pig.st === "idle" && pig.on && pig.on.type === "stone") py -= Math.round(P.sapoIlhaY || 0); /* na ilha segura o sapo fica mais alto */
        if (INV) { g.save(); g.translate(0, H); g.scale(1, -1); } /* o sapo fica em pé mesmo na fase invertida */
        var sp0 = api.slot("parado"); var kind = pig.st === "jump" ? "pulando" : pig.st === "fall" ? "caindo" : (pop > 0 && pig.on && pig.on.type === "stone" ? "salvo" : "parado");
        var sp = api.slot(kind) || api.slot("parado"); if (INV) { var spi = (kind === "caindo" && api.slot("invertidaCaindo")) || (kind === "salvo" && api.slot("invertidaSalva")) || (kind === "pulando" && api.slot("invertidaPulo")) || api.slot("invertida"); if (spi) sp = spi; } /* fase invertida: sapo de frente */
        if (pig.st === "jump") { var T = (0.2 + Math.hypot(pig.to.x - pig.from.x, pig.to.y - pig.from.y) / 520) * 100 / P.pulo, u2 = Math.min(1, pig.t / T); lift = Math.round(Math.sin(u2 * Math.PI) * 34 * Math.min(1, 0.4 + Math.hypot(pig.to.x - pig.from.x, pig.to.y - pig.from.y) / 150)); }
        if (P.sombra > 0 && pig.st !== "fall" && sp0 && sp0.w) { /* sombra suave em pixels, encolhe quando o sapo está no ar */
          var sfc = Math.max(0.45, 1 - lift / 70), bw = sp0.w * K * 0.34 * sfc, rx = Math.max(4, bw * P.sombraL / 100), ry = Math.max(2, bw * 0.34 * P.sombraA / 100), al = P.sombra / 100, lx = Math.round(-P.luz / 100 * sp0.w * K * 0.3 / 2) * 2, ld = P.sombraD;
          function pe(cx, cy, rx2, ry2, col) { g.fillStyle = col; for (var dy = -ry2; dy < ry2; dy += 2) { var hw = rx2 * Math.sqrt(1 - Math.pow((dy + 1) / ry2, 2)); var x0 = Math.round((cx - hw) / 2) * 2, w2 = Math.max(2, Math.round(hw)); g.fillRect(x0, Math.round((cy + dy) / 2) * 2, w2 * 2, 2); } }
          var tm = P.sombraTom / 100, cc = tm < 0.5 ? [8 + (150 - 8) * (0.5 - tm) * 2, 36 + (185 - 36) * (0.5 - tm) * 2, 64 + (205 - 64) * (0.5 - tm) * 2] : [8 * (1 - (tm - 0.5) * 2), 36 * (1 - (tm - 0.5) * 2), 64 * (1 - (tm - 0.5) * 2)], nL = Math.max(1, Math.round(P.sombraC));
          for (var li = 0; li < nL; li++) { var tt = nL > 1 ? li / (nL - 1) : 0; pe(px_ + lx * (1 - 0.2 * tt), py + ld, rx * (1 - 0.34 * tt), ry * (1 - 0.38 * tt), "rgba(" + Math.round(cc[0]) + "," + Math.round(cc[1]) + "," + Math.round(cc[2]) + "," + Math.min(1, (0.13 + 0.03 * tt) * 2 / nL * al) + ")"); }
        }
        if (sp && sp.img.complete && sp.img.naturalWidth) {
          var sw = sp.w * K, sh = sp.h * K; { var kf = (P["sapo" + kind.charAt(0).toUpperCase() + kind.slice(1) + (INV ? "Inv" : "Normal")] || 100) / 100; sw *= kf; sh *= kf; } /* tamanho de cada pose, em cada fase */ var bob = pig.sq > 0 ? Math.round(pig.sq * 6) : 0;
          if (pig.st === "fall") { /* afundando: espirra, o sapo desce devagar sob a linha da água, anéis e bolhas sobem */
            var ft = fallT, u = Math.min(1, ft / 0.6), e = u * u * (3 - 2 * u), sk = Math.round(e * sh * 0.8), hop = ft < 0.14 ? -Math.round(Math.sin(ft / 0.14 * Math.PI) * 7) : 0, wq = 1 + 0.12 * Math.sin(Math.min(1, ft / 0.3) * Math.PI);
            g.save(); g.globalAlpha = ft < 0.45 ? 1 : Math.max(0, 1 - (ft - 0.45) / 0.25); g.beginPath(); g.rect(0, 0, W, py + 6); g.clip(); g.drawImage(sp.img, Math.round(px_ - sw * wq / 2), Math.round(py + 4 - sh + sk + hop), Math.round(sw * wq), sh); g.restore();
            for (var rk = 0; rk < 3; rk++) { var ra = ft - rk * 0.12; if (ra <= 0 || ra > 0.6) continue; var rr = ra / 0.6, rxx = (8 + 0.55 * sw) * rr + 6, ryy = rxx * 0.38; g.fillStyle = "rgba(225,247,255," + (0.8 * (1 - rr)).toFixed(2) + ")"; for (var an = 0; an < 6.2832; an += 2 / rxx) g.fillRect(Math.round((px_ + Math.cos(an) * rxx) / 2) * 2, Math.round((py + 4 + Math.sin(an) * ryy) / 2) * 2, 2, 2); }
            if (ft < 0.38) for (var di = 0; di < 8; di++) { var dvx = (di - 3.5) * 17, dvy = -(80 + (di % 3) * 28), dx2 = px_ + dvx * ft, dy2 = py + 3 + dvy * ft + 0.5 * 300 * ft * ft; g.fillStyle = "rgba(255,255,255," + (1 - ft / 0.38).toFixed(2) + ")"; g.fillRect(Math.round(dx2 / 2) * 2, Math.round(dy2 / 2) * 2, 2, 2); }
            for (var bi = 0; bi < 6; bi++) { var ba = ft - 0.14 - bi * 0.06; if (ba <= 0 || ba > 0.5) continue; var bx = px_ + (bi - 2.5) * sw * 0.1 + Math.round(Math.sin(ba * 13 + bi) * 3), by = py + 2 - ba * 56 + Math.round(sh * 0.12), bs = bi % 2 ? 4 : 6; g.fillStyle = "rgba(225,247,255," + (0.9 * (1 - ba / 0.5)).toFixed(2) + ")"; g.fillRect(Math.round(bx / 2) * 2, Math.round(by / 2) * 2, bs, 2); g.fillRect(Math.round(bx / 2) * 2, Math.round(by / 2) * 2 + bs - 2, bs, 2); g.fillRect(Math.round(bx / 2) * 2, Math.round(by / 2) * 2, 2, bs); g.fillRect(Math.round(bx / 2) * 2 + bs - 2, Math.round(by / 2) * 2, 2, bs); }
          }
          else {
            var fdir = pig.st === "jump" ? pig.face : 0, flip = (sp.olha === "esq" && fdir > 0) || (sp.olha === "dir" && fdir < 0);
            if (pig.st === "idle" && pig.on) frogR = { im: sp.img, px: px_, w: sw, h: sh, y: py + 4 - sh - lift + bob, flip: flip, on: pig.on, inv: INV };
            if (flip) { g.save(); g.translate(px_, 0); g.scale(-1, 1); g.drawImage(sp.img, Math.round(-sw / 2), py + 4 - sh - lift + bob, sw, sh); g.restore(); }
            else g.drawImage(sp.img, Math.round(px_ - sw / 2), py + 4 - sh - lift + bob, sw, sh);
          }
        } else api.rect(g, px_ - 16, py - 30 - lift, 32, 30, "#3FA85C");
        if (INV) g.restore();
        if (treeFront) drawTree(g, cam);
        if (fly) { /* mosquinha dando voltas em torno do sapo */
          var ft = fly.t, cxm = pig.x, cym = pig.y - sp0.h * K * 0.5, ang = ft * 2.4 + Math.sin(ft * 0.9) * 1.2, rad = 34 + 12 * Math.sin(ft * 1.7);
          var fxr = Math.round(cxm + Math.cos(ang) * rad * 1.15), fyr = Math.round((INV ? pig.y + sp0.h * K * 0.5 - cam : cym - cam) + Math.sin(ang) * rad * 0.6 + Math.sin(ft * 11) * 2), fl = Math.floor(ft * 24) % 2;
          g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(fxr - 3, fyr - 4 + fl * 2, 3, 2); g.fillRect(fxr + 1, fyr - 4 + fl * 2, 3, 2); g.fillStyle = "#1c2430"; g.fillRect(fxr - 2, fyr - 1, 5, 3);
        }
        /* nuvens passando: presas à tela (não sobem com a câmera), de lado a lado */
        fx.forEach(function (f) { if (f.k === "d") api.rect(g, f.x, f.y - cam, 3, 3, "rgba(255,255,255," + (1 - f.t / 0.6) + ")"); });
        if (INV) g.restore();
        if (api.decFront) api.decFront(g); /* plantas/imagens da frente do sapo: entram antes do tom da noite, como o resto do cenário */
        var litK = Math.max(0, Math.min(1, (ENV.esc - 0.25) / 0.5)) * (P.folhaLuz || 0) / 100, litSn = (litK > 0.01 && litL.length) ? litSnap(g) : null;
        if (ENV.ta > 0.01) { g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = Math.min(1, ENV.ta); g.fillStyle = "rgb(" + Math.round(ENV.tr) + "," + Math.round(ENV.tg) + "," + Math.round(ENV.tb) + ")"; g.fillRect(0, 0, W, H); g.restore(); } /* hora do dia: luz da cena (por baixo do placar) */
        if (ENV.ca > 0.01) { g.save(); g.globalCompositeOperation = "color"; g.globalAlpha = Math.min(1, ENV.ca); g.fillStyle = "rgb(" + Math.round(ENV.cr) + "," + Math.round(ENV.cg) + "," + Math.round(ENV.cb) + ")"; g.fillRect(0, 0, W, H); g.restore(); } /* une o tom (ilhas, folhas e terra ficam no mesmo azul/laranja) */
        if (ENV.sa > 0.01) { g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = Math.min(1, ENV.sa); g.fillStyle = "rgb(" + Math.round(ENV.sr) + "," + Math.round(ENV.sg) + "," + Math.round(ENV.sb) + ")"; g.fillRect(0, 0, W, H); g.restore(); } /* levanta os pretos para um azul-noite */
        if (litSn) drawFolhasNormais(g, litSn, litL, frogR, litK);
        drawVagalumes(g);
        if (flipFx) { var ft2 = flipFx.t, fa = ft2 < 0.55 ? ft2 / 0.55 : ft2 < 0.75 ? 1 : Math.max(0, 1 - (ft2 - 0.75) / 0.75); fa = fa * fa * (3 - 2 * fa); g.fillStyle = "rgba(16,37,50," + fa.toFixed(3) + ")"; g.fillRect(0, 0, W, H); }
        if (P.relogio >= 50 && clock > 0.2) { /* relógio genérico em pixel art + tempo (m:ss) */
          var ts = Math.floor(clock), tx = W / 2 - 22, ty = 10, CL = ["..kkkk..", ".kwwwwk.", "kwwwkwwk", "kwwwkwwk", "kwwkkwwk", "kwwwwwwk", ".kwwwwk.", "..kkkk.."];
          for (var cy2 = 0; cy2 < 8; cy2++) for (var cx2 = 0; cx2 < 8; cx2++) { var ch = CL[cy2][cx2]; if (ch !== ".") api.rect(g, tx + cx2 * 2, ty + cy2 * 2, 2, 2, ch === "k" ? "#102532" : "#FFF8E8"); }
          api.text(g, Math.floor(ts / 60) + ":" + (ts % 60 < 10 ? "0" : "") + (ts % 60), tx + 22, ty + 1, 2, "#FFF8E8", "#102532");
        }
        if (clock > 0.05) { /* barra de vida (coração + barra), embaixo do rosto do sapinho; pisca quando perde uma vida */
          var vi = api.img("assets/vetor/ui/vida-barra-" + (VIDAS + 1 - Math.max(1, Math.min(VIDAS, lives))) + ".svg"); if (lifeFx > 0) lifeFx -= 1 / 60;
          if (vi.complete && vi.naturalWidth && (lifeFx <= 0 || Math.floor(lifeFx * 8) % 2 === 0)) { g.save(); g.imageSmoothingEnabled = false; var vw = vi.naturalWidth / 2, vh = vi.naturalHeight / 2; g.translate(W - 24, Math.round(22 + 23 - vh / 2)); g.scale(-1, 1); g.drawImage(vi, 0, 0, vw, vh); g.restore(); /* canto superior direito, espelhada (coração na ponta) */ }
        }
        if (secFlash > 0) { secFlash -= 1 / 60; api.textC(g, "CAMINHO LIBERADO!", W / 2, Math.round(py - 70), 1.6, "#FFF8E8", "#102532"); }
      },
    };
  },
});
