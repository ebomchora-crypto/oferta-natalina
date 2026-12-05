# 519 Receitas Natalinas — Landing page

Página estática (HTML + CSS + JS), sem build.

- `js/config.js` — **variável única** `CHECKOUT_URL` (todos os botões), `META_PIXEL_ID` (vazio = desativado) e data da contagem (24/12, horário de Brasília).
- UTMs (`utm_*`, `fbclid`, `src`, `sck`) são guardadas na sessão e repassadas ao checkout.
- Pixel: `PageView`, `ViewContent` e `InitiateCheckout` (clique nos botões).
- Contagem regressiva calculada pela data real; não reinicia ao atualizar.
- Fotos: `images/{hero,entradas,carnes,massas,saladas,sobremesas}.webp` (800×600, ~60 KB cada; hero 1600×900).
