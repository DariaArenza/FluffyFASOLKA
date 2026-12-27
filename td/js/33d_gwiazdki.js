// 33d_gwiazdki.js — Little Bean Defense: drzewko stałych Ulepszeń za gwiazdki (lbd-0.9.87; wcześniej sześć kart z procentami – użytkowniczka: „mało i niskiej jakości”).
// Dwie strony po sześć gałęzi (25.12.2026; pole st: 1 – druga strona): pojedyncze wieże z myszką oraz całe żywioły. W gałęzi cztery ulepszenia. Prawie każde zmienia działanie, a nie samą liczbę. Kupuje się po kolei, od góry w dół.
// Gwiazdki: z map (1–3) i za setną falę (TD_FAR_STARS). Wszystkich jest mniej niż kosztuje całe drzewko, więc gracz wybiera. Oddać je można na ekranie krainy.
// Jedno okienko (tdDrzOpen): z ekranu krainy (31c), z Menu (29d) i po wygranej (26e). Zapis: TDS.drz = {id: 1}; dawne ulepszenia (coin, dmg…) nic nie kosztują, więc ich gwiazdki wracają same.
// Działanie: tdDrz(id) w 24c, 24g, 25, 25b, 27, 33 i funkcje na dole tego pliku. Ikonki – 33f.
const TD_DRZ = [
  {
    k: "kry",
    n: "Kryształowa",
    s: "Kryształ",
    c: "#3FA9DC",
    cl: "#DDF1FB",
    u: [
      ["Pierwszy błysk", "Pierwsze trafienie Kryształowej w każdego stwora zadaje podwójne obrażenia."],
      ["Kryształ na start", "Pierwszą Kryształową na każdej mapie budujesz za darmo."],
      ["Kruszenie", "Każde trafienie Kryształowej na stałe zdejmuje stworowi 1 punkt pancerza."],
      ["Kryształowy deszcz", "Co 10. strzał Kryształowej rani wszystkie stwory w jej zasięgu."],
    ],
  },
  {
    k: "grom",
    n: "Wieża gromu",
    c: "#8465D0",
    cl: "#EAE3FA",
    u: [
      ["Długa iskra", "Piorun przeskakuje o połowę dalej, więc trafia też rozproszone stwory."],
      ["Jeszcze jeden", "Piorun trafia o jednego stwora więcej."],
      ["Mocna iskra", "Każdy przeskok zachowuje 85% siły zamiast 70%."],
      ["Grom z nieba", "Gdy masz Wieżę gromu, co 8 s piorun uderza w najsilniejszego stwora na mapie, 4 razy mocniej niż ona."],
    ],
  },
  {
    k: "wia",
    n: "Wiatraczek",
    c: "#E5668E",
    cl: "#FCE3EB",
    u: [
      ["Długi powiew", "Stwory idą wolniej jeszcze 3 s po wyjściu z zasięgu (zamiast 1,5 s)."],
      ["Ściana wiatru", "Stwór, który pierwszy raz wejdzie w zasięg, zatrzymuje się na pół sekundy."],
      ["Zawrót głowy", "Stwory w zasięgu Wiatraczka dostają o 10% więcej obrażeń od wszystkich wież."],
      ["Trąba", "Co 12 s Wiatraczek cofa wszystkie stwory w zasięgu."],
    ],
  },
  {
    k: "alt",
    n: "Altana",
    c: "#DE8F2C",
    cl: "#FDEED6",
    u: [
      ["Altana za pół ceny", "Pierwszą altanę na każdej mapie budujesz za połowę monet."],
      ["Napiwki", "Co 3. stwór pokonany w zasięgu altany daje dodatkową monetę."],
      ["Razem raźniej", "Druga altana w zasięgu też pomaga: dodaje połowę swojego przyspieszenia (oprócz Zimowej altany, Karuzeli i Dalekiej latarni)."],
      ["Natchnienie", "Przez pierwsze 8 s fali wieże przy altanie strzelają dwa razy szybciej."],
    ],
  },
  {
    k: "pod",
    n: "Podmuch",
    c: "#2FA68C",
    cl: "#DCF4EE",
    u: [
      ["Głęboki wdech", "Tego samego stwora można cofnąć łącznie o 240, a nie o 160."],
      ["Oszołomienie", "Cofnięty stwór stoi jeszcze pół sekundy, zanim ruszy dalej."],
      ["Nikt za ciężki", "Podmuch cofa też ciężkie stwory (oprócz bossów), o jedną czwartą zwykłej drogi."],
      ["Huragan", "Gdy masz Podmuch, co 15 s wiatr cofa wszystkie stwory na mapie."],
    ],
  },
  {
    k: "mysz",
    n: "Myszka",
    c: "#C95FB4",
    cl: "#F8E1F3",
    u: [
      ["Pełny koszyk", "Każdą mapę zaczynasz z 50 monetami i 1◆ więcej."],
      ["Drugi obłok", "Gotowy obłok ładuje się dalej: w zapasie możesz mieć dwa."],
      ["Tarcza kryształu", "W każdej fali pierwszy stwór, który dojdzie do bazy, nie zabiera żyć (oprócz bossa)."],
      ["Deszcz gwiazd", "Tam, gdzie spadnie obłok, spadają też gwiazdy: zabierają stworom jeszcze 15% zdrowia, a bossom 4%."],
    ],
  },
  {
    k: "ogn",
    st: 1, // wspólna dla czterech wież ognia (25.12.2026, wcześniej sam Piecyk – klucze pie1…4)
    w: "pie",
    n: "Wieże ognia",
    s: "Ogień",
    c: "#E2683C",
    cl: "#FDE6DA",
    u: [
      ["Suche drewno", "Stwory podpalone przez wieże ognia płoną o sekundę dłużej."],
      ["Ogień nie gaśnie", "Gdy płonący stwór zniknie, ogień przeskakuje na najbliższego, który nie płonie."],
      ["Rozgrzane", "Płonące stwory dostają o 10% więcej obrażeń od wszystkich wież."],
      ["Wielki piec", "Gdy masz wieżę ognia, co 12 s wszystkie stwory na mapie zaczynają płonąć na 2 s."],
    ],
  },
  {
    k: "wod",
    st: 1,
    w: "mus",
    n: "Wieże wody",
    s: "Woda",
    c: "#3E8FD8",
    cl: "#DCEBFB",
    u: [
      ["Mokre łapki", "Każde trafienie wieżą wody moczy stwora: przez 2 s dostaje o 15% więcej od wież gromu i lodu."],
      ["Ciężkie futro", "Mokre stwory idą o 10% wolniej."],
      ["Kropla do kropli", "Wieże wody zadają mokrym stworom o 30% więcej obrażeń."],
      ["Wielka fala", "Gdy masz wieżę wody, co 20 s fala płynie całą drogą od bazy do portalu i zmywa osłony."],
    ],
  },
  {
    k: "zie",
    st: 1,
    w: "moz",
    n: "Wieże ziemi",
    s: "Ziemia",
    c: "#A0704A",
    cl: "#F3E4D2",
    u: [
      ["Grząska ziemia", "Pierwsze trafienie wieżą ziemi zatrzymuje stwora na pół sekundy."],
      ["Urodzaj", "Po każdej fali dostajesz 3 monety za każdą wieżę ziemi."],
      ["Na olbrzymy", "Wieże ziemi zadają ciężkim stworom i bossom o 20% więcej obrażeń."],
      ["Trzęsienie", "Gdy masz wieżę ziemi, co 15 s ziemia drży: rani wszystkie stwory na mapie i zatrzymuje je na 0,4 s."],
    ],
  },
  {
    k: "mro",
    st: 1,
    w: "kul",
    n: "Wieże lodu",
    s: "Lód",
    c: "#2FA3CF",
    cl: "#D9F4FD",
    u: [
      ["Zimne łapki", "Trafienie wieżą lodu spowalnia stwora o 15% na 1,5 s."],
      ["Kruchy lód", "Zatrzymane stwory dostają o 20% więcej obrażeń od wszystkich wież."],
      ["Dłuższy mróz", "Wieże lodu zatrzymują stwory o 0,3 s dłużej."],
      ["Śnieżyca", "Gdy masz wieżę lodu, co 20 s śnieżyca zatrzymuje wszystkie stwory na mapie na sekundę."],
    ],
  },
  {
    k: "pow",
    st: 1,
    w: "ste",
    n: "Wieże powietrza",
    s: "Powietrze",
    c: "#2E9E86",
    cl: "#D8F5EC",
    u: [
      ["Szeroki wiatr", "Wieże powietrza mają zasięg większy o 15%."],
      ["Porwane osłony", "Wieże powietrza zrywają stworom mgłę, tarcze i kubraczki."],
      ["Rozbujane", "Stwór trafiony wieżą powietrza przez 2 s dostaje o 10% więcej obrażeń od wszystkich wież."],
      ["Pod górkę", "Gdy masz wieżę powietrza, przez pierwsze 10 s fali stwory idą o 25% wolniej."],
    ],
  },
  {
    k: "prd",
    st: 1,
    w: "slo",
    n: "Wieże gromu",
    s: "Grom",
    c: "#D08F12",
    cl: "#FFF1C2",
    u: [
      ["Iskrzenie", "Co 5. trafienie dowolnej wieży gromu daje iskrę, która rani jeszcze jednego stwora obok za połowę obrażeń."],
      ["Zdrętwienie", "Co 8. trafienie dowolnej wieży gromu zatrzymuje stwora na 0,4 s."],
      ["Podwójny ładunek", "Co 5. strzał dowolnej wieży gromu jest dwa razy mocniejszy."],
      ["Burza", "Gdy masz dowolną wieżę gromu, co 12 s pioruny uderzają w trzy najsilniejsze stwory na mapie."],
    ],
  },
];
const TD_DRZ_COST = [1, 1, 2, 3]; // cena kolejnych ulepszeń w gałęzi (gałąź 7, całość 84)
const TD_DRZW = { open: false, sel: [0, 0], str: 0 }; // sel – wybrane pole [gałąź, stopień], str – strona
// dawne ulepszenia Piecyka przechodzą na wieże ognia
if (TDS.drz) for (let j = 1; j < 5; j++) if (TDS.drz["pie" + j]) ((TDS.drz["ogn" + j] = 1), delete TDS.drz["pie" + j]);
const tdDrz = (id) => !!(TDS.drz && TDS.drz[id]);
const tdDrzN = (k) => TD_DRZ_COST.filter((_, j) => tdDrz(k + (j + 1))).length; // ile kupionych w gałęzi
// Zdobyte gwiazdki: z map i za setne fale; tdDrzFree – jeszcze niewydane
const tdDrzAll = () => [TDS, TDS.tru].reduce((q, W) => q + TD_LEVELS.reduce((s, _, i) => s + (W.stars[i] || 0) + (W.w100[i] ? TD_FAR_STARS : 0), 0), 0); // zwykły i trudny poziom
const tdDrzFree = () => tdDrzAll() - TD_DRZ.reduce((s, d) => s + TD_DRZ_COST.reduce((a, c, j) => a + (tdDrz(d.k + (j + 1)) ? c : 0), 0), 0);
// Czy da się teraz coś kupić (plakietka na przycisku w krainie, 31c)
const tdDrzMozna = () => TD_DRZ.some((d) => tdDrzN(d.k) < 4 && tdDrzFree() >= TD_DRZ_COST[tdDrzN(d.k)]);
function tdDrzBuy(k, j) {
  if (tdDrzN(k) !== j || tdDrzFree() < TD_DRZ_COST[j]) return void tdSfx("nope");
  TDS.drz[k + (j + 1)] = 1;
  TD_DRZW.t = T; // błysk na kupionym polu
  tdSave();
  tdSfx(j === 3 ? "master" : "upg");
}
function tdDrzReset() {
  TDS.drz = {};
  tdSave();
  tdSfx("coin");
}
function tdDrzOpen() {
  TD_DRZW.open = true;
  TD.menu = null;
  tdSfx("tap");
}
function tdDrzClose() {
  TD_DRZW.open = false;
  tdSfx("tap");
}
function tdDrzDraw() {
  if (!TD_DRZW.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const w = 560,
    h = 330,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 9;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdDrzClose }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Ulepszenia", "", tdDrzClose);
  tdDrzTresc(x + 16, y + 45, w - 32, y + h - 10);
}
// Drzewko po lewej, po prawej karta wybranego ulepszenia
function tdDrzTresc(x, y, w, bot) {
  const pw = 176,
    kart = { y, h: bot - y - 34 },
    lista = TD_DRZ.filter((d) => (d.st || 0) === TD_DRZW.str),
    cw = (w - pw - 10) / lista.length;
  ["Wieże i myszka", "Żywioły"].forEach((s, i) => {
    const bw = (w - pw - 10) / 2;
    tdBtn(x + bw * i + 2, y - 3, bw - 4, 23, s, () => ((TD_DRZW.str = i), (TD_DRZW.sel = [TD_DRZ.findIndex((d) => (d.st || 0) === i), 0]), tdSfx("tap")), {
      violet: TD_DRZW.str === i,
      soft: 1,
      fs: 11,
    });
  });
  y += 25;
  const R = 16.5,
    hy = y + 48,
    step = (bot - hy - 2 * R - 5) / 3,
    free = tdDrzFree(),
    S = TD_DRZW.sel;
  lista.forEach((d, li) => {
    const i = TD_DRZ.indexOf(d),
      cx = x + cw * (li + 0.5),
      n = tdDrzN(d.k),
      ny = (j) => hy + R + 1 + step * j;
    ctx.fillStyle = d.cl;
    rr(cx - cw / 2 + 2, y, cw - 4, bot - y, 13);
    ctx.fill();
    // obrazek wieży albo myszki i nazwa
    ctx.save();
    ctx.translate(cx, y + 31);
    if (d.k === "mysz") (ctx.scale(0.62, 0.62), sqNew(12, 4, 1, {}));
    else (ctx.scale(0.5, 0.5), tdTower({ k: d.w || d.k, x: 0, y: 8, lv: Math.min(2, n), anim: 0, cd: 1, stun: 0 }));
    ctx.restore();
    tdDataText(tdFitLine(d.s || d.n, cw - 7, 10, 7.5, 900), cx, y + 46, ctx.font, d.c, "center");
    // łączniki
    ctx.lineCap = "round";
    for (let j = 0; j < 3; j++) {
      ctx.strokeStyle = n > j + 1 ? d.c : "#FFFFFF";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, ny(j) + R);
      ctx.lineTo(cx, ny(j + 1) - R);
      ctx.stroke();
    }
    for (let j = 0; j < 4; j++) {
      const cy = ny(j),
        have = n > j,
        next = n === j,
        ok = next && free >= TD_DRZ_COST[j],
        sel = S[0] === i && S[1] === j;
      if (sel) ((ctx.fillStyle = TDUI.violet), circ(cx, cy, R + 3.4), (ctx.fillStyle = "#FFFFFF"), circ(cx, cy, R + 1.6));
      ctx.fillStyle = "rgba(70,50,120,.16)";
      circ(cx, cy + 2, R);
      ctx.fillStyle = have ? "#F0B341" : next ? d.c : "#E3DCEF";
      circ(cx, cy, R);
      ctx.fillStyle = have ? d.c : next ? "#FFFFFF" : "#F6F2FB";
      circ(cx, cy, R - 2.2);
      drzIko(d.k + (j + 1), cx, cy, 0.92, have ? "#FFFFFF" : next ? d.c : "#BDB2D3", have ? d.c : next ? "#FFFFFF" : "#F6F2FB");
      if (have) {
        ctx.fillStyle = "#F0B341";
        circ(cx + 12, cy + 11, 6);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(cx + 9.2, cy + 11);
        ctx.lineTo(cx + 11.3, cy + 13.2);
        ctx.lineTo(cx + 15, cy + 8.8);
        ctx.stroke();
      } else if (ok) krGwiazda(cx + 12, cy + 11, 6.5 + (CALM ? 0 : 0.6 * Math.sin(4 * T)), 1);
      if (sel && T - (TD_DRZW.t || -9) < 0.5) {
        ctx.strokeStyle = `rgba(240,179,65,${1 - 2 * (T - TD_DRZW.t)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, R + 24 * (T - TD_DRZW.t), 0, 6.283);
        ctx.stroke();
      }
      TDui.push({ x: cx - cw / 2, y: cy - step / 2, w: cw, h: step, fn: () => ((TD_DRZW.sel = [i, j]), tdSfx("tap")) });
    }
  });
  // --- karta wybranego ---
  const d = TD_DRZ[S[0]],
    j = S[1],
    n = tdDrzN(d.k),
    have = n > j,
    cost = TD_DRZ_COST[j],
    px = x + w - pw,
    cx = px + pw / 2,
    kh = kart.h;
  y = kart.y;
  ctx.fillStyle = "#F4EFFA";
  rr(px, y, pw, kh, 14);
  ctx.fill();
  ctx.fillStyle = d.c;
  circ(cx, y + 34, 25);
  drzIko(d.k + (j + 1), cx, y + 34, 1.45, "#FFFFFF", d.c);
  tdDataText(tdFitLine(d.u[j][0], pw - 16, 14, 10, 900), cx, y + 78, ctx.font, TDUI.title, "center");
  tdDataText(`${d.n} · stopień ${j + 1} z 4`, cx, y + 92, TDF(700, 10), d.c, "center");
  ctx.font = TDF(600, 11.5);
  tdWrap(d.u[j][1], pw - 22).forEach((l, q) => tdDataText(l, cx, y + 110 + 14 * q, TDF(600, 11.5), TDUI.text, "center"));
  const by = y + kh - 37;
  if (have) tdDataText("✓ Działa na każdej mapie", cx, by + 19, TDF(800, 11.5), "#23855A", "center");
  else if (n < j) tdDataText(tdFitLine(`Najpierw: ${d.u[n][0]}`, pw - 16, 11, 8.5, 800), cx, by + 19, ctx.font, TDUI.sub, "center");
  else {
    const ok = free >= cost;
    tdBtn(px + 9, by, pw - 18, 29, ok ? "Kup" : "Za mało", () => tdDrzBuy(d.k, j), ok ? { primary: 1, fs: 13 } : { off: 1, fs: 12 });
    for (let q = 0; q < cost; q++) krGwiazda(px + pw - 24 - 14 * q, by + 14, 6.5, 1);
  }
  krGwiazda(px + 12, bot - 13, 8.5, 1);
  tdDataText(`${free} z ${tdDrzAll()}`, px + 25, bot - 8, TDF(900, 13), TDUI.title);
  // w trakcie mapy bez oddawania: inaczej gracz brałby monety na start, a potem zamieniał je na inne ulepszenia
  if (TD.L) tdDataText("oddasz w krainie", px + pw - 2, bot - 9, TDF(700, 10), TDUI.sub, "right", 104);
  else tdBtn(px + pw - 100, bot - 27, 100, 26, "Oddaj wszystkie", tdDrzReset, TD_DRZ.some((q) => tdDrzN(q.k)) ? { soft: 1, fs: 10.5 } : { off: 1, fs: 10.5 });
}

// ---------- działanie ----------
// Ulepszenia wież działają też na wieże, które powstały z ich połączenia
const DRZ_ROD = {};
const DRZ_ZYW = { ogn: "ogien", wod: "woda", zie: "ziemia", mro: "lod", pow: "wiatr", prd: "grom" }; // gałęzie całych żywiołów
const drzZyw = (k, z) => zyW(k).includes(DRZ_ZYW[z]);
const drzRod = (w, k) => (DRZ_ZYW[k] ? drzZyw(w.k, k) : w.k === k) || (DRZ_ROD[w.k] = DRZ_ROD[w.k] || (TD_TOWERS[w.k].mut ? tdMixFrom(w.k) : [])).includes(k);
const drzW = (w, id) => !!w && tdDrz(id) && drzRod(w, id.slice(0, -1));
const tdGromHop = () => TD_GROM_HOP * (tdDrz("grom1") ? 1.5 : 1),
  tdGromJump = () => (tdDrz("grom3") ? 0.85 : TD_GROM_JUMP),
  tdWiaLast = () => TD_WIA_LAST * (tdDrz("wia1") ? 2 : 1),
  tdKbMax = () => TD_KB_MAX * (tdDrz("pod1") ? 1.5 : 1);
// Cena budowy: pierwsza Kryształowa za darmo, pierwsza altana za pół ceny (TD.gratis zapamiętuje, w której przerwie z nich skorzystano)
const tdGratis = (k) => (k === "kry" ? tdDrz("kry2") : k === "alt" && tdDrz("alt1")) && !(TD.gratis || "").includes(k);
const tdCena = (k) => (tdGratis(k) ? (k === "kry" ? 0 : TD_TOWERS[k].cost / 2) : TD_TOWERS[k].cost);
// Trafienie wieżą src: mnożnik obrażeń i zdjęty pancerz
function drzTraf(e, src) {
  if (TD_WTOR || !src) return 1;
  return drzBlysk(e, src) * drzZywiol(e, src);
}
// Gałęzie żywiołów: mnożnik obrażeń i to, co robi trafienie
function drzZywiol(e, src) {
  let m = tdDrz("mro2") && e.freeze > 0 ? 1.2 : 1;
  if (e.mok > 0 && drzW(src, "wod3")) m *= 1.3;
  if (drzW(src, "wod1") && !(e.mok > 0 && e.mokF > 0.15)) ((e.mokF = 0.15), (e.mokW = src), (e.mok = Math.max(e.mok || 0, 2)));
  if (tdHeavy(e) && drzW(src, "zie3")) m *= 1.2;
  if (!e.grzaz && drzW(src, "zie1")) ((e.grzaz = 1), tdStop(e, 0.5), (e.ice = 0));
  if (drzW(src, "mro1")) tdSlow(e, 0.85, 1.5);
  if (drzW(src, "pow2")) tdZdarcie(e);
  if (drzW(src, "pow3")) tdZnak(e, 0.1, 2);
  if (drzRod(src, "prd") && (tdDrz("prd1") || tdDrz("prd2"))) {
    src.prN = (src.prN || 0) + 1;
    if (tdDrz("prd2") && src.prN % 8 === 0) (tdStop(e, 0.4), (e.ice = 0));
    const o = tdDrz("prd1") && src.prN % 5 === 0 && tdNear(e.x, e.y, 80).filter((q) => q !== e)[0];
    if (o) (TD.rings.push({ k: "beam", x: e.x, y: e.y, x2: o.x, y2: o.y, t: 0, max: 0.25, c: "grom" }), tdWtor(o, 0.5 * drzSila(src), src));
  }
  return m;
}
// Obrażenia jednego ciosu wieży do mocy drzewka; słoik uderza rzadko, więc liczy się ćwierć
const drzSila = (w) => tdStat(w, "dmg") * (w.k === "slo" ? 0.25 : 1);
const drzNaj = (z) => TD.towers.filter((q) => drzRod(q, z)).sort((a, b) => drzSila(b) - drzSila(a))[0];
function drzBlysk(e, src) {
  if (drzW(src, "kry3")) e.krusz = (e.krusz || 0) + 1;
  if (!drzW(src, "kry1") || e.blysk) return 1;
  e.blysk = 1;
  tdFx(e.x, e.y, TDC.crysL, 5);
  return 2;
}
// Po strzale wieży w
function drzStrzal(w) {
  if (!drzW(w, "kry4") || w.strz % 10) return;
  const r = tdStat(w, "rng") * (w.bR || 1);
  TD.rings.push({ k: "gust", x: w.x, y: w.y - 12, r, t: 0, max: 0.6 });
  for (const e of tdNear(w.x, w.y - 12, r)) (tdFx(e.x, e.y, TDC.crysL, 3), tdWtor(e, tdStat(w, "dmg"), w));
}
// Wiatraczek, co 0,25 s; n – który to raz
function drzWia(w, list, n) {
  if (tdDrz("wia2")) for (const e of list) if (!e.sciana) ((e.sciana = 1), tdStop(e, 0.5));
  if (tdDrz("wia3")) for (const e of list) tdZnak(e, 0.1, 0.4);
  if (!tdDrz("wia4") || n % 48) return;
  for (const e of list) if (!TD_EN[e.t].boss) tdKnock(e, 45);
  TD.rings.push({ k: "cyk", x: w.x, y: w.y - 6, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.7 });
  tdSfx("pod");
}
// Napiwki: 1 za co 3. stwora pokonanego w zasięgu altany (także Świetlnej i Dalekiej)
function drzNapiwek(e) {
  if (!tdDrz("alt2") || !TD.towers.some((w) => drzRod(w, "alt") && Math.hypot(w.x - e.x, w.y - e.y) <= tdStat(w, "rng"))) return 0;
  TD.napiw = (TD.napiw || 0) + 1;
  return TD.napiw % 3 ? 0 : 1;
}
// Szybkość stwora: „Ciężkie futro” i „Pod górkę” (tdEnemySpeed, 25c)
const drzSzyb = (e) => (e.mok > 0 && tdDrz("wod2") ? 0.9 : 1) * (tdDrz("pow4") && TD.mode === "wave" && TD.falT < 10 && TD.towers.some((q) => drzRod(q, "pow")) ? 0.75 : 1);
// „Urodzaj”: monety po fali
const drzMonety = () => (tdDrz("zie2") ? 3 * TD.towers.filter((q) => drzRod(q, "zie")).length : 0);
// Moce całej mapy w czasie fali (tdSim, 25)
function drzTick(dt) {
  const t0 = TD.falT || 0,
    co = (s) => Math.floor((t0 + dt) / s) > Math.floor(t0 / s);
  TD.falT = t0 + dt;
  if (tdDrz("grom4") && co(8)) {
    const w = TD.towers.filter((q) => drzRod(q, "grom")).sort((a, b) => tdStat(b, "dmg") - tdStat(a, "dmg"))[0],
      e = w && TD.enemies.filter((q) => q.hp > 0).sort((a, b) => b.hp - a.hp)[0];
    if (e) {
      TD.rings.push({ k: "beam", x: e.x + 14, y: e.y - 190, x2: e.x, y2: e.y, t: 0, max: 0.4, c: "grom" }, { k: "slam", x: e.x, y: e.y, r: 30, t: 0, max: 0.5 });
      tdWtor(e, 4 * tdStat(w, "dmg"), w);
      tdSfx("slam");
    }
  }
  const zyw = TD.enemies.filter((q) => q.hp > 0);
  if (!zyw.length) return;
  if (tdDrz("wod4") && co(20)) {
    const w = drzNaj("wod");
    if (w) for (const R of new Set(zyw.map((e) => e.route))) (TD.fale = TD.fale || []).push({ w, route: R, d: R.len, kon: 0, x: TD.L.base[0], y: TD.L.base[1], a: 0, byly: new Set(), sila: 2 });
    if (w) tdSfx("mus");
  }
  if (tdDrz("zie4") && co(15)) {
    const w = drzNaj("zie");
    if (w) {
      for (const e of zyw) (tdWtor(e, drzSila(w), w), e.hp > 0 && (tdStop(e, 0.4), (e.ice = 0)), TD.rings.push({ k: "slam", x: e.x, y: e.y, r: 20, t: 0, max: 0.5 }));
      tdSfx("slam");
    }
  }
  if (tdDrz("mro4") && co(20)) {
    const w = drzNaj("mro");
    if (w) {
      for (const e of zyw) (tdStop(e, 1), tdFx(e.x, e.y, "#FFFFFF", 4));
      TD.rings.push({ k: "zamc", x: w.x, y: w.y - 12, r: 260, t: 0, max: 1 });
      tdSfx("kul");
    }
  }
  if (tdDrz("prd4") && co(12)) {
    const w = drzNaj("prd");
    if (w) {
      for (const e of zyw.sort((a, b) => b.hp - a.hp).slice(0, 3))
        (TD.rings.push({ k: "beam", x: e.x + 14, y: e.y - 190, x2: e.x, y2: e.y, t: 0, max: 0.4, c: "grom" }, { k: "slam", x: e.x, y: e.y, r: 26, t: 0, max: 0.5 }), tdWtor(e, 2 * drzSila(w), w));
      tdSfx("slam");
    }
  }
  if (tdDrz("pod4") && co(15) && TD.towers.some((q) => drzRod(q, "pod"))) {
    for (const e of TD.enemies) if (e.hp > 0 && !TD_EN[e.t].boss) (tdKnock(e, 50), TD.rings.push({ k: "gej", x: e.x, y: e.y, r: 18, t: 0, max: 0.6 }));
    tdSfx("pod");
  }
}
