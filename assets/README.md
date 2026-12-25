# Arte do Hero — GS Soluções Digitais (estilo anime)

Este diretório guarda a arte de fundo do Hero do portfólio.

## Arquivo

- **Caminho:** `assets/hero-anime-gs.webp`
- **Formato:** WebP
- **Resolução atual:** 1152x2048 (retrato, ~205 KB)
- **Conteúdo:** personagem GS Soluções Digitais em estilo anime, paleta preto + verde.
  A imagem é exibida como camada decorativa de fundo do Hero, com overlay em gradiente
  preto/verde (`#050806`) por cima para manter alta legibilidade dos textos.

## Como atualizar a arte

1. Substitua `assets/hero-anime-gs.webp` pela nova arte (WebP, proporção retrato ou 16:9).
2. Ajuste, se necessário, o `background-position` em `.hero::before` no `styles.css`.
3. Commit normalmente:

```bash
git add assets/hero-anime-gs.webp
git commit -m "feat: atualiza arte anime GS do hero"
git push origin main
```

> O CSS já referencia `assets/hero-anime-gs.webp`.
