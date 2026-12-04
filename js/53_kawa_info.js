// 53_kawa_info.js — Kraina kawy: przycisk „i” pod przyciskiem restartu (#kwiBtn → okienko #kwiP, wygląd jak #bestP
// w Podwodnej twierdzy – style w `style_b.css`). Dwie zakładki: „Broń i zbieranie” (poziomy broni, obrażenia, Wybuch espresso,
// ziarna, bonusy, fale specjalne) i „Stwory” (stwory bieżącego etapu: zdrowie w tej fali, ostrzał, nurkowanie, boss).
// Gdy okienko jest otwarte w czasie etapu, gra stoi (kwInfoPause wołane z updateKW w `48`).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

let KWinfo = { open: false, tab: 0, key: "" };
function kwInfoOn() {
  const rst = $("rstBtn");
  return 4 === BI && !menuOpen && KW && "play" === KW.mode && KW.st && rst && "none" !== rst.style.display;
}
function kwInfoPause() {
  return KWinfo.open && kwInfoOn();
}
function kwInfoClose() {
  KWinfo.open = false;
  kwInfoTick();
}
// ---------- ikonki rysowane tymi samymi funkcjami co w grze ----------
const KWI_IMG = {};
function kwInfoIco(key, draw) {
  if (KWI_IMG[key] !== undefined) return KWI_IMG[key];
  const c = document.createElement("canvas"),
    keep = ctx;
  c.width = c.height = 64;
  try {
    ctx = c.getContext("2d");
    ctx.translate(32, 32);
    draw();
    KWI_IMG[key] = c.toDataURL();
  } catch (e) {
    KWI_IMG[key] = "";
  } finally {
    ctx = keep;
  }
  return KWI_IMG[key];
}
const kwiImg = (src, cls) => (src ? `<img class="${cls || "bIco"}" src="${src}" alt="">` : "");
const kwiSym = (k) => kwiImg(kwInfoIco("s:" + k, () => kwIco(k, 0, 0, 26)));
function kwiEn(k, pal) {
  return kwiImg(
    kwInfoIco("e:" + k + ":" + pal, () => {
      const r = KW_EN[k].r;
      ctx.scale(19 / r, 19 / r);
      kwEnemy({ k, x: 0, y: 2, v: pal, ph: 0, hit: 0, al: 1, spin: 0.4, t: 0, st: "form" });
    })
  );
}
function kwiBoss(k) {
  return kwiImg(
    kwInfoIco("b:" + k, () => {
      const D = KW_BOSS[k];
      ctx.scale(26 / Math.max(D.hw, D.hh) / 1.25, 26 / Math.max(D.hw, D.hh) / 1.25);
      KW_BDRAW[k]({ k, x: 0, y: 0, ph: 0, hit: 0, hw: D.hw, hh: D.hh, t: 0, act: null, mx: 0, dead: 0, dt: 0 }, 0);
    })
  );
}
const kwN = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
// ---------- zakładka 1: broń i zbieranie ----------
const kwiAv = (img) => `<span class="bAv">${img}</span>`;
function kwInfoGunHTML() {
  const p = KW.pl,
    perS = 1 / KW_FIRE;
  const lv = [];
  for (let i = 1; i <= KW_LVMAX; i++) {
    const n = KW_GUNS[i - 1].length,
      cur = p.lv === i;
    lv.push(
      `<div class="${cur ? "cur" : i > p.lv ? "dim" : ""}">${cur ? "<em>teraz</em>" : ""}<u>poz. ${i}</u><span class="dots">${"<i></i>".repeat(n)}</span><b>${kwN(n * perS)}/s</b><small>${i < KW_LVMAX ? KW_LVNEED[i] + " 🫘 dalej" : "max"}</small></div>`
    );
  }
  const need = p.lv < KW_LVMAX ? KW_LVNEED[p.lv] : KW_MAXBEANS,
    have = p.lv < KW_LVMAX ? KW.beans : KW.maxB,
    now =
      p.lv < KW_LVMAX
        ? `Ziarna do poziomu ${p.lv + 1}: <b>${have}/${need}</b>`
        : `Najwyższy poziom! Ziarna do +1 sera: <b>${have}/${need}</b>`;
  const bon = Object.keys(KW_BON)
    .map((k) => {
      const B = KW_BON[k],
        t = B.t ? `<em>${B.t} s</em>` : `<em class="later">od razu</em>`;
      return `<div class="bRow"><div class="bTop">${kwiAv(kwiSym(k))}<b>${B.n}</b>${t}</div><div class="bTxt">${KWI_BON[k] || B.sub}</div></div>`;
    })
    .join("");
  return `<div class="bH">☕ Broń</div>
<div class="bRow"><div class="bStats">${infoSt("sh", "☕", KW_GUNS[p.lv - 1].length, "strumienie")}${infoSt("hp", "💥", 1, "na ziarno")}${infoSt("sp", "⏱️", String(KW_FIRE).replace(".", ",") + " s", "co tyle strzał")}${infoSt("gd", "📈", p.lv + "/" + KW_LVMAX, "poziom")}</div><div class="bTxt">${now}</div><div class="kwBar"><i style="width:${Math.round((100 * have) / need)}%"></i></div></div>
<div class="kwLv">${lv.join("")}</div>
<div class="bNote">Kropki = strumienie ziaren, liczba = obrażenia na sekundę. Trafienie zabiera 1 serce i <b>1 poziom broni</b> (zebrane ziarna zostają). W walce z bossem broń nie traci poziomu.</div>
<div class="bH">✨ Wybuch espresso</div>
<div class="bRow"><div class="bTop">${kwiAv(kwiSym("power"))}<b>Wybuch espresso</b><em>${KW.pow}/${KW_POWMAX} ładunki</em></div><div class="bStats">${infoSt("hp", "💥", 4, "każdemu stworkowi")}${infoSt("lv", "👑", "6%", "zdrowia bossa")}${infoSt("sh", "🧹", "wszystkie", "pociski znikają")}</div><div class="bTxt">Przycisk na dole ekranu (albo spacja). Na start etapu masz ${KW_POW0} ładunek, najwyżej ${KW_POWMAX}.</div></div>
<div class="bH">🫘 Co zbierasz</div>
<div class="bRow"><div class="bTop">${kwiAv(kwiSym("beans"))}<b>Ziarna kawy</b></div><div class="bTxt">Wypadają z pokonanych stworków (i z bossa co kilkanaście trafień). Podnoszą poziom broni. Działają tylko w tym biegu.</div></div>
<div class="bRow"><div class="bTop">${kwiAv(kwiSym("gold"))}<b>Złote ziarno</b><em>+1 ser</em></div><div class="bTxt">Najwięcej na ${KW_GOLD}. fali – zestrzel złote ziarna lecące bokiem.</div></div>
<div class="bRow"><div class="bTop">${kwiAv(kwiSym("cheese"))}<b>Ser</b><em>+${KW_PERWAVE} za falę</em></div><div class="bTxt">Za wygraną premia ${KW_WIN[KW.lv]} sera${KW.hard ? ", a w Podwójnym espresso wszystko ×1,5" : ""}.</div></div>
<div class="bH">🎁 Bonusy</div><div class="bLeg">Wypadają czasem z pokonanych stworków – zawsze ze świecącego na złoto stworka w każdej fali.</div>${bon}
<div class="bH">🌊 Fale</div><div class="bRow"><div class="bStats">${infoSt("sp", "🍯", KW_RAIN + ".", "karmelowy deszcz")}${infoSt("gd", "✨", KW_GOLD + ".", "złote ziarna")}${infoSt("lv", "👑", KW_WAVES + ".", "boss")}</div><div class="bTxt">Krople karmelu najpierw zbierają się u góry ekranu – wtedy uciekaj spod nich.</div></div>`;
}
const KWI_BON = {
  dbl: "Dwa dodatkowe strumienie ziaren po bokach (+8 obrażeń na sekundę).",
  mill: "Strzały o 40% częściej.",
  shield: "Przyjmie jedno trafienie zamiast serca.",
  sugar: "Nietykalność – możesz taranować stworki, każdy ginie od razu.",
  turbo: "Szybszy lot i o ok. 28% szybsze strzały.",
  gold: "+1 ser.",
  heart: `+1 serce (najwyżej ${KW_HPMAX}).`,
  power: `+1 ładunek Wybuchu espresso (najwyżej ${KW_POWMAX}).`,
};
// ---------- zakładka 2: stwory ----------
const KWI_EN = {
  ziarno: "Najczęściej nurkuje w stronę statku.",
  babeczka: "Zrzuca karmelowe krople prosto w dół.",
  filizanka: "Strzela mlekiem lekko w twoją stronę – często.",
  slajm: "Po pokonaniu dzieli się na 2 małe slajmy.",
  slajmik: "Malutki, leci w stronę statku.",
  paczek: "Krąży w szyku i strzela dwiema jagodami naraz.",
  cukier: "Po pokonaniu rozpada się na 2 okruchy.",
  kostka: "Malutki okruch, leci w stronę statku.",
  motyl: "Faluje na boki i chętnie nurkuje.",
  anyz: "Spada od razu w dół i skręca do statku.",
  duch: "Znika i wraca – przezroczysty jest nietykalny. Strzela wachlarzem 3 pianek.",
  zlote: "Nie rani. Leci bokiem – zestrzel je, zostawia +1 ser.",
};
const KWI_SHOT = { milk: "mleko", car: "karmel", berry: "2 jagody", foam: "3 pianki" };
function kwInfoEnHTML() {
  const st = KW.st,
    li = KW.lv,
    wv = Math.max(1, Math.min(KW_WAVES - 1, KW.wave || 1)),
    first = {};
  KW_WDEF[li].forEach((w, n) => {
    for (const g of w) {
      const k = g[0];
      first[k] === undefined && (first[k] = n + 1);
      const s = KW_EN[k].split;
      s && first[s] === undefined && (first[s] = n + 1);
    }
  });
  first.zlote = KW_GOLD;
  const now = {};
  for (const g of KW_WDEF[li][wv - 1] || []) (now[g[0]] = 1), KW_EN[g[0]].split && (now[KW_EN[g[0]].split] = 1);
  wv === KW_GOLD && (now.zlote = 1);
  const ks = Object.keys(first).sort((a, b) => (now[b] ? 1 : 0) - (now[a] ? 1 : 0) || first[a] - first[b]);
  const rows = ks
    .map((k) => {
      const d = KW_EN[k],
        hp = Math.max(1, Math.round(d.hp * st.hp * (1 + 0.04 * (wv - 1)))),
        sh = d.sh ? infoSt("lv", "🎯", "~" + kwN(d.fr / (st.fire * (1 + 0.05 * wv))) + " s", KWI_SHOT[d.sh]) : infoSt("lv", "🎯", "–", "nie strzela"),
        dv = infoSt("sp", "🪂", d.dv ? (d.dv >= 1.4 ? "często" : d.dv >= 0.8 ? "czasem" : "rzadko") : "–", "nurkuje"),
        tag = now[k] ? `<em>w tej fali</em>` : `<em class="later">${first[k] <= wv ? "nie w tej fali" : "od fali " + first[k]}</em>`;
      return `<div class="bRow${now[k] ? "" : " dim"}"><div class="bTop">${kwiAv(kwiEn(k, st.pal))}<b>${d.n}</b>${tag}</div><div class="bStats">${infoSt("hp", "❤️", hp, "zdrowie")}${infoSt("arm", "🛡️", "–", "pancerz")}${sh}${dv}${infoSt("gd", "🫘", d.bean || "–", "ziarna")}</div><div class="bTxt">${KWI_EN[k] || ""}</div></div>`;
    })
    .join("");
  const BK = st.boss,
    BD = KW_BOSS[BK],
    bhp = Math.round(BD.hp * (KW.hard ? KW_HARD.boss : 1));
  const boss = `<div class="bRow${KW.boss ? "" : " dim"}"><div class="bTop">${kwiAv(kwiBoss(BK))}<b>${BD.n}</b><em class="${KW.boss ? "" : "later"}">${KW.boss ? "teraz" : "fala " + KW_WAVES}</em></div><div class="bStats">${infoSt("hp", "❤️", bhp, "zdrowie")}${infoSt("arm", "🛡️", "–", "pancerz")}${infoSt("lv", "⚡", 3, "fazy")}</div><div class="bTxt">Co 1/3 zdrowia wpada w złość: nowe ataki i więcej pocisków, a w ostatniej fazie przywołuje pomocników (${KW_EN[BD.min].n.toLowerCase()}). Przy każdej zmianie fazy wypada bonus, a co kilkanaście trafień ziarno.</div></div>`;
  return `<div class="bLeg">Zdrowie = ile ziaren trzeba trafić. 🎯 – co ile sekund strzela i czym.</div><div class="bH">👾 Stworki etapu</div>${rows}<div class="bH">👑 Boss etapu</div>${boss}<div class="bNote">Stworki nie mają pancerza – każde ziarno zabiera 1 zdrowia. Z każdą falą mają trochę więcej zdrowia i strzelają częściej${KW.hard ? ". W Podwójnym espresso mają ×1,5 zdrowia" : ""}. Zderzenie ze stworkiem zabiera serce (stworek dostaje 2 obrażenia).</div>`;
}
function kwInfoTabs() {
  return `<div class="bTabs"><button data-t="0" class="${KWinfo.tab ? "" : "on"}">☕ Broń i zbieranie</button><button data-t="1" class="${KWinfo.tab ? "on" : ""}">👾 Stwory</button></div>`;
}
function kwInfoTick() {
  const b = $("kwiBtn"),
    p = $("kwiP");
  if (!b || !p) return;
  const on = kwInfoOn();
  b.style.display = on ? "flex" : "none";
  b.classList.toggle("on", !!(on && KWinfo.open));
  if (!on || !KWinfo.open) {
    on || (KWinfo.open = false);
    p.style.display = "none";
    KWinfo.key = "";
    return;
  }
  p.style.display = "block";
  const key = [KWinfo.tab, KW.lv, KW.wave, KW.pl.lv, KW.beans, KW.maxB, KW.pow, !!KW.boss].join(":");
  if (key === KWinfo.key) return;
  KWinfo.key = key;
  const sub = `${KW.st.n}${KW.hard ? " · Podwójne espresso" : ""} · fala ${Math.max(1, KW.wave)}/${KW_WAVES}`;
  p.innerHTML = `<div class="bHead"><b>${KWinfo.tab ? "Stwory" : "Broń"}</b><span><i>${sub}</i></span><button id="kwiX" aria-label="Zamknij">✕</button></div>${kwInfoTabs()}<div class="bPause">⏸ Gra stoi, dopóki czytasz – dotknij gry, żeby wrócić</div><div id="kwiBox" class="pgBox">${KWinfo.tab ? kwInfoEnHTML() : kwInfoGunHTML()}</div><div class="rnav" id="kwiNav"></div>`;
  pgLay("kwi", 1); // strony zamiast przewijania (55)
  $("kwiX").onclick = () => ((KWinfo.open = false), kwInfoTick());
  for (const t of p.querySelectorAll(".bTabs button")) t.onclick = () => ((KWinfo.tab = +t.dataset.t), kwInfoTick());
}
(() => {
  const b = $("kwiBtn"),
    p = $("kwiP");
  if (!b || !p) return;
  b.onclick = (e) => {
    e.stopPropagation();
    KWinfo.open = !KWinfo.open;
    KWinfo.open && KW && (KW.drag = null);
    kwInfoTick();
  };
  for (const el of [b, p]) el.addEventListener("pointerdown", (e) => e.stopPropagation());
  setInterval(kwInfoTick, 250);
})();
