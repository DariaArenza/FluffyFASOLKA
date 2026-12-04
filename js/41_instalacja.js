// Okienko „Pobrać Fasolkę?” – zaproszenie do zainstalowania gry jako aplikacji.
// Android/Chrome: przycisk „Pobierz” otwiera systemowe okno instalacji.
// iPhone/iPad (Safari): instalacji nie da się wywołać z kodu, więc okienko pokazuje, co kliknąć.
// Nie pokazuje się w już zainstalowanej aplikacji; po „Nie teraz” wraca dopiero po INST_PAUSE_DAYS dniach.
const INST_KEY = "fasolka_inst";
const INST_PAUSE_DAYS = 3;
let instEvt = null;

function instIsApp() {
  return (window.matchMedia && matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches) || navigator.standalone === true;
}
function instIsIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function instPaused() {
  try {
    const t = +localStorage.getItem(INST_KEY) || 0;
    return Date.now() - t < INST_PAUSE_DAYS * 864e5;
  } catch (e) { return false; }
}
function instHide(remember) {
  const b = document.getElementById("instBox");
  if (b) { b.classList.remove("on"); setTimeout(() => b.remove(), 350); }
  if (remember) try { localStorage.setItem(INST_KEY, String(Date.now())); } catch (e) {}
}
function instShow(ios) {
  if (document.getElementById("instBox") || instIsApp() || instPaused()) return;
  const b = document.createElement("div");
  b.id = "instBox";
  const share = '<svg viewBox="0 0 24 24" class="instShare"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v7A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  b.innerHTML =
    '<img src="icons/fasolka-192.png" alt="">' +
    '<div class="instTx"><b>Pobrać Fasolkę?</b>' +
    (ios
      ? "<span>Stuknij " + share + " na dole Safari i wybierz <i>„Do ekranu początkowego”</i>.</span>"
      : "<span>Ikona na ekranie głównym, pełny ekran i gra bez internetu.</span>") +
    "</div>" +
    '<div class="instBt">' +
    (ios ? '<button class="btn big" id="instNo">OK</button>' : '<button class="btn big" id="instYes">Pobierz</button><button class="btn soft" id="instNo">Nie teraz</button>') +
    "</div>";
  document.body.appendChild(b);
  requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add("on")));
  document.getElementById("instNo").onclick = () => instHide(true);
  const y = document.getElementById("instYes");
  if (y) y.onclick = async () => {
    if (!instEvt) return instHide(false);
    instEvt.prompt();
    let r = null;
    try { r = await instEvt.userChoice; } catch (e) {}
    instEvt = null;
    instHide(!r || r.outcome !== "accepted");
  };
}

addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  instEvt = e;
  setTimeout(() => instShow(false), 2500);
});
addEventListener("appinstalled", () => { instEvt = null; instHide(false); });
// iPhone: brak zdarzenia instalacji – pokaż wskazówkę tylko w Safari (inne przeglądarki na iOS nie dodają do ekranu tak samo)
if (instIsIOS() && !instIsApp() && /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios/i.test(navigator.userAgent))
  addEventListener("load", () => setTimeout(() => instShow(true), 3000));
