// 29b_niebo_muzyka.js — Little Bean Defense: podniebna muzyka z warstwami (menu, budowa, fala, boss) – melodie w LBD_SONGS,
// numer melodii ma mapa w polu „song” (bez pola gra nr 0, Wiatraczkowa karuzela – wybór użytkowniczki 23.12.2026), ekran wyboru map – LBD_MENU_SONG.
// Granie: musTick(faza, boss, melodia), w grze woła je tdMusicTick (pętla w 99_start).
// Zapis: jeden krok = ósemka; takt ma „n” kroków (6 = karuzela na 6/8, 8 = na cztery). Melodia: "nuta:ile kroków", „-” to pauza, „|” dzieli takty.
// Układ utworu: A A2 B A2, potem 8 taktów samego akompaniamentu (oddech) i od nowa. Boss ma własne 8 taktów w molu.
// e / be – długość kroku w sekundach (zwykle / boss); inst – instrument melodii (box – pozytywka, flet, kalimba, krople).
const LBD_MENU_SONG = 2; // Nasionka na wietrze: spokojna kalimba na ekran wyboru
const LBD_SONGS = [
  {
    name: "Wiatraczkowa karuzela",
    inst: "box",
    n: 6,
    e: 0.185,
    be: 0.16,
    ch: { A: "G C G D G Em C D", A2: "G C G D G C D7 G", B: "Em Bm C G Em A7 D D7", X: "Em C Am B Em G Am B7" },
    mel: {
      A: "D5:1 G5:1 B5:1 D6:2 B5:1|E5:2 G5:1 C6:2 G5:1|B5:2 G5:1 D5:3|A5:2 B5:1 A5:2 F#5:1|D5:1 G5:1 B5:1 D6:2 B5:1|E6:2 D6:1 B5:2 G5:1|C6:2 B5:1 A5:2 E5:1|D5:1 F#5:1 A5:1 D6:3",
      A2: "D5:1 G5:1 B5:1 D6:2 B5:1|E5:2 G5:1 C6:2 G5:1|B5:2 G5:1 D5:3|A5:2 B5:1 A5:2 F#5:1|D5:1 G5:1 B5:1 D6:2 B5:1|E6:2 D6:1 C6:2 G5:1|A5:1 B5:1 C6:1 A5:2 F#5:1|G5:3 D5:2 -:1",
      B: "G5:2 B5:1 E6:3|D6:2 B5:1 F#5:3|E5:2 G5:1 C6:3|B5:2 A5:1 G5:3|G5:2 B5:1 E6:2 B5:1|C#6:2 B5:1 A5:2 G5:1|F#5:2 A5:1 D6:3|C6:2 A5:1 F#5:2 D5:1",
      X: "E5:1 G5:1 B5:1 E6:2 B5:1|C6:2 B5:1 G5:3|A5:2 C6:1 E6:2 C6:1|B5:2 F#5:1 D#5:3|E5:1 G5:1 B5:1 E6:2 B5:1|D6:2 B5:1 G5:3|C6:2 B5:1 A5:2 E5:1|F#5:2 A5:1 D#6:3",
    },
  },
  // --- 1: mapa 2, 2: ekran wyboru map, 3: mapa 3 (użytkowniczce podobają się wszystkie, 23.12.2026) ---
  {
    name: "Taniec dmuchawców",
    inst: "flet",
    n: 8,
    e: 0.19,
    be: 0.165,
    ch: { A: "F Dm Bb C F Dm Gm C", A2: "F Dm Bb C F Bb C7 F", B: "Bb C Am Dm Gm C F C7", X: "Dm Bb Gm A Dm F Gm A7" },
    mel: {
      A: "A5:1 C6:2 A5:1 F5:2 C5:2|D5:1 F5:1 A5:2 G5:1 F5:3|D5:1 F5:1 Bb5:2 A5:1 Bb5:1 D6:2|C6:3 Bb5:1 G5:4|A5:1 C6:2 A5:1 F5:2 C5:2|D5:1 F5:1 A5:2 D6:2 C6:2|Bb5:2 A5:1 G5:1 D5:2 G5:2|E5:1 G5:1 C6:2 Bb5:1 G5:1 E5:2",
      A2: "A5:1 C6:2 A5:1 F5:2 C5:2|D5:1 F5:1 A5:2 G5:1 F5:3|D5:1 F5:1 Bb5:2 A5:1 Bb5:1 D6:2|C6:3 Bb5:1 G5:4|A5:1 C6:2 A5:1 F5:2 C5:2|D6:2 Bb5:1 F5:1 G5:2 Bb5:2|C6:1 Bb5:1 G5:2 E5:2 G5:2|F5:3 A5:1 F5:2 -:2",
      B: "D6:3 C6:1 Bb5:2 F5:2|E6:3 D6:1 C6:2 G5:2|C6:2 E6:1 C6:1 A5:4|A5:1 D6:1 F6:2 E6:1 D6:3|D6:2 Bb5:1 G5:1 Bb5:2 D6:2|C6:2 G5:1 E5:1 G5:2 C6:2|A5:1 Bb5:1 C6:2 A5:2 F5:2|G5:2 Bb5:2 E5:2 C5:2",
      X: "D5:1 F5:1 A5:1 D6:2 A5:1 F5:2|D6:2 Bb5:1 F5:1 Bb5:4|G5:1 Bb5:1 D6:3 Bb5:1 G5:2|A5:2 C#6:1 E6:1 C#6:4|D5:1 F5:1 A5:1 D6:2 A5:1 F5:2|C6:2 A5:1 F5:1 C6:2 A5:2|Bb5:2 A5:1 G5:1 D5:2 G5:2|E5:1 G5:1 A5:2 C#6:4",
    },
  },
  {
    name: "Nasionka na wietrze",
    inst: "kalimba",
    n: 8,
    e: 0.18,
    be: 0.16,
    ch: { A: "D A Bm G D A G A", A2: "D A Bm G D Bm A7 D", B: "G A F#m Bm G A D A", X: "Bm G Em F# Bm D Em F#7" },
    mel: {
      A: "F#5:3 A5:3 D6:2|C#6:3 B5:1 A5:2 E5:2|D5:3 F#5:3 B5:2|A5:1 B5:2 G5:1 D5:4|F#5:3 A5:3 D6:2|E6:3 D6:1 C#6:2 A5:2|B5:1 D6:2 B5:1 G5:2 B5:2|A5:4 E5:2 -:2",
      A2: "F#5:3 A5:3 D6:2|C#6:3 B5:1 A5:2 E5:2|D5:3 F#5:3 B5:2|A5:1 B5:2 G5:1 D5:4|F#5:3 A5:3 D6:2|D6:3 C#6:1 B5:2 F#5:2|G5:1 A5:1 C#6:2 E6:1 C#6:1 A5:2|D6:4 A5:2 -:2",
      B: "B5:3 D6:3 G5:2|C#6:3 E6:3 A5:2|C#6:2 A5:1 F#5:1 A5:4|B5:1 C#6:1 D6:2 F#6:4|D6:3 B5:3 G5:2|C#6:3 A5:3 E5:2|F#5:1 A5:1 D6:2 C#6:1 D6:3|E6:2 C#6:2 A5:2 E5:2",
      X: "B5:3 F#5:3 D5:2|D6:3 B5:3 G5:2|E5:1 G5:1 B5:2 E6:2 B5:2|A#5:3 C#6:3 F#5:2|B5:3 D6:3 F#6:2|A5:3 F#5:3 D5:2|G5:2 B5:2 E6:2 D6:2|C#6:3 A#5:3 F#5:2",
    },
  },
  {
    name: "Skaczące krople",
    inst: "krople",
    n: 8,
    e: 0.17,
    be: 0.15,
    ch: { A: "C G Am F C G F G", A2: "C G Am F C F G7 C", B: "F G Em Am Dm G C G7", X: "Am F Dm E Am C Dm E7" },
    mel: {
      A: "E5:1 G5:1 C6:1 -:1 E6:1 D6:1 C6:2|D6:1 B5:1 G5:1 -:1 D5:2 G5:2|C5:1 E5:1 A5:1 -:1 C6:1 B5:1 A5:2|A5:1 G5:1 F5:1 -:1 C5:2 F5:2|E5:1 G5:1 C6:1 -:1 E6:1 D6:1 C6:2|D6:1 E6:1 D6:1 B5:1 G5:4|A5:1 C6:1 F6:2 E6:1 C6:1 A5:2|G5:1 A5:1 B5:2 D6:2 G5:2",
      A2: "E5:1 G5:1 C6:1 -:1 E6:1 D6:1 C6:2|D6:1 B5:1 G5:1 -:1 D5:2 G5:2|C5:1 E5:1 A5:1 -:1 C6:1 B5:1 A5:2|A5:1 G5:1 F5:1 -:1 C5:2 F5:2|E5:1 G5:1 C6:1 -:1 E6:1 D6:1 C6:2|F6:2 E6:1 C6:1 A5:2 C6:2|B5:1 D6:1 F6:1 D6:1 B5:2 G5:2|C6:3 G5:1 C6:2 -:2",
      B: "C6:3 A5:1 F5:2 A5:2|D6:3 B5:1 G5:2 B5:2|E6:2 B5:2 G5:4|C6:1 B5:1 A5:2 E5:4|F5:1 A5:1 D6:2 C6:1 A5:1 F5:2|B5:1 D6:1 G5:2 B5:4|E6:2 C6:1 G5:1 E5:2 G5:2|F5:2 D5:2 G5:2 B5:2",
      X: "A5:1 C6:1 E6:1 -:1 C6:1 A5:1 E5:2|F5:1 A5:1 C6:1 -:1 A5:4|D6:1 A5:1 F5:1 -:1 D5:2 F5:2|E5:1 G#5:1 B5:1 -:1 E6:4|A5:1 C6:1 E6:1 -:1 C6:1 A5:1 E5:2|G5:2 C6:2 E6:2 C6:2|F6:2 D6:1 A5:1 F5:4|E5:1 G#5:1 B5:1 D6:1 B5:4",
    },
  },
];
// ---------- odczyt zapisu ----------
const MUS_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
  MUS_Q = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 6: [0, 4, 7, 9], sus: [0, 5, 7], add9: [0, 2, 4, 7] },
  mF = (m) => 440 * Math.pow(2, (m - 69) / 12);
const musPc = (s) => MUS_PC[s[0]] + (s[1] === "#" ? 1 : s[1] === "b" ? -1 : 0);
// "F#m7" → bas (47–58, niżej głośnik telefonu charczy), akord w środku (55–66), składniki harfy od 57 w górę
function musChord(s) {
  const len = s[1] === "#" || s[1] === "b" ? 2 : 1,
    pc = musPc(s) + 12,
    pcs = MUS_Q[s.slice(len)].map((q) => (pc + q) % 12),
    harp = [];
  for (let m = 57; harp.length < 6; m++) if (pcs.includes(m % 12)) harp.push(m);
  return { bass: 47 + ((pc + 1) % 12), pad: pcs.map((p) => 55 + ((p + 5) % 12)), harp };
}
function musParse(song) {
  if (song.bars) return song;
  song.bars = {};
  for (const k in song.ch) {
    const mel = song.mel[k].split("|");
    song.bars[k] = song.ch[k].split(" ").map((c, i) => {
      let at = 0;
      const notes = [];
      for (const x of mel[i].split(" ")) {
        const [nm, d] = x.split(":");
        if (nm !== "-") notes.push([at, 12 * (+nm.slice(-1) + 1) + musPc(nm), +d]);
        at += +d;
      }
      return { ch: musChord(c), notes };
    });
  }
  return song;
}
// ---------- instrumenty (f, t, d – długość, v – głośność) ----------
const MUS_INST = {
  // pozytywka: czysty ton i krótki metaliczny błysk
  box(f, t, d, v) {
    noteAt(f, t, 0.8, v, "sine", 0, musBus, 0.008);
    noteAt(2 * f, t, 0.45, 0.25 * v, "sine", 0, musBus, 0.008);
  },
  // flet: miękkie wejście, nuta trwa tyle, ile ma w zapisie
  flet(f, t, d, v) {
    const l = Math.max(0.34, 1.5 * d);
    noteAt(f, t, l, 1.1 * v, "sine", 0, musBus, 0.035);
    noteAt(2 * f, t, 0.8 * l, 0.14 * v, "sine", 0, musBus, 0.045);
  },
  // kalimba: ciepły, okrągły ton z cichą oktawą niżej
  kalimba(f, t, d, v) {
    noteAt(f, t, 0.7, v, "sine", 0, musBus, 0.012);
    noteAt(f / 2, t, 0.5, 0.3 * v, "sine", 0, musBus, 0.018);
    noteAt(3 * f, t, 0.16, 0.05 * v, "sine", 0, musBus, 0.01);
  },
  // krople: krótkie i lekkie
  krople(f, t, d, v) {
    noteAt(f, t, d > 0.4 ? 0.7 : 0.38, v, "sine", 0, musBus, 0.01);
    noteAt(2 * f, t, 0.28, 0.18 * v, "sine", 0, musBus, 0.01);
  },
};
function musHarp(f, t, v) {
  noteAt(f, t, 0.6, v, "sine", 0, musBus, 0.008);
  noteAt(2 * f, t, 0.3, 0.25 * v, "sine", 0, musBus, 0.003);
}
// ---------- granie ----------
// Głośność warstw w fazach: 0 menu, 1 budowa, 2 fala. Między fazami warstwy przechodzą płynnie (ok. jednego taktu).
const MUS_MIX = [
  { mel: 0.8, pad: 0.5, harp: 0.5, strum: 0.35, bass: 0.6, perc: 0.15, hi: 0 },
  { mel: 0.95, pad: 0.4, harp: 0.6, strum: 0.9, bass: 0.9, perc: 0.55, hi: 0 },
  { mel: 1, pad: 0.35, harp: 0.8, strum: 1, bass: 1, perc: 1, hi: 1 },
];
const MUS_FORM = ["A", "A2", "B", "A2", "-"];
const MUS = { song: LBD_MENU_SONG, st: 0, next: 0, e: 0, boss: false, mix: Object.assign({}, MUS_MIX[0]), chord: null };
// Losowy dźwięk bieżącego akordu, o oct oktaw wyżej – odgłosy wież pasują do muzyki (gdy muzyka milczy – pentatonika)
function musTone(oct) {
  const c = !musOff && MUS.chord ? MUS.chord.harp.slice(0, 4) : [62, 64, 66, 69];
  return mF(c[Math.floor(Math.random() * c.length)] + 12 * oct);
}
function musRestart(song) {
  MUS.song = song;
  MUS.st = 0;
  MUS.e = 0;
  MUS.chord = null;
}
// Start muzyki: chwilka na rozruch głośnika, potem 0,9 s narastania (bez tego początek „wybuchał”; dawne 3 s brzmiały jak brak dźwięku)
function musFadeIn(now) {
  const g = musBus.gain;
  g.cancelScheduledValues(now);
  g.setTargetAtTime(0, now, 0.05);
  g.setValueAtTime(0, now + 0.15);
  g.linearRampToValueAtTime(lbdGain("mus"), now + 1.05);
  MUS.next = now + 0.2;
  MUS.st = 0;
}
function musTick(ph, boss, song) {
  if (!AC || AC.state !== "running" || musOff) return void (MUS.next = 0);
  const now = AC.currentTime;
  if ((song || 0) !== MUS.song) {
    musRestart(song || 0); // inna mapa: stara melodia cichnie, nowa narasta
    MUS.boss = false;
    MUS.next = 0;
  }
  if (!MUS.next) musFadeIn(now);
  if (MUS.next < now) MUS.next = now + 0.08; // start albo powrót po przerwie – bez nadrabiania nut
  while (MUS.next < now + 0.6) musStep(ph, boss); // zapas na chwilę, gdy telefon rysuje dużo stworów
}
function musStep(ph, boss) {
  const S = musParse(LBD_SONGS[MUS.song]),
    t = MUS.next;
  // boss wchodzi i odchodzi na mocną część taktu, od początku swojej melodii
  if (boss !== MUS.boss && MUS.st % (S.n / 2) === 0) {
    MUS.boss = boss;
    MUS.st = 0;
  }
  const b = MUS.boss,
    i = MUS.st % S.n,
    barN = Math.floor(MUS.st / S.n),
    sec = b ? "X" : MUS_FORM[Math.floor(barN / 8) % MUS_FORM.length],
    bar = S.bars[sec === "-" ? "A" : sec][barN % 8],
    c = bar.ch,
    want = MUS_MIX[b ? 2 : ph],
    m = MUS.mix,
    goalE = b ? S.be : S.e * [1.12, 1, 0.94][ph],
    half = S.n / 2;
  MUS.e += (goalE - MUS.e) * (MUS.e ? 0.25 : 1);
  for (const k in m) m[k] += (want[k] - m[k]) * 0.2;
  const e = MUS.e;
  MUS.chord = c;
  // tło: długi, miękki akord
  if (i === 0)
    c.pad.forEach((p) => {
      noteAt(mF(p), t, e * S.n * 1.15, 0.022 * m.pad, "sine", 0, musBus, e * 1.6);
    });
  // harfa: fala w górę i w dół; w bossie krótki, uparty motyw
  const up = S.n === 6 ? [0, 1, 2, 4, 2, 1] : [0, 1, 2, 3, 4, 3, 2, 1];
  musHarp(mF(b ? c.harp[[0, 2, 1, 2][i % 4]] : c.harp[up[i]]), t, 0.02 * m.harp * (i % 2 ? 0.75 : 1));
  // akompaniament: miękkie akordy na słabe części. Nuty RÓWNO razem – rozłożone co 12 ms brzmiały jak „prrrt”
  if (S.n === 8 ? i === 2 || i === 6 : i === 2 || i === 5)
    c.pad.slice(0, 3).forEach((p) => noteAt(mF(p + 12), t, 0.24, 0.015 * m.strum, "sine", 0, musBus, 0.018));
  // bas: miękki, pryma i kwinta na zmianę
  const bn = i === 0 ? c.bass : i === half ? c.bass + 7 : b && i % 2 === 0 ? c.bass + 12 : 0;
  if (bn) {
    noteAt(mF(bn), t, 0.42, 0.026 * m.bass, "sine", 0, musBus, 0.045); // miękkie wejście – nagłe brzmiało jak „puch” w mikrofon
    noteAt(mF(bn + 12), t, 0.34, 0.012 * m.bass, "sine", 0, musBus, 0.035);
  }
  // melodia; w fali cichutko podwojona oktawę wyżej
  if (sec !== "-")
    for (const [at, note, len] of bar.notes)
      if (at === i) {
        MUS_INST[S.inst](mF(note), t, len * e, 0.04 * m.mel);
        noteAt(mF(note + 12), t + 0.015, 0.45, 0.009 * m.hi, "sine", 0, musBus, 0.004);
      }
  // rytm: tylko miękkie, ciche drewienka – żadnego szumu w muzyce (szumowe „pstryk” drażniło uszy)
  const pv = m.perc;
  if (i === 0 || i === half) noteAt(i ? 660 : 523, t, 0.09, 0.012 * pv, "sine", 0, musBus, 0.006);
  if (b && i % 2 === 0) noteAt(i % 4 ? 392 : 330, t, 0.14, 0.018, "sine", 0, musBus, 0.008);
  MUS.next += e;
  MUS.st++;
}
// W grze: menu i ekran końca – 0, przerwa – 1, fala – 2; boss, gdy leci Burzowy wieloryb
function tdMusicTick() {
  const ph = TD.L && TD.mode === "build" ? 1 : TD.L && TD.mode === "wave" ? 2 : 0;
  musTick(ph, ph === 2 && TD.enemies.some((e) => TD_EN[e.t].boss && e.hp > 0), TD.L ? TD.L.song : LBD_MENU_SONG);
}
