/* ===== CONFIGURAÇÃO ÚNICA =====
   Botões sem data-offer="completa" usam CHECKOUT_URL (oferta principal, R$ 9,90).
   Botões com data-offer="completa" usam CHECKOUT_URL_COMPLETA (R$ 19,99). */
window.SITE_CONFIG = {
  CHECKOUT_URL: "https://pay.lowify.com.br/checkout.php?product_id=hsSx8G",
  CHECKOUT_URL_COMPLETA: "https://pay.lowify.com.br/checkout.php?product_id=O9rPEf",
  META_PIXEL_ID: "1576009644382040", // Pixel da Cakto Natal
  // Prazo comercial: só ative se o preço/oferta REALMENTE mudar após 20/12.
  // false = contador até a ceia (24/12), sem afirmar fim de oferta.
  OFFER_ENDS_20_12: false,
  OFFER_END:   { month: 12, day: 20 },   // fim da oferta (23:59:59)
  CHRISTMAS:   { month: 12, day: 24 },   // ceia de Natal
  TIMEZONE_OFFSET: "-03:00"     // horário de Brasília
};
