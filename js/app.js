(function () {
  "use strict";
  var C = window.SITE_CONFIG;

  /* ---------- UTMs: captura e repasse ao checkout ---------- */
  var KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id","fbclid","gclid","ttclid","src","sck"];
  var params = new URLSearchParams(location.search), saved = {};
  try { saved = JSON.parse(sessionStorage.getItem("tracking") || "{}"); } catch (e) {}
  KEYS.forEach(function (k) { if (params.get(k)) saved[k] = params.get(k); });
  try { sessionStorage.setItem("tracking", JSON.stringify(saved)); } catch (e) {}
  function buildHref(base) {
    var u = new URL(base);
    Object.keys(saved).forEach(function (k) { u.searchParams.set(k, saved[k]); });
    return u.toString();
  }

  /* ---------- Meta Pixel ---------- */
  if (C.META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", C.META_PIXEL_ID);
    fbq("track", "PageView");
  }
  /* ---------- GA4 (só carrega se GA4_ID estiver preenchido) ---------- */
  if (C.GA4_ID) {
    var g = document.createElement("script");
    g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + C.GA4_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", C.GA4_ID);
  }
  function track(name, data) {
    data = data || {};
    if (window.gtag) gtag("event", name, data);
    if (window.fbq) {
      if (name === "view_content") fbq("track", "ViewContent", { content_name: data.item, value: data.value, currency: "BRL" });
      else if (name === "initiate_checkout") fbq("track", "InitiateCheckout", { content_name: data.item, value: data.value, currency: "BRL" });
      else fbq("trackCustom", name, data);
    }
  }
  var OFFERS = {
    essencial: { item: "519 Receitas Natalinas", value: 9.90 },
    completa: { item: "1087 Receitas Natal + 427 Ano Novo", value: 19.99 }
  };
  track("view_content", { item: OFFERS.essencial.item, value: 9.90, currency: "BRL" });

  /* ---------- CTAs ---------- */
  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    var key = a.getAttribute("data-offer") === "completa" ? "completa" : "essencial";
    var cta = a.getAttribute("data-cta") || "";
    a.href = buildHref(key === "completa" ? C.CHECKOUT_URL_COMPLETA : C.CHECKOUT_URL);
    a.rel = "noopener";
    a.addEventListener("click", function () {
      var d = { cta: cta, item: OFFERS[key].item, value: OFFERS[key].value, currency: "BRL" };
      track(cta.indexOf("oferta") === 0 ? "click_cta_oferta" : cta === "hero" ? "click_cta_hero" : "click_cta", d);
      track("initiate_checkout", d);
    });
  });

  /* ---------- Contagem real até o Natal (data fixa, não reinicia) ---------- */
  var x = C.CHRISTMAS, y = new Date().getFullYear();
  var end = new Date(y + "-" + ("0" + x.month).slice(-2) + "-" + ("0" + x.day).slice(-2) + "T23:59:59" + C.TIMEZONE_OFFSET);
  var tEl = document.querySelector("[data-topbar-timer]"), timer;
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var s = Math.floor((end - Date.now()) / 1000);
    if (s <= 0) { tEl.textContent = "Feliz Natal! Receitas para a ceia"; clearInterval(timer); return; }
    tEl.textContent = "Faltam " + Math.floor(s / 86400) + "d " + pad(Math.floor(s % 86400 / 3600)) + "h " + pad(Math.floor(s % 3600 / 60)) + "m para o Natal" + (innerWidth > 480 ? " · preço de pré-Natal" : "");
  }
  if (tEl) { tick(); timer = setInterval(tick, 30000); }

  /* ---------- Contato (só aparece com dado real) ---------- */
  var ct = C.CONTACT || {};
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var bits = [];
    if (ct.email) { var m = document.createElement("a"); m.href = "mailto:" + ct.email; m.textContent = ct.email; bits.push(m); }
    if (ct.whatsapp) { var w = document.createElement("a"); w.href = "https://wa.me/" + ct.whatsapp.replace(/\D/g, ""); w.textContent = "WhatsApp"; w.rel = "noopener"; bits.push(w); }
    if (!bits.length) return;
    el.appendChild(document.createTextNode("Suporte: "));
    bits.forEach(function (b, i) { if (i) el.appendChild(document.createTextNode(" · ")); el.appendChild(b); });
    el.hidden = false;
  });

  /* ---------- Prova social: só aparece com dados reais ---------- */
  var sp = C.SOCIAL_PROOF || {}, bar = document.querySelector("[data-proofbar]");
  if (bar && (sp.families || sp.rating)) {
    var parts = [];
    if (sp.families) parts.push("⭐ " + sp.families + " famílias já baixaram");
    if (sp.rating) parts.push("nota " + sp.rating);
    bar.textContent = parts.join(" · ");
    bar.hidden = false;
  }
  var list = C.TESTIMONIALS || [], box = document.querySelector("[data-testimonials-list]");
  if (box && list.length) {
    list.forEach(function (t) {
      var el = document.createElement("figure");
      el.className = "testi";
      if (t.image) { var im = new Image(); im.src = t.image; im.alt = "Depoimento de cliente"; im.loading = "lazy"; el.appendChild(im); }
      if (t.text) { var p = document.createElement("p"); p.textContent = "“" + t.text + "”"; el.appendChild(p); }
      if (t.name) { var n = document.createElement("strong"); n.textContent = t.name; el.appendChild(n); }
      box.appendChild(el);
    });
    document.querySelector("[data-testimonials]").hidden = false;
  }

  /* ---------- CTA fixo: aparece depois do hero, some na área de ofertas ---------- */
  var sticky = document.querySelector("[data-sticky]");
  var hero = document.querySelector(".hero"), offers = document.getElementById("ofertas");
  if (sticky && "IntersectionObserver" in window) {
    sticky.hidden = false;
    var heroOut = false, offersIn = false, finalIn = false, finalEl = document.querySelector(".final");
    function upd() { sticky.classList.toggle("show", heroOut && !offersIn && !finalIn); }
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (e) { offersIn = e[0].isIntersecting; upd(); }, { threshold: .15 }).observe(offers);
    if (finalEl) new IntersectionObserver(function (e) { finalIn = e[0].isIntersecting; upd(); }, { threshold: .05 }).observe(finalEl);
  }
})();
