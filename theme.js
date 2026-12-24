// Light by day, dark by night (visitor's clock). A manual switch lasts for the visit.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = sessionStorage.getItem("theme"); } catch (e) {}
  var hour = new Date().getHours();
  root.dataset.theme = saved || (hour >= 7 && hour < 19 ? "light" : "dark");
  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme");
    if (!button) return;
    function label() {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      button.textContent = next === "light" ? "\u263C" : "\u263E";
      button.setAttribute("aria-label", "Switch to " + next + " mode");
    }
    button.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { sessionStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      label();
      document.dispatchEvent(new Event("themechange"));
    });
    label();
  });
})();
