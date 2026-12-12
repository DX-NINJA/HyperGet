// Mobile menu + 3D card tilt
(function () {
  var btn = document.querySelector(".menu-btn"), links = document.getElementById("nav-links");
  if (btn && links) {
    var setOpen = function (o) {
      btn.setAttribute("aria-expanded", String(o));
      btn.setAttribute("aria-label", o ? "Close menu" : "Open menu");
      links.classList.toggle("open", o);
    };
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    links.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.matchMedia("(min-width: 861px)").addEventListener("change", function () { setOpen(false); });
  }
  var stage = document.querySelector(".stage"), card = document.querySelector(".card");
  if (stage && card && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var set = function (x, y) {
      card.style.setProperty("--ry", (x - 0.5) * 26 + "deg");
      card.style.setProperty("--rx", (0.5 - y) * 20 + "deg");
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    };
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    });
    stage.addEventListener("pointerleave", function () { set(0.5, 0.5); });
  }
})();
