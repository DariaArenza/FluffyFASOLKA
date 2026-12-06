// Start: budowa mapy 1, dopasowanie płótna do ekranu, pętla gry.

const MAPA = zbudujMape(MAPA1);
let WARSTWA = null;
const tloObraz = new Image();
tloObraz.src = MAPA.dane.tlo;
// tło rozmyte raz po wczytaniu: kolumny i promienie z obrazu nie robią pionowych pasów w wodzie, zostaje miękka mgła
let tloRozmyte = null;
tloObraz.onload = () => {
  const s = 0.5, k = document.createElement('canvas');
  k.width = Math.round(tloObraz.naturalWidth * s); k.height = Math.round(tloObraz.naturalHeight * s);
  const c = k.getContext('2d'); c.filter = 'blur(7px)'; c.drawImage(tloObraz, 0, 0, k.width, k.height);
  tloRozmyte = k;
};

function dopasujEkran() {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const w = window.innerWidth, h = window.innerHeight;
  // wysokość widoku zawsze 360 px logicznych; szerokość wynika z kształtu ekranu (najwyżej cała mapa)
  VW = Math.min(MAPA.szer, Math.round(VH * w / h));
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  SKALA = cv.height / VH;
  ograniczKamere();
}

// Malowane tło pod mapą: 35% krycia, paralaksa o połowę wolniejsza w obu kierunkach.
// Obraz jest skalowany tak, żeby pokrył widok przy każdym położeniu kamery (nadmiar przycięty po równo).
function rysujTlo(c) {
  const g = c.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, KOL.wodaGora); g.addColorStop(1, KOL.wodaDol);
  c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  if (!tloObraz.complete || !tloObraz.naturalWidth) return;
  const potrzW = VW + Math.max(0, MAPA.szer - VW) * TLO_PARALAKSA;
  const potrzH = VH + Math.max(0, MAPA.wys - VH) * TLO_PARALAKSA;
  const s = Math.max(potrzW / tloObraz.naturalWidth, potrzH / tloObraz.naturalHeight);
  const iw = tloObraz.naturalWidth * s, ih = tloObraz.naturalHeight * s;
  c.globalAlpha = TLO_KRYCIE;
  c.drawImage(tloRozmyte || tloObraz, -(iw - potrzW) / 2 - kam.x * TLO_PARALAKSA, -(ih - potrzH) / 2 - kam.y * TLO_PARALAKSA, iw, ih);
  c.globalAlpha = 1;
  // ciemny turkusowo-granatowy welon jak na wzorze mapy
  c.fillStyle = 'rgba(14,52,96,0.12)'; c.fillRect(0, 0, VW, VH);   // welon słabszy – tło ma być widoczne (6.12.2026)
}

function rysuj() {
  ctx.setTransform(SKALA, 0, 0, SKALA, 0, 0);
  rysujTlo(ctx);
  ctx.save(); ctx.translate(-kam.x, -kam.y);
  rysujGlebie(ctx, MAPA);
  rysujWodorostyWody(ctx);
  ctx.drawImage(WARSTWA, 0, 0, MAPA.szer, MAPA.wys);
  rysujRefleksy(ctx, MAPA, kam.x, kam.y, VW, VH);
  rysujKaustyke(ctx, MAPA, kam.x, kam.y, VW, VH);   // K4: refleksy z tafli na wolnym kamieniu
  rysujLune(ctx, MAPA);
  rysujOzywienie(ctx, MAPA, kam.x, kam.y, VW, VH);
  rysujRuchomeOzdoby(ctx, kam.x, kam.y, VW, VH);
  rysujMieszkancow(ctx, MAPA, kam.x, kam.y, VW, VH);
  rysujWodospadyRuch(ctx);
  rysujStartMete(ctx, MAPA);
  rysujStrzalkiTrasy(ctx, MAPA);
  for (const z of MAPA.dane.zwrotnice) rysujZwrotnice(ctx, MAPA, z);
  rysujPolaRuch(ctx, MAPA, zajetePole);
  rysujWybranePole(ctx, wybranePole);
  rysujWieze_wszystkie(ctx);
  rysujSwiatla(ctx, MAPA);
  rysujMenuBud(ctx);
  ctx.restore();
  rysujWinieta(ctx, VW, VH);
  rysujMinimape(ctx);
  rysujHud(ctx);
}

let ostatni = performance.now();
function petla(t) {
  const dt = Math.min(0.05, Math.max(0, t - ostatni) / 1000); ostatni = t; czas += dt;
  aktualizujKamere(dt);
  rysuj();
  requestAnimationFrame(petla);
}

WARSTWA = przygotujWarstwe(MAPA);
przygotujKaustyke(MAPA);
przygotujMinimape(MAPA);
dopasujEkran();
kam.x = 0; kam.y = MAPA.wys - VH; ograniczKamere(); // start: widok na wejście wrogów (lewy dół)
window.addEventListener('resize', dopasujEkran);
requestAnimationFrame(petla);
