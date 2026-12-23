// 29b_niebo_muzyka.js — Little Bean Defense: podniebna muzyka z warstwami (menu, budowa, fala, boss) – trzy melodie w LBD_SONGS,
// grana jest ta o numerze LBD_SONG. Granie: musTick(faza, boss), w grze woła je tdMusicTick (pętla w 99_start).
// Zapis: jeden krok = ósemka; takt ma „n” kroków (6 = walc, 8 = na cztery). Melodia: "nuta:ile kroków", „-” to pauza, „|” dzieli takty.
// Układ utworu: A A2 B A2, potem 8 taktów samej harfy (oddech) i od nowa. Boss ma własne 8 taktów w molu.
// e / be – długość kroku w sekundach (zwykle / boss); inst – instrument melodii (box, flute, glass).
const LBD_SONG = 1;
const LBD_SONGS = [
  {
    name: "Kołysanka obłoków",
    inst: "box",
    n: 6,
    e: 0.27,
    be: 0.205,
    ch: { A: "F Dm Bb C F Am Bb C7", A2: "F Dm Bb C F Dm C7 F", B: "Bb Am Gm F Bb Am Gm C7", X: "Dm Bb Gm A7 Dm F Gm A7" },
    mel: {
      A: "A4:2 C5:2 F5:2|A5:4 F5:2|G5:3 F5:1 D5:2|C5:6|A4:2 C5:2 F5:2|G5:4 E5:2|F5:3 D5:1 Bb4:2|C5:6",
      A2: "A4:2 C5:2 F5:2|A5:4 F5:2|G5:3 F5:1 D5:2|C5:6|A5:2 Bb5:2 C6:2|A5:4 F5:2|G5:2 Bb5:2 E5:2|F5:6",
      B: "D5:2 F5:2 Bb5:2|A5:4 E5:2|G5:3 A5:1 Bb5:2|A5:6|D5:2 F5:2 D6:2|C6:4 A5:2|Bb5:2 A5:2 G5:2|E5:4 G5:2",
      X: "D5:2 F5:2 A5:2|Bb5:3 A5:1 F5:2|G5:3 F5:1 D5:2|E5:4 C#5:2|A4:2 D5:2 F5:2|A5:4 C6:2|Bb5:2 A5:2 G5:2|A5:4 C#5:2",
    },
  },
  {
    name: "Latawce nad ogrodem",
    inst: "flute",
    n: 8,
    e: 0.285,
    be: 0.22,
    ch: { A: "D Bm G A D Bm Em A", A2: "D Bm G A D Bm A7 D", B: "G A F#m Bm G D Em A7", X: "Bm G Em F# Bm D Em F#7" },
    mel: {
      A: "F#5:3 E5:1 D5:2 A4:2|B4:2 D5:2 F#5:4|G5:3 F#5:1 E5:2 D5:2|E5:6 -:2|F#5:3 G5:1 A5:2 F#5:2|B5:3 A5:1 F#5:4|G5:2 F#5:2 E5:2 B4:2|C#5:2 E5:4 -:2",
      A2: "F#5:3 E5:1 D5:2 A4:2|B4:2 D5:2 F#5:4|G5:3 F#5:1 E5:2 D5:2|E5:6 -:2|A5:3 B5:1 D6:2 A5:2|B5:2 A5:2 F#5:4|G5:2 F#5:2 E5:2 C#5:2|D5:6 -:2",
      B: "B4:2 D5:2 G5:3 F#5:1|E5:2 C#5:2 A4:4|A4:2 C#5:2 F#5:3 E5:1|D5:2 F#5:2 B4:4|B4:2 D5:2 B5:3 A5:1|A5:2 F#5:2 D5:4|E5:2 G5:2 F#5:2 E5:2|E5:4 C#5:2 E5:2",
      X: "F#5:3 E5:1 D5:2 B4:2|B4:2 D5:2 G5:4|G5:3 F#5:1 E5:2 B4:2|C#5:4 A#4:4|F#5:3 G5:1 F#5:2 D5:2|A5:3 F#5:1 D5:4|E5:2 G5:2 B5:2 G5:2|A#5:4 F#5:4",
    },
  },
  {
    name: "Kryształowe niebo",
    inst: "glass",
    n: 8,
    e: 0.335,
    be: 0.235,
    ch: { A: "Cmaj7 Am7 Fmaj7 G6 Em7 Am7 Dm7 Gsus", A2: "Cmaj7 Am7 Fmaj7 G6 Fmaj7 Em7 Dm7 Cadd9", B: "Fmaj7 G6 Em7 Am7 Fmaj7 G6 Dm7 Gsus", X: "Am Fmaj7 Dm E Am C Dm E7" },
    mel: {
      A: "E5:4 G5:2 B5:2|A5:6 G5:2|E5:4 C5:2 E5:2|D5:8|G5:4 B5:2 D6:2|C6:6 B5:2|A5:4 F5:2 A5:2|G5:8",
      A2: "E5:4 G5:2 B5:2|A5:6 G5:2|E5:4 C5:2 E5:2|D5:8|A5:4 C6:2 A5:2|G5:6 E5:2|F5:2 E5:2 D5:4|C5:8",
      B: "C6:3 B5:1 A5:4|B5:3 A5:1 G5:4|G5:2 E5:2 B4:4|C5:2 E5:2 A5:4|C6:3 B5:1 A5:2 C6:2|D6:4 B5:4|A5:2 G5:2 F5:2 E5:2|D5:6 -:2",
      X: "A4:2 C5:2 E5:4|F5:3 E5:1 C5:4|D5:2 F5:2 A5:4|G#5:6 E5:2|A5:3 G5:1 E5:4|G5:2 E5:2 C5:4|F5:2 E5:2 D5:2 F5:2|E5:4 G#4:4",
    },
  },
];
// ---------- odczyt zapisu ----------
const MUS_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
  MUS_Q = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 6: [0, 4, 7, 9], sus: [0, 5, 7], add9: [0, 2, 4, 7] },
  mF = (m) => 440 * Math.pow(2, (m - 69) / 12);
const musPc = (s) => MUS_PC[s[0]] + (s[1] === "#" ? 1 : s[1] === "b" ? -1 : 0);
// "F#m7" → bas (36–47), akord w środku (55–66), składniki harfy od 57 w górę
function musChord(s) {
  const len = s[1] === "#" || s[1] === "b" ? 2 : 1,
    pc = musPc(s) + 12,
    pcs = MUS_Q[s.slice(len)].map((q) => (pc + q) % 12),
    harp = [];
  for (let m = 57; harp.length < 6; m++) if (pcs.includes(m % 12)) harp.push(m);
  return { bass: 36 + (pc % 12), pad: pcs.map((p) => 55 + ((p + 5) % 12)), harp };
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
  // flet: miękkie wejście, lekkie drżenie i odrobina oddechu
  flute(f, t, d, v) {
    v *= 0.62; // flet brzmi ciągle, więc ciszej niż dzwonki
    const o = AC.createOscillator(),
      o2 = AC.createOscillator(),
      g2 = AC.createGain(),
      l = AC.createOscillator(),
      lg = AC.createGain(),
      g = AC.createGain();
    o.type = "sine";
    o2.type = "triangle";
    o.frequency.value = o2.frequency.value = f;
    g2.gain.value = 0.35;
    l.frequency.value = 4.8;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(0.006 * f, t + 0.35);
    l.connect(lg);
    lg.connect(o.frequency);
    lg.connect(o2.frequency);
    g.gain.value = 0;
    g.gain.setValueAtTime(1e-4, t);
    g.gain.linearRampToValueAtTime(v, t + 0.06);
    g.gain.setValueAtTime(v, t + Math.max(0.07, 0.7 * d));
    g.gain.linearRampToValueAtTime(1e-4, t + d + 0.08);
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(musBus);
    for (const x of [o, o2, l]) x.start(t), x.stop(t + d + 0.12);
    noiseHit(t, 0.12, 2 * f, 0.12 * v, musBus, "bandpass", 0, 0.03);
  },
  // szklane dzwonki: długie wybrzmiewanie, dwa lekko rozstrojone tony
  glass(f, t, d, v) {
    noteAt(f, t, 1.4 * d + 0.9, 0.8 * v, "sine", 0, musBus, 0.006);
    noteAt(1.003 * f, t, 1.4 * d + 0.9, 0.45 * v, "sine", 0, musBus, 0.006);
    noteAt(3 * f, t, 0.6, 0.12 * v, "sine", 0, musBus, 0.004);
  },
};
function musHarp(f, t, v) {
  noteAt(f, t, 0.75, v, "triangle", 0, musBus, 0.004);
  noteAt(2 * f, t, 0.3, 0.25 * v, "sine", 0, musBus, 0.003);
}
// ---------- granie ----------
// Głośność warstw w fazach: 0 menu, 1 budowa, 2 fala. Między fazami warstwy przechodzą płynnie (ok. jednego taktu).
const MUS_MIX = [
  { mel: 0.75, pad: 1, harp: 0.3, bass: 0.35, perc: 0, hi: 0 },
  { mel: 0.9, pad: 0.8, harp: 0.9, bass: 0.8, perc: 0.12, hi: 0 },
  { mel: 1, pad: 0.7, harp: 1, bass: 1, perc: 1, hi: 1 },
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
    goalE = b ? S.be : S.e * [1.08, 1, 0.94][ph],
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
  // bas (oktawa wyżej cicho, żeby było go słychać na głośniku telefonu)
  const bn = b ? (i % 2 === 0 ? c.bass : 0) : i === 0 ? c.bass : i === half && S.n === 8 ? c.bass + 7 : 0;
  if (bn) {
    const d = e * (b ? 1.7 : half);
    noteAt(mF(bn), t, d, 0.055 * m.bass, "sine", 0, musBus, 0.015);
    noteAt(mF(bn + 12), t, d, 0.022 * m.bass, "triangle", 0, musBus, 0.015);
  }
  // melodia; w fali cichutko podwojona oktawę wyżej
  if (sec !== "-")
    for (const [at, note, len] of bar.notes)
      if (at === i) {
        MUS_INST[S.inst](mF(note), t, len * e, 0.04 * m.mel);
        noteAt(mF(note + 12), t + 0.015, 0.45, 0.009 * m.hi, "sine", 0, musBus, 0.004);
      }
  // perkusja: miękki bęben, drewienka i piasek; boss – kotły
  const pv = m.perc;
  noiseHit(t, 0.05, 6500, (i % 2 ? 0.012 : 0.006) * pv, musBus, "highpass", 0, 0.012);
  if (b) {
    if (i === 0 || i === half) noteAt(i ? 98 : 131, t, 0.45, 0.085, "sine", i ? 65 : 82, musBus, 0.004);
    if (i === S.n - 1) noteAt(131, t, 0.25, 0.045, "sine", 98, musBus, 0.004);
    noiseHit(t + e / 2, 0.03, 7500, 0.005, musBus, "highpass");
  } else {
    if (i === 0 || (S.n === 8 && i === 5)) noteAt(120, t, 0.2, 0.06 * pv, "sine", 55, musBus, 0.003);
    if (S.n === 8 ? i === 2 || i === 6 : i === 2 || i === 4) noteAt(i === 6 || i === 4 ? 620 : 780, t, 0.06, 0.014 * pv, "sine", 540, musBus, 0.002);
  }
  MUS.next += e;
  MUS.st++;
}
// W grze: menu i ekran końca – 0, przerwa – 1, fala – 2; boss, gdy leci Burzowy wieloryb
function tdMusicTick() {
  const ph = TD.L && TD.mode === "build" ? 1 : TD.L && TD.mode === "wave" ? 2 : 0;
  musTick(ph, ph === 2 && TD.enemies.some((e) => TD_EN[e.t].boss && e.hp > 0));
}
