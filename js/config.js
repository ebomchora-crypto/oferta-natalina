/* ===== CONFIGURAÇÃO ÚNICA =====
   Todos os botões da página usam CHECKOUT_URL. */
window.SITE_CONFIG = {
  CHECKOUT_URL: "https://pay.cakto.com.br/38ud4zh_1418937",
  META_PIXEL_ID: "",            // ex.: "123456789012345" — vazio = Pixel desativado
  // Prazo comercial: só ative se o preço/oferta REALMENTE mudar na Cakto após 20/12.
  // false = contador até a ceia (24/12), sem afirmar fim de oferta.
  OFFER_ENDS_20_12: false,
  OFFER_END:   { month: 12, day: 20 },   // fim da oferta (23:59:59)
  CHRISTMAS:   { month: 12, day: 24 },   // ceia de Natal
  TIMEZONE_OFFSET: "-03:00"     // horário de Brasília
};
