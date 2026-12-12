(() => {
  let installPrompt = null;
  const button = document.getElementById("pwaInstallBtn");
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const showButton = () => { if (button && !isStandalone()) button.hidden = false; };
  if ("serviceWorker" in navigator && location.protocol === "https:") { window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(err => console.warn("PWA service worker:", err))); }
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; showButton(); });
  window.addEventListener("appinstalled", () => { installPrompt = null; if (button) button.hidden = true; });
  if (button) {
    if (!isStandalone()) showButton(); else button.hidden = true;
    button.addEventListener("click", async () => {
      if (installPrompt) { installPrompt.prompt(); const choice = await installPrompt.userChoice; if (choice && choice.outcome === "accepted") button.hidden = true; installPrompt = null; return; }
      let text = "Android / Chrome: юқоридаги ⋮ менюни очинг ва ‘Иловани ўрнатиш’ ёки ‘Бош экранга қўшиш’ни танланг.";
      if (/iphone|ipad|ipod/i.test(navigator.userAgent)) text = "iPhone: Safari’да ‘Share’ тугмасини босинг, кейин ‘Add to Home Screen’ни танланг.";
      const wrap = document.createElement("div"); wrap.className = "pwa-help-backdrop"; wrap.innerHTML = `<section class="pwa-help-card" role="dialog" aria-modal="true"><h3>ЭЛ АЗЫК'ни телефонга ўрнатиш</h3><p>${text}</p><p>Ўрнатилгандан кейин бош экрандаги ЭЛ АЗЫК белгисини босиб дўконни очасиз.</p><button type="button">Тушунарли</button></section>`; wrap.addEventListener("click", e => { if (e.target === wrap || e.target.tagName === "BUTTON") wrap.remove(); }); document.body.appendChild(wrap);
    });
  }
})();
