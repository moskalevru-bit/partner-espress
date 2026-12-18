(function () {
  "use strict";

  // Если в сайт не внесены цены, показываем /цена/ вместо расчётного нуля.
  var total = document.querySelector("[data-s-total]");
  if (total) {
    var priceText = "/цена/";
    var syncTotal = function () {
      if (total.textContent !== priceText) total.textContent = priceText;
    };
    syncTotal();
    var observer = new MutationObserver(syncTotal);
    observer.observe(total, { childList: true, characterData: true, subtree: true });
  }

  // Без пустой галочки согласия кнопки отправки в мессенджер не уходят.
  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-s-msg]");
    if (!link) return;
    var scope = link.closest(".s-hero__widget, .s-contacts");
    if (!scope) return;
    var checkbox = scope.querySelector("input[data-consent]");
    if (!checkbox || checkbox.checked) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    checkbox.focus();
    checkbox.setAttribute("aria-invalid", "true");
    var note = scope.querySelector("[data-consent-note]");
    if (note) note.hidden = false;
  }, true);

  document.addEventListener("change", function (event) {
    var checkbox = event.target.closest && event.target.closest("input[data-consent]");
    if (!checkbox) return;
    var scope = checkbox.closest(".s-hero__widget, .s-contacts");
    if (!scope) return;
    var note = scope.querySelector("[data-consent-note]");
    if (checkbox.checked) {
      checkbox.removeAttribute("aria-invalid");
      if (note) note.hidden = true;
    }
  });

  // Cookie-баннер: без аналитики и рекламных трекеров, только запоминаем выбор.
  var banner = document.getElementById("cookie-banner");
  if (banner) {
    var key = "partner-express-cookie-consent";
    var stored = null;
    try { stored = localStorage.getItem(key); } catch (error) {}
    if (stored) banner.hidden = true;

    banner.addEventListener("click", function (event) {
      var button = event.target.closest("[data-cookie]");
      if (!button) return;
      try { localStorage.setItem(key, button.getAttribute("data-cookie")); } catch (error) {}
      banner.hidden = true;
    });
  }
})();
