(function () {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var willOpen = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !willOpen);
      toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  var dialog = document.getElementById("lead-dialog");
  if (!dialog || !dialog.querySelector) return;
  var form = dialog.querySelector("form");
  var pending = "";

  document.addEventListener("click", function (event) {
    var trigger = event.target && event.target.closest ? event.target.closest("[data-lead]") : null;
    if (!trigger) return;
    event.preventDefault();
    pending = trigger.getAttribute("href") || "";
    var slot = dialog.querySelector("[data-lead-intent]");
    if (slot) slot.textContent = trigger.textContent.trim();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else window.open(pending, "_blank", "noopener");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var role = String(data.get("role") || "").trim();
    var track = String(data.get("track") || "").trim();
    if (!name || !role || !track) return;
    var baseText = "";
    try {
      baseText = new URL(pending).searchParams.get("text") || "";
    } catch (error) {
      baseText = "";
    }
    var text = baseText + " Name: " + name + ". Current role: " + role + ". Track: " + track + ".";
    var next = "https://wa.me/919987058393?text=" + encodeURIComponent(text);
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        page_path: window.location.pathname,
        form_source: window.location.pathname,
        course: track,
        method: "whatsapp",
      });
    }
    window.open(next, "_blank", "noopener");
    if (typeof dialog.close === "function") dialog.close();
  });
})();
