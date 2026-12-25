// 34_tempo.js — Little Bean Defense: krótsze, gęstsze fale (lbd-0.9.88; użytkowniczka: „ładna gra, ale nudna, szybko się nudzi”).
// Pomiar przed zmianą: późna fala trwała 80–150 s, a połowę tego czasu zajmowało dobijanie resztek. Tu: szybsze stwory, skład fali ściśnięty w czasie,
// ostatnie stwory, które się spieszą, i wezwanie następnej fali przed czasem. Karty nagród – 34b, ich ikonki – 34c.
// Szybkość: powolne przyspieszają najbardziej (Chmurak prawie dwa razy). Zdrowie maleje w tej samej proporcji, więc wieża zdąży zadać tyle samo szkody.
for (const t in TD_EN) {
  const d = TD_EN[t],
    sp = Math.round((d.boss ? 12 : 20) + 0.85 * d.sp);
  d.hp = Math.round((d.hp * d.sp) / sp);
  d.sp = sp;
}
// Wszystkie stwory fali w wychodzą w tylu sekundach (krótka fala zostaje bez zmian)
const tdOkno = (w) => Math.min(24, 18 + 0.3 * w);
// Ściska kolejkę i rozstawia bossów w środku fali: gdy lecieli na końcu, gracz długo czekał tylko na nich
function tdScisk(q, w) {
  const boss = [],
    out = [];
  for (let i = 0; i < q.length; i++)
    if (TD_EN[q[i][0]].boss) {
      const g = [q[i]];
      g[0][1] = 0.8;
      if (q[i + 1] && tdRodz(q[i + 1][0]) === "por") g.push(q[++i]);
      boss.push(g);
    } else out.push(q[i]);
  const n = out.length;
  for (let i = boss.length - 1; i >= 0; i--) out.splice(Math.round(n * (0.25 + (0.6 * i) / boss.length)), 0, ...boss[i]);
  const s = out.reduce((a, e) => a + e[1], 0),
    k = Math.min(1, (tdOkno(w) * (q.theme ? 1.2 : 1)) / s); // fala specjalna albo z bossem ma trochę więcej miejsca
  for (const e of out) e[1] *= k;
  out.theme = q.theme;
  return out;
}
// Gdy wszystkie stwory już wyszły, po TD_SPIESZ_OD sekundach ostatnie idą coraz szybciej
const TD_SPIESZ_OD = 6;
const tdSpiesz = (e) => 1 + Math.min(TD_EN[e.t].boss ? 0.4 : 1, 0.08 * Math.max(0, (TD.pusta || 0) - TD_SPIESZ_OD));

// ---------- następna fala przed czasem ----------
// Można ją wezwać, gdy cała fala już wyszła i nie ma w niej bossa. Premia rośnie z liczbą stworów, które zostały na mapie.
const tdWezwijOk = () =>
  TD.mode === "wave" && !TD.queue.length && TD.enemies.length > 0 && !TD.enemies.some((e) => TD_EN[e.t].boss) && (TD.inf ? TD.wave !== TD_FAR : TD.wave < TD.L.waves) && !(TD.inf && kupFala(TD.wave)); // po tej fali przylatuje kupiec (38)
const tdWezwijZl = () => Math.min(40, 10 + 2 * TD.enemies.length) * (kar("wcz") ? 2 : 1);
function tdWezwij() {
  if (!tdWezwijOk()) return;
  const n = tdWezwijZl(),
    z = tdPoFali();
  TD.coins += n;
  tdForkTurn();
  TD.mode = "build"; // tdStartWave zapisuje grę i rusza z następną falą
  tdStartWave();
  if (kar("wcz")) TD.odw = 10;
  tdMsg(`Fala ${TD.wave} przed czasem! +${n + z.zl} monet`, 2.2);
  tdSfx("coin");
}
// Premia za przetrwaną falę (tdSim, 25 i wezwanie przed czasem)
function tdPoFali() {
  qEvt("wave", 1);
  if (TD.inf) tdInfSave();
  uczPoFali(); // stwory się uczą (36)
  prPoFali(); // obrażenia wież (37)
  const zl = tdWaveBonus(TD.L, TD.wave) + tdMocMonety() + drzMonety() + kartPoFali(), // „Skarbonka” altany (24g), karty (34b)
    en = tdAddEn(TD.inf ? (TD.wave % 5 ? 2 : 4) : 1); // po 20. fali więcej ◆, bo kosztują nimi poziomy 5–7 (33)
  TD.coins += zl;
  return { zl, en };
}
function tdWezwijBtn(y, h) {
  if (!tdWezwijOk() || TD.cel || TD.wce) return; // w czasie celowania jest tu podpowiedź (34d)
  const w = 126,
    x = VW - 192 - w;
  tdBtn(x, y, w, h, `Fala ${TD.wave + 1}  +${tdWezwijZl()}`, tdWezwij, { primary: 1, ico: "play", fs: 13 });
  tdIco("coin", x + w - 14, y + 5, 0.9);
}
