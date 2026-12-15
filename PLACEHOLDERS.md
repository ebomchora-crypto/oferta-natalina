# Landing page "519 Receitas de Natal": pendências e checklist

## 1. Dados a preencher (tudo em `js/config.js`)

| O quê | Onde | Enquanto vazio |
|---|---|---|
| ID do GA4 (`G-XXXXXXXXXX`) | `GA4_ID` | GA4 desligado; só o Meta Pixel funciona |
| Número real de compradores (ex.: `+2.300`) | `SOCIAL_PROOF.families` | faixa de prova social escondida |
| Nota real (ex.: `4,9`) e de onde ela vem | `SOCIAL_PROOF.rating` | faixa de prova social escondida |
| Depoimentos reais, com autorização (texto ou print em `images/`) | `TESTIMONIALS` | seção "Quem já usou" escondida |

Nenhum número ou depoimento inventado aparece na página: os blocos só são exibidos quando esses campos são preenchidos.

## 2. Textos a confirmar com o produto

- **"Precisa de receita sem glúten / sem lactose / low carb"** (bloco "É para você"): está comentado no `index.html`. Só ative se o livro tiver essas receitas.
- **FAQ "tempo de preparo"**: confirme que cada receita traz o tempo de preparo.
- **FAQ "e-mail e área de membros"**: confirme que é assim que a Lowify entrega.
- **Value stack (R$ 47 / 27 / 19 / 17 = R$ 110)**: está rotulado como "Valor de referência". Use apenas se você consegue sustentar esses valores (Código de Defesa do Consumidor).

## 3. Links de checkout (já configurados)

- R$ 9,90 (Só o Natal + todos os botões gerais): `https://pay.lowify.com.br/checkout.php?product_id=hsSx8G`
- R$ 19,99 (Natal + Ano Novo): `https://pay.lowify.com.br/checkout.php?product_id=O9rPEf`
- As UTMs da URL (`utm_*`, `fbclid`, `gclid`, `ttclid`, `src`, `sck`) são repassadas automaticamente aos dois.

## 4. Tracking

| Evento | Quando dispara | Meta | GA4 |
|---|---|---|---|
| `view_content` | ao abrir a página | `ViewContent` | `view_content` |
| `click_cta_hero` | clique no botão do topo | custom | `click_cta_hero` |
| `click_cta_oferta` | clique em "QUERO ESTA" | custom | `click_cta_oferta` |
| `click_cta` | demais botões (valor, final, fixo) | custom | `click_cta` |
| `initiate_checkout` | qualquer clique para o checkout | `InitiateCheckout` | `initiate_checkout` |
| `purchase` | **não dispara na LP** | | |

**Purchase:** a compra acontece na Lowify, então o evento precisa ser configurado lá. Cadastre o Pixel `1576009644382040` (e o GA4, se a Lowify permitir) nas configurações de pixel do produto na Lowify, ou use a página de obrigado da Lowify.

## 5. Order bump / upsell (configurar na Lowify, não na LP)

- **Order bump no checkout:** "Cardápio pronto de ceia (3 modelos)": R$ 9,90
- **Upsell 1 clique** (para quem comprou R$ 9,90): Combo Natal + Ano Novo: R$ 19,99
- **Downsell** (se recusar o upsell): só o cardápio: R$ 9,90

## 6. Checklist de performance

- [x] Site estático, sem framework, um CSS e um JS pequenos
- [x] Imagens WebP com largura e altura definidas (sem salto de layout)
- [x] Foto do hero pré-carregada; demais imagens com `loading="lazy"`
- [x] Fonte Inter carregada sem bloquear a página
- [x] Pixel e GA4 carregam de forma assíncrona
- [x] Sem vídeo
- [x] Animações desligadas para quem pede "reduzir movimento"
- [ ] Medir LCP real no PageSpeed Insights após publicar (meta: < 2,5 s)

## 7. Checklist de tracking

- [x] Meta Pixel ativo (`1576009644382040`)
- [ ] GA4: preencher `GA4_ID`
- [x] UTMs repassadas ao checkout
- [x] Timer com data fixa (fim de 24/12, horário de Brasília), não reinicia ao recarregar
- [ ] Purchase configurado na Lowify
- [ ] Testar eventos com Meta Pixel Helper e GA4 DebugView
