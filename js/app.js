(function () {
  "use strict";
  var C = window.SITE_CONFIG;

  /* ---------- UTMs: captura e repasse ao checkout ---------- */
  var KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","src","sck"];
  var params = new URLSearchParams(location.search), saved = {};
  try { saved = JSON.parse(sessionStorage.getItem("tracking") || "{}"); } catch (e) {}
  KEYS.forEach(function (k) { if (params.get(k)) saved[k] = params.get(k); });
  try { sessionStorage.setItem("tracking", JSON.stringify(saved)); } catch (e) {}

  var url = new URL(C.CHECKOUT_URL);
  Object.keys(saved).forEach(function (k) { url.searchParams.set(k, saved[k]); });
  var checkoutHref = url.toString();

  /* ---------- Meta Pixel ---------- */
  if (C.META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", C.META_PIXEL_ID);
    fbq("track", "PageView");
    fbq("track", "ViewContent", { content_name: "519 Receitas Natalinas", value: 9.90, currency: "BRL" });
  }

  /* ---------- CTAs ---------- */
  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    a.href = checkoutHref;
    a.rel = "noopener";
    a.addEventListener("click", function () {
      if (window.fbq) fbq("track", "InitiateCheckout", { value: 9.90, currency: "BRL", content_name: "519 Receitas Natalinas" });
    });
  });

  /* ---------- Contagem regressiva real (data fixa, sem reinício) ---------- */
  function endOf(d) {
    var y = new Date().getFullYear();
    var mm = ("0" + d.month).slice(-2), dd = ("0" + d.day).slice(-2);
    return new Date(y + "-" + mm + "-" + dd + "T23:59:59" + C.TIMEZONE_OFFSET);
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  var offerMode = !!C.OFFER_ENDS_20_12;
  var end = endOf(offerMode ? C.OFFER_END : C.CHRISTMAS);
  var cdEls = document.querySelectorAll("[data-countdown]");
  var texts = offerMode
    ? { title: "⏳ Oferta termina em", label: "Válida até 20/12/2026" }
    : { title: "⏳ Faltam para a ceia de Natal", label: "Até 24/12/2026" };
  document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = texts[n.getAttribute("data-t")]; });
  var timer;
  function tick() {
    var diff = end - Date.now(), live = diff > 0;
    cdEls.forEach(function (n) { n.hidden = !live; });
    if (!live) { clearInterval(timer); return; }
    var s = Math.floor(diff / 1000), v = { d: Math.floor(s / 86400), h: pad(Math.floor(s % 86400 / 3600)), m: pad(Math.floor(s % 3600 / 60)), s: pad(s % 60) };
    document.querySelectorAll("[data-u]").forEach(function (n) { n.textContent = v[n.getAttribute("data-u")]; });
  }
  timer = setInterval(tick, 1000); tick();

  /* ---------- Botão fixo mobile: aparece após a 1ª dobra, some na oferta ---------- */
  var sticky = document.getElementById("sticky-cta");
  var heroCta = document.querySelector('[data-cta="hero"]');
  var offer = document.getElementById("oferta");
  var heroOut = false, offerIn = false;
  function upd() { sticky.classList.toggle("is-visible", heroOut && !offerIn); }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; upd(); }).observe(heroCta);
    new IntersectionObserver(function (e) { offerIn = e[0].isIntersecting; upd(); }, { threshold: .25 }).observe(offer);

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  } else {
    sticky.classList.add("is-visible");
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
  }
})();
