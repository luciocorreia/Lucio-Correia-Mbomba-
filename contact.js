(function () {
  "use strict";
  // Proteção contra embutimento (clickjacking): se a página estiver dentro de um iframe, esconde-se.
  try { if (window.top !== window.self) { document.documentElement.hidden = true; return; } }
  catch (e) { document.documentElement.hidden = true; return; }

  // Contactos montados no navegador: não aparecem em texto simples no HTML (reduz recolha por robôs).
  var nodes = document.querySelectorAll("[data-c]");
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i], text, href;
    try { text = atob(el.getAttribute("data-c")); } catch (e) { continue; }
    var kind = el.getAttribute("data-k");
    if (kind === "tel") href = "tel:" + text.replace(/[^+\d]/g, "");
    else if (kind === "wa") href = "https://wa.me/" + text.replace(/\D/g, "");
    else if (kind === "mail") href = "mailto:" + text;
    else continue;
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    if (kind === "wa") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    el.textContent = "";
    el.appendChild(a);
  }
})();
