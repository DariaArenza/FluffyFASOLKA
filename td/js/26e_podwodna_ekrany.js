// 26e_podwodna_ekrany.js — Little Bean Defense: ekran wyboru mapy (tdLevelEmblem, tdDrawSelect) i ekran końca gry (tdDrawEnd). Woła je drawTD (26c).
// ---------- ekran wyboru mapy ----------
// Znaczek mapy na karcie wyboru: wycinek obrazu tła mapy (SKY_BGI z 28) w kółku.
// Pole thumb mapy: [środek x, środek y, bok kwadratu] jako ułamki szerokości / wysokości obrazu.
function tdLevelEmblem(i, x, y) {
  const Lm = TD_LEVELS[i],
    im = skyBgImg(Lm); // 28n
  ctx.fillStyle = (Lm.sky.pal && Lm.sky.pal.sky2) || SKY.sky2;
  circ(x, y, 30);
  if (!im) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, 6.283);
  ctx.clip();
  const [cx, cy, sz] = (TD_LEVELS[i] && TD_LEVELS[i].thumb) || [0.5, 0.5, 1],
    iw = im.naturalWidth || im.width,
    ih = im.naturalHeight || im.height,
    s = sz * ih;
  ctx.drawImage(im, cx * iw - s / 2, cy * ih - s / 2, s, s, x - 30, y - 30, 60, 60);
  ctx.restore();
}
function tdDrawSelect() {
  // wygląd kart wspólny z Krainą kawy: stHeader/stCard w 52_karty_etapow.js
  const n = TD_LEVELS.length,
    done = TD_LEVELS.filter((_, i) => TDS.won[i]).length,
    nextI = TD_LEVELS.findIndex((_, i) => tdLvOpen(i) && !TDS.won[i]);
  stHeader("Podniebne Królestwo", `Fasolka strzeże kryształu · wygrane ${done}/${n}`, ST_TD, TDF);
  tdBtn(10, 10, 84, 32, "◀ Fasolka", () => openMenu("start"), { fs: 12 }); // wyjście do menu Fasolki
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10);
  ctx.textAlign = "center";
  ctx.fillText("beta · " + GAME_VERSION, VW / 2, VH - 8); // numer do zgłoszeń od testerów
  const Ly = stLayout(n);
  TD_LEVELS.forEach((L, i) => {
    const [x, y] = Ly.pos(i),
      open = tdLvOpen(i);
    stCard({
      x, y, w: Ly.w, h: Ly.h, i, th: ST_TD, F: TDF,
      name: L.name, sub: L.sub, diff: L.diff, best: TDS.best[i] || 0, total: L.waves,
      lock: !open, won: !!TDS.won[i], perf: !!TDS.perf[i], next: i === nextI,
      cheese: 0, // ser Fasolki – nie w tej grze
      hats: [], // czapki Fasolki – nie w tej grze
      lockTxt: L.req !== undefined ? `Wygraj mapę ${TD_LEVELS[L.req].name}` : "Wygraj poprzednią mapę",
      // emblemat rysowany w rozmiarze 30 i skalowany do kółka karty
      emblem: (ex, ey, er) => {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(er / 30, er / 30);
        tdLevelEmblem(i, 0, 0);
        ctx.restore();
      },
    });
    if (open)
      TDui.push({
        x,
        y,
        w: Ly.w,
        h: Ly.h,
        fn: () => {
          tdStart(i);
          tdSfx("build");
        },
      });
  });
}
// ---------- ekran końca ----------
function tdDrawEnd() {
  const R = TD.res;
  if (!R) return;
  ctx.fillStyle = `rgba(30,36,96,${0.4 * Math.min(1, R.t / 0.6)})`;
  ctx.fillRect(0, 0, VW, VH);
  if (R.t < 0.6) return;
  const w = Math.min(VW - 32, 300),
    h = 232,
    x = (VW - w) / 2,
    y = Math.max(60, (VH - h) / 2 - 20);
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 4, w, h, 20);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(x, y, w, h, 20);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = R.win ? TDUI.accD : TDUI.warn;
  ctx.font = TDF(900, 20);
  ctx.fillText(R.win ? "Kryształ obroniony!" : "Kryształ pękł…", VW / 2, y + 36);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(700, 13);
  ctx.fillText(`${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`, VW / 2, y + 60);
  let ly = y + 100;
  if (R.perf) {
    ctx.fillStyle = "#E3A52C";
    ctx.font = TDF(800, 12);
    ctx.fillText("★ Bez utraty życia!", VW / 2, ly);
    ly += 18;
  }
  if (R.hats.length) {
    ctx.fillStyle = TDUI.violetD;
    ctx.font = TDF(800, 12);
    ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20);
  }
  if (!R.win) {
    // rada: co innego po każdej przegranej (wg liczby pokonanych fal)
    const tips = [
      "Rada: wieża gromu najlepiej radzi sobie ze stadem latawców.",
      "Rada: Kryształowa na 4. poziomie przebija pancerz ptaków i wieloryba.",
      "Rada: pokonaj Porywacza najpierw – przyspiesza całą grupę.",
      "Rada: Ducha chmur bij, gdy opadnie jego mgła.",
    ],
      tip = tips[TD.wave % tips.length];
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(700, 11);
    ctx.fillText(tip, VW / 2, ly + 4, w - 20);
  }
  const by = y + h - 98,
    next = R.win && TD.lv + 1 < TD_LEVELS.length,
    n = next ? 3 : 2,
    bw = (w - 24 - 8 * (n - 1)) / n;
  let bx = x + 12;
  tdBtn(bx, by, bw, 38, "Jeszcze raz", () => tdStart(TD.lv), { violet: 1, fs: 12 });
  bx += bw + 8;
  tdBtn(bx, by, bw, 38, "Mapy", tdToSelect, { fs: 12 });
  bx += bw + 8;
  if (next) tdBtn(bx, by, bw, 38, "Dalej ▶", () => tdStart(TD.lv + 1), { primary: 1, fs: 12 });
  // powrót do menu Fasolki
  tdBtn(x + 12, by + 46, w - 24, 36, "◀ Wróć do Fasolki", () => openMenu("start"), { fs: 13 });
}
