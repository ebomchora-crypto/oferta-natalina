/* ===== CONFIGURAÇÃO ÚNICA =====
   Botões sem data-offer="completa" usam CHECKOUT_URL (oferta principal, R$ 9,90).
   Botões com data-offer="completa" usam CHECKOUT_URL_COMPLETA (R$ 19,99). */
window.SITE_CONFIG = {
  CHECKOUT_URL: "https://pay.lowify.com.br/checkout.php?product_id=hsSx8G",
  CHECKOUT_URL_COMPLETA: "https://pay.lowify.com.br/checkout.php?product_id=O9rPEf",
  META_PIXEL_ID: "1576009644382040", // Pixel da Cakto Natal

  // [INSERIR] ID do Google Analytics 4 (ex.: "G-XXXXXXXXXX"). Vazio = GA4 desligado.
  GA4_ID: "",

  // Contagem real até o fim do dia 24/12 (chegada do Natal). Data fixa: não reinicia.
  CHRISTMAS: { month: 12, day: 24 },
  TIMEZONE_OFFSET: "-03:00",

  // [INSERIR] Contato real do suporte. Só aparece no rodapé e nos termos quando preenchido.
  CONTACT: { email: "", whatsapp: "" },   // whatsapp só com DDI+DDD, ex.: "5511999999999"

  // ===== PROVA SOCIAL: preencha SOMENTE com dados reais =====
  // Enquanto estiver vazio, a faixa e a seção de depoimentos ficam escondidas.
  SOCIAL_PROOF: {
    families: "",   // [INSERIR] ex.: "+2.300"  (número real de compradores)
    rating: ""      // [INSERIR] ex.: "4,9"     (nota real, de onde ela vem)
  },
  // [INSERIR] Depoimentos reais (com autorização). Use texto OU imagem de print.
  // Ex.: { text: "Fiz o pernil e todo mundo elogiou!", name: "Ana, SP" }
  //      { image: "images/depo1.webp", name: "Print do WhatsApp" }
  TESTIMONIALS: []
};
