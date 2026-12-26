// 28q_niebo_uklad3.js — Little Bean Defense, mapy w widoku 3/4: barwy stylów (TP_ST) i ustawienie bieżącej mapy (TP – układ, TS – barwy; tpUstaw).
// Układ, trasa i kręgi map: mapa 1 – 28v, mapa 2 – 24d. Rysowanie: 28r (platforma, krzewy), 28s i 28w (budowle), 28t (droga, kaskada), 28u (ruch).
// Styl całej planszy: ziemia, rośliny, kręgi i niebo z jednej rodziny barw, jeden akcent. Wybrana mięta (23.12.2026); podgląd innych: &styl=roz | lawenda
const TP_ST = {
  roz: {
    near: ["#EFA6C5", "#E99CBD"],
    g: "#F0A8C6",
    gL: "255,214,230",
    gD: "206,100,154",
    rim: "#FBD0E1",
    bed: ["#DE86AF", "#C96C9E"],
    sh: "rgba(120,36,96,.28)",
    edge: ["#B9527F", "#CF6F9F"],
    earth: ["#6E4F92", "#8A66AC", "#A07CC0"],
    road: "#D37AA6",
    fol: [
      ["#9A5189", "#A75B93", "#B5679E", "#C174A8"],
      ["#B1609A", "#C06DA4", "#CF7FB0", "#DC92BC"],
      ["#C46A9C", "#D983AE", "#EA9FC2", "#F6BDD5"],
    ],
    leaf: ["#B5578F", "#CC72A4", "#E293BA", "#8E3F78"],
    stem: ["#A05A92", "#C481AE", "#7E4278"],
    bark: ["#94628C", "#B283A6", "#7C5078"],
    bell: ["#8E86E0", "#B5AEF2", "#6E64C4"],
    fl: "#FFFFFF",
    pal: { sky1: "#8E9BE6", sky2: "#99A4EA", sky3: "#A8AEF0", pad: "#8F7FD8", padD: "#6556B0", padIn: "#B9ACEE" },
    cl: ["#8794E0", "#A2AFEB", "#BAC8F4", "#D6E1FB"],
  },
  laka: {
    // mapa 1: ciepła zieleń, błękitne niebo i fioletowa skała jak w pierwotnej mapie; akcent brzoskwiniowy, kręgi fioletowe
    near: ["#B0D17C", "#A4C86E"],
    g: "#AED07B",
    gL: "216,236,170",
    gD: "106,154,62",
    rim: "#D6EC9E",
    bed: ["#8DB752", "#79A648"],
    sh: "rgba(48,84,44,.27)",
    edge: ["#67923E", "#82AE4B"],
    earth: ["#6A65B0", "#8480C6", "#9C98D8"],
    road: "#86B04E",
    fol: [
      ["#437C46", "#4E8A4B", "#5E9A52", "#70A95A"],
      ["#5A9A4A", "#69A950", "#80BB5C", "#9ACB6C"],
      ["#76B050", "#8CC25C", "#A6D26E", "#C4E48A"],
    ],
    leaf: ["#5F9E4C", "#7DB85C", "#A2D073", "#457F45"],
    stem: ["#5F9A4E", "#8ABF66", "#437A44"],
    bark: ["#8A6480", "#A9839B", "#6C4C68"],
    bell: ["#F08FB6", "#FBB9D2", "#D46C98"],
    fl: "#FFFFFF",
    pal: { sky1: "#6DB8F2", sky2: "#8CCBF7", sky3: "#B4DFFB", pad: "#A594E4", padD: "#7263BC", padIn: "#C9BEF5" },
    cl: ["#A5D3F6", "#C4E3FA", "#E0F1FD", "#FFFFFF"],
    oz: {
      rf: "#F7B48F",
      rfL: "#FDD0B0",
      rfLL: "#FFE8D3",
      rfD: "#E08F74",
      rfDD: "#B96C68",
      puch: ["#DF8C98", "#F6B1B3", "#FDD3CD", "#FFF1EA"],
      piw: [
        ["#DE8872", "#F6AF90", "#FDD0B4", "#FFEBDB"],
        ["#DDC6A4", "#F4E4C9", "#FFF6E4", "#FFFFFF"],
      ],
    },
  },
  lawenda: {
    // kręgi różowe (fiolet zginąłby na trawie), dlatego dachy i piwonie są brzoskwiniowe, nie różowe
    near: ["#BCADEA", "#B2A2E4"],
    g: "#B7A6E6",
    gL: "218,207,250",
    gD: "116,96,190",
    rim: "#DDD2F9",
    bed: ["#A08DDA", "#8B78CC"],
    sh: "rgba(58,40,130,.26)",
    edge: ["#6D58B4", "#8672CC"],
    earth: ["#8A6488", "#AA819A", "#C799A8"],
    road: "#907DCF",
    fol: [
      ["#5B53A6", "#675FB3", "#766EC2", "#867FCE"],
      ["#7164BE", "#8174CC", "#9588DA", "#A99DE6"],
      ["#8E7AD2", "#A28FDE", "#B9A8EA", "#D0C3F6"],
    ],
    leaf: ["#7563C0", "#8E7DD2", "#AC9DE4", "#564799"],
    stem: ["#6C62B4", "#938AD2", "#4F4794"],
    bark: ["#84658F", "#A586AE", "#67507A"],
    bell: ["#F08FB6", "#FBB9D2", "#D46C98"],
    fl: "#FFFFFF",
    pal: { sky1: "#F7B7B4", sky2: "#F9C4B8", sky3: "#FBD2BE", pad: "#F29CC0", padD: "#C4688F", padIn: "#FAC8DA", plus: "#D94F8C", plusD: "#9C3468" },
    cl: ["#F3AFB6", "#F9C7C4", "#FCDAD0", "#FFEDE2"],
    oz: {
      rf: "#F7B48F",
      rfL: "#FDD0B0",
      rfLL: "#FFE8D3",
      rfD: "#E08F74",
      rfDD: "#B96C68",
      puch: ["#D98FBE", "#F0B4D3", "#FAD5E6", "#FFF2F8"],
      piw: [
        ["#DE8872", "#F6AF90", "#FDD0B4", "#FFEBDB"],
        ["#D9BFD6", "#F3E1EC", "#FFF5FA", "#FFFFFF"],
      ],
    },
  },
  mieta: {
    near: ["#B0DFC8", "#A5D9C1"],
    g: "#A5DAC3",
    gL: "208,242,222",
    gD: "84,164,146",
    rim: "#CDF0DE",
    bed: ["#83C6AE", "#6AB39D"],
    sh: "rgba(24,84,92,.26)",
    edge: ["#4D9A8C", "#68B3A0"],
    earth: ["#7B6FA8", "#978AC0", "#B0A4D4"],
    road: "#74BBA4",
    fol: [
      ["#2F7078", "#3B8084", "#49908F", "#5AA09A"],
      ["#43907F", "#56A48F", "#6FB8A0", "#8BCBB2"],
      ["#62AF92", "#7CC3A3", "#99D6B6", "#B8E6CB"],
    ],
    leaf: ["#4F9F8C", "#6CB79E", "#92D1B4", "#377C78"],
    stem: ["#4F9680", "#7DBB9C", "#367668"],
    bark: ["#8A6F8C", "#A88CA6", "#6C5470"],
    bell: ["#F08FB6", "#FBB9D2", "#D46C98"],
    fl: "#FFFFFF",
    pal: { sky1: "#A9B4F0", sky2: "#BBBDF3", sky3: "#CFC6F5", pad: "#A594E4", padD: "#7667BC", padIn: "#C9BEF5" },
    cl: ["#A3AEEC", "#BCC6F4", "#D3DBFA", "#EAEFFE"],
  },
};
// Ogród dmuchawców: mięta o ton głębsza i mocniejszy cień pod drogą, bo jasna droga ginęła na jasnej trawie (26.12.2026).
// Kraina Wiatru i Burzowa przełęcz mają barwy ze stylu „mieta”, dlatego to osobny styl.
TP_ST.mietaM = Object.assign({}, TP_ST.mieta, {
  near: ["#8FCDB4", "#7DBFA5"],
  g: "#84C6AC",
  gL: "182,228,205",
  gD: "52,132,118",
  rim: "#B4E2CC",
  bed: ["#65AE95", "#519A83"],
  sh: "rgba(12,62,76,.36)",
  edge: ["#3F8A7E", "#58A392"],
  road: "#55A28A",
});
// Bieżąca mapa: TP – układ, TS – barwy; ustawia tpUstaw (woła skyPal w 28 przy starcie mapy)
let TS = TP_ST.mieta,
  TP = null;
const TP_STYL = TP_ST[(/[?&]styl=(\w+)/.exec(location.search) || [])[1]]; // podgląd innych barw
// Własne rysunki stylu mapy: TP_WLASNE[styl] = { ziemia, droga, kaskada, woda, powietrze, nad } – ziemia i droga dorysowują się po wspólnych, kaskada i woda (ruch) je zastępują;
// powietrze – nad ozdobami (28u), nad – nad ramką z chmur (26c)
const TP_WLASNE = {};
function tpWlasne(co, a) {
  const f = (TP_WLASNE[TD.L.sky.styl] || {})[co];
  if (f) f(a);
  return !!f;
}
// rodzaje ozdób, które w całości rysuje warstwa ruchoma (28u, 30d)
const TP_ZYWE = new Set(["dmOne"]);
function tpUstaw(L) {
  if (!L || !L.sky || !L.sky.top) return;
  TP = L.sky.tp;
  tpBarwy(TP_STYL || TP_ST[L.sky.styl]);
  DM_SPR.clear(); // obrazki ozdób mają barwy poprzedniej mapy
}
// same barwy stylu, bez zmiany mapy (kilka stylów naraz ma ekran krainy, 31b)
function tpBarwy(st) {
  TS = st;
  Object.assign(SKY, TS.pal);
  // rośliny z plików 28m i 28o oraz dachy i piwonie (28s) w barwach stylu
  [DN.leaf, DN.leafL, DN.leafLL, DN.leafD] = TS.leaf;
  [DN.bark, DN.barkL, DN.barkD] = TS.bark;
  [DN.bell, DN.bellL, DN.bellD] = TS.bell;
  [DM.stem, DM.stemL, DM.stemD] = TS.stem;
  Object.assign(OZ, OZ_ROZ, TS.oz || {});
}
