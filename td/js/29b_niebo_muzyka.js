// 29b_niebo_muzyka.js — Little Bean Defense: podniebna muzyka z warstwami (menu, budowa, fala, boss) – trzy melodie w LBD_SONGS,
// grana jest ta o numerze LBD_SONG. Granie: musTick(faza, boss), w grze woła je tdMusicTick (pętla w 99_start).
// Zapis: jeden krok = ósemka; takt ma „n” kroków (6 = karuzela na 6/8, 8 = na cztery). Melodia: "nuta:ile kroków", „-” to pauza, „|” dzieli takty.
// Układ utworu: A A2 B A2, potem 8 taktów samego akompaniamentu (oddech) i od nowa. Boss ma własne 8 taktów w molu.
// e / be – długość kroku w sekundach (zwykle / boss); inst – instrument melodii (box, marimba, whistle).
const LBD_SONG = 0;
const LBD_SONGS = [
  {
    name: "Skoczne obłoczki",
    inst: "marimba",
    n: 8,
    e: 0.2,
    be: 0.175,
    ch: { A: "C G Am F C G F G", A2: "C G Am F C F G C", B: "F C G Am F C Dm G7", X: "Am F Dm E Am C Dm E7" },
    mel: {
      A: "E5:1 G5:1 -:1 G5:1 A5:2 G5:2|D5:1 G5:1 -:1 B5:1 A5:2 G5:2|C6:2 B5:1 A5:1 G5:2 E5:2|F5:1 A5:1 -:1 A5:1 G5:2 F5:2|E5:1 G5:1 -:1 G5:1 C6:2 G5:2|B5:2 A5:1 G5:1 D5:2 G5:2|A5:1 A5:1 -:1 C6:1 A5:2 F5:2|G5:3 F5:1 D5:4",
      A2: "E5:1 G5:1 -:1 G5:1 A5:2 G5:2|D5:1 G5:1 -:1 B5:1 A5:2 G5:2|C6:2 B5:1 A5:1 G5:2 E5:2|F5:1 A5:1 -:1 A5:1 G5:2 F5:2|E5:1 G5:1 -:1 C6:1 E6:2 C6:2|D6:2 C6:1 A5:1 F5:2 A5:2|B5:1 B5:1 -:1 D6:1 B5:2 G5:2|C6:3 G5:1 C6:2 -:2",
      B: "A5:3 G5:1 F5:2 A5:2|G5:3 E5:1 C5:4|B5:3 A5:1 G5:2 B5:2|C6:2 B5:2 A5:4|A5:1 C6:1 -:1 C6:1 A5:2 C6:2|G5:1 C6:1 -:1 C6:1 G5:2 E5:2|F5:2 A5:2 D6:2 C6:2|B5:2 A5:2 G5:2 D5:2",
      X: "A5:1 A5:1 -:1 C6:1 B5:2 A5:2|A5:1 A5:1 -:1 C6:1 A5:2 F5:2|F5:2 A5:1 F5:1 D5:4|E5:2 G#5:2 B5:4|C6:2 B5:1 A5:1 E5:4|G5:2 C6:2 E6:2 C6:2|D6:2 C6:2 A5:2 F5:2|E5:2 G#5:2 B5:2 D6:2",
    },
  },
  {
    name: "Latawce nad ogrodem",
    inst: "whistle",
    n: 8,
    e: 0.2,
    be: 0.175,
    ch: { A: "D Bm G A D Bm Em A", A2: "D Bm G A D Bm A7 D", B: "G A F#m Bm G D Em A7", X: "Bm G Em F# Bm D Em F#7" },
    mel: {
      A: "F#5:3 E5:1 D5:2 A4:2|B4:2 D5:2 F#5:4|G5:3 F#5:1 E5:2 D5:2|E5:6 -:2|F#5:3 G5:1 A5:2 F#5:2|B5:3 A5:1 F#5:4|G5:2 F#5:2 E5:2 B4:2|C#5:2 E5:4 -:2",
      A2: "F#5:3 E5:1 D5:2 A4:2|B4:2 D5:2 F#5:4|G5:3 F#5:1 E5:2 D5:2|E5:6 -:2|A5:3 B5:1 D6:2 A5:2|B5:2 A5:2 F#5:4|G5:2 F#5:2 E5:2 C#5:2|D5:6 -:2",
      B: "B4:2 D5:2 G5:3 F#5:1|E5:2 C#5:2 A4:4|A4:2 C#5:2 F#5:3 E5:1|D5:2 F#5:2 B4:4|B4:2 D5:2 B5:3 A5:1|A5:2 F#5:2 D5:4|E5:2 G5:2 F#5:2 E5:2|E5:4 C#5:2 E5:2",
      X: "F#5:3 E5:1 D5:2 B4:2|B4:2 D5:2 G5:4|G5:3 F#5:1 E5:2 B4:2|C#5:4 A#4:4|F#5:3 G5:1 F#5:2 D5:2|A5:3 F#5:1 D5:4|E5:2 G5:2 B5:2 G5:2|A#5:4 F#5:4",
    },
  },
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
    noteAt(f, t, Math.max(0.9, 1.5 * d), v, "sine", 0, musBus, 0.003);
    noteAt(2 * f, t, 0.5, 0.3 * v, "sine", 0, musBus, 0.003);
    noteAt(5.4 * f, t, 0.07, 0.12 * v, "sine", 0, musBus, 0.002);
  },
  // marimba: ciepłe, sprężyste „tok”
  marimba(f, t, d, v) {
    noteAt(f, t, 0.42, 1.25 * v, "sine", 0, musBus, 0.004);
    noteAt(2 * f, t, 0.25, 0.3 * v, "triangle", 0, musBus, 0.004);
    noteAt(4 * f, t, 0.07, 0.2 * v, "sine", 0, musBus, 0.002);
  },
  // wesołe pogwizdywanie: krótkie, z lekkim podjazdem do dźwięku
  whistle(f, t, d, v) {
    noteAt(0.97 * f, t, 0.05, 0.25 * v, "sine", f, musBus, 0.01);
    noteAt(f, t + 0.01, 0.85 * d + 0.12, 0.8 * v, "sine", 0, musBus, 0.025);
    noteAt(2 * f, t + 0.01, 0.6 * d + 0.08, 0.16 * v, "sine", 0, musBus, 0.02);
    noteAt(f, t, 0.18, 0.4 * v, "triangle", 0, musBus, 0.004);
  },
};
function musHarp(f, t, v) {
  noteAt(f, t, 0.75, v, "triangle", 0, musBus, 0.004);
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
const MUS = { song: LBD_SONG, st: 0, next: 0, e: 0, boss: false, mix: Object.assign({}, MUS_MIX[0]), chord: null };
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
function musTick(ph, boss) {
  if (!AC || AC.state !== "running" || musOff) return void (MUS.next = 0);
  const now = AC.currentTime;
  if (MUS.next < now) MUS.next = now + 0.08; // start albo powrót po przerwie – bez nadrabiania nut
  while (MUS.next < now + 0.25) musStep(ph, boss);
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
      noteAt(mF(p), t, e * S.n * 1.15, 0.016 * m.pad, "triangle", 0, musBus, e * 1.6);
      noteAt(mF(p) * 1.004, t, e * S.n * 1.15, 0.012 * m.pad, "sine", 0, musBus, e * 2);
    });
  // harfa: fala w górę i w dół; w bossie krótki, uparty motyw
  const up = S.n === 6 ? [0, 1, 2, 4, 2, 1] : [0, 1, 2, 3, 4, 3, 2, 1];
  musHarp(mF(b ? c.harp[[0, 2, 1, 2][i % 4]] : c.harp[up[i]]), t, 0.02 * m.harp * (i % 2 ? 0.75 : 1));
  // ukulele: krótkie akordy na słabe części – to one „podskakują”
  if (S.n === 8 ? i === 2 || i === 5 || i === 6 : i === 2 || i === 5)
    c.pad.forEach((p, j) => noteAt(mF(p + 12), t + 0.012 * j, 0.16, 0.013 * m.strum * (i === 5 && S.n === 8 ? 0.6 : 1), "triangle", 0, musBus, 0.004));
  // bas: krótki i sprężysty, pryma i kwinta na zmianę
  const bn = i === 0 ? c.bass : i === half ? c.bass + 7 : b && i % 2 === 0 ? c.bass + 12 : 0;
  if (bn) {
    noteAt(mF(bn), t, 0.3, 0.04 * m.bass, "triangle", 0, musBus, 0.008);
    noteAt(mF(bn + 12), t, 0.2, 0.012 * m.bass, "sine", 0, musBus, 0.008);
  }
  // melodia; w fali cichutko podwojona oktawę wyżej
  if (sec !== "-")
    for (const [at, note, len] of bar.notes)
      if (at === i) {
        MUS_INST[S.inst](mF(note), t, len * e, 0.04 * m.mel);
        noteAt(mF(note + 12), t + 0.015, 0.45, 0.009 * m.hi, "sine", 0, musBus, 0.004);
      }
  // perkusja bez niskich uderzeń: piasek, drewienka i lekkie pstryknięcia; boss – dodatkowo bongosy
  const pv = m.perc,
    off = S.n === 8 ? i % 4 === 2 : i === 3;
  noiseHit(t, 0.045, 6000, (i % 2 ? 0.006 : 0.011) * pv, musBus, "highpass", 0, 0.01);
  if (off) noiseHit(t, 0.07, 1900, 0.035 * pv, musBus, "bandpass", 0, 0.003);
  if (i === 0 || (S.n === 8 && (i === 3 || i === 4))) noteAt(i === 3 ? 700 : 520, t, 0.06, 0.016 * pv, "sine", 460, musBus, 0.002);
  if (b && (i % 2 === 0 || i === S.n - 1)) noteAt(i % 4 ? 330 : 262, t, 0.14, 0.03, "sine", i % 4 ? 262 : 208, musBus, 0.003);
  MUS.next += e;
  MUS.st++;
}
// W grze: menu i ekran końca – 0, przerwa – 1, fala – 2; boss, gdy leci Burzowy wieloryb
function tdMusicTick() {
  const ph = TD.L && TD.mode === "build" ? 1 : TD.L && TD.mode === "wave" ? 2 : 0;
  musTick(ph, ph === 2 && TD.enemies.some((e) => TD_EN[e.t].boss && e.hp > 0));
}
