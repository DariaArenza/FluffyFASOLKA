// 33c_nowe_stwory.js — Little Bean Defense: rysunki nowych stworów późnych fal (dane i moce w 33): kom Kometka, zol Tęczowy żółw,
// cma Księżycowa ćma, zuk Meteorowy żuk i boss setnej fali smo Nocny Smok. Tu też ich znikanie, tarcza na stworach (skyEnTar) i kręgi mocy.
// Styl jak w 28k i 28l: płaskie plamy, bez konturu, cień od spodu, jasny odblask u góry, wszystkie patrzą w prawo.
const NS_TECZA = ["#FF8FA3", "#FFC46B", "#FFE98A", "#8FE0B0", "#8CC8F7"];
// zamknięty kształt z punktów i krzywych: f rysuje ścieżkę
function nsPath(c, f) {
  ctx.fillStyle = c;
  ctx.beginPath();
  f();
  ctx.fill();
}
Object.assign(SKY_EN, {
  // Kometka: gwiazdka z buzią, za nią warkocz z trzech płomieni
  kom(e) {
    const t = CALM ? 0 : T,
      w = (i) => 1.8 * Math.sin(9 * t + (e.ph || 0) + i * 1.7);
    [
      ["#5C7BE8", 27, 7.5],
      ["#6FC7F7", 21, 5.6],
      ["#E3F8FF", 14, 3.6],
    ].forEach(([c, l, h], i) => {
      nsPath(c, () => {
        ctx.moveTo(3, -h);
        ctx.quadraticCurveTo(-l * 0.5, -h - 1 + w(i), -l, -3 + w(i + 1));
        ctx.quadraticCurveTo(-l * 0.72, 0, -l * 0.86, 4 + w(i + 2));
        ctx.quadraticCurveTo(-l * 0.4, h + 1, 3, h);
      });
    });
    // gwiazda o miękkich ramionach
    const star = (c, r, dy) => {
      ctx.fillStyle = ctx.strokeStyle = c;
      ctx.lineWidth = 4;
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -1.35 + (i * Math.PI) / 5,
          d = i % 2 ? r * 0.62 : r;
        ctx.lineTo(3 + d * Math.cos(a), dy + d * Math.sin(a));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    star("#E79A2B", 9.4, 1.2);
    star("#FFC93E", 9.2, 0);
    skyEl("#FFE99A", 1, -4, 5, 3, -0.3);
    skyEnEye(3.6, -0.4, 1.8);
    skyEnEye(8.6, -0.4, 1.7);
    skyEl("#FF8F7A", 1.2, 2.8, 1.7, 1.1);
    skyEl("#FF8F7A", 10, 2.8, 1.3, 1);
    // zadziorna mina
    ctx.strokeStyle = "#9A5418";
    ctx.lineCap = "round";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(6, 2, 2, 0.4, 2.7);
    ctx.moveTo(1.4, -4.4);
    ctx.lineTo(4.4, -3.2);
    ctx.moveTo(10.6, -4.2);
    ctx.lineTo(8.2, -3.2);
    ctx.stroke();
  },
  // Tęczowy żółw: skorupa z tęczowych łuków, na niej kryształ, który błyska przed rzuceniem tarczy
  zol(e) {
    const t = CALM ? 0 : T,
      st = Math.sin(5 * t + (e.ph || 0)),
      near = e.tarCd !== undefined && e.tarCd < 1 ? 1 - Math.max(0, e.tarCd) : 0;
    // łapki i ogonek
    for (const [x, s] of [
      [-9, 1],
      [8, -1],
    ])
      (skyEl("#3E8F86", x + 1.6 * s * st, 9, 4, 3.4), skyEl("#5DB9A8", x + 1.6 * s * st, 8.2, 3.8, 3));
    skyEnPoly("#5DB9A8", [-14, 4, -21, 7 + st, -14, 8]);
    // głowa
    skyEl("#3E8F86", 17, 1.4, 6.6, 6.2);
    skyEl("#6FCBB7", 17, 0.2, 6.4, 6);
    skyEl("#A9E8D6", 15.6, -3, 3, 1.6, -0.3);
    skyEnEye(18.6, -0.8, 1.8);
    skyEl("#FF9E9E", 16, 3, 1.7, 1.1);
    ctx.strokeStyle = "#2C6B64";
    ctx.lineWidth = 1.1;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(19.4, 2.4, 1.8, 0.3, 2.4);
    ctx.stroke();
    // skorupa: łuki tęczy jeden w drugim
    const dome = (c, r, h) => nsPath(c, () => (ctx.moveTo(-1 - r, 6), ctx.ellipse(-1, 6, r, h, 0, Math.PI, 0)));
    dome("#8A6FC4", 15.6, 18.4);
    NS_TECZA.forEach((c, i) => dome(c, 15 - 2.6 * i, 17.4 - 3 * i));
    dome("#F7FBFF", 2.6, 3.4);
    skyEl("rgba(255,255,255,.55)", -7.4, -6, 4.4, 1.9, -0.75);
    ctx.fillStyle = "#7459B4";
    rr(-17, 4.6, 32, 4, 2);
    ctx.fill();
    ctx.fillStyle = "#A78FE0";
    rr(-17, 4, 32, 2.8, 1.4);
    ctx.fill();
    // kryształ na szczycie
    if (near) ((ctx.fillStyle = `rgba(200,240,255,${0.65 * near})`), circ(-1, -15, 9));
    skyEnPoly("#4FA8E6", [-1, -21, 3.4, -15.4, -1, -10, -5.4, -15.4]);
    skyEnPoly("#CDF1FF", [-1, -21, -1, -10, -5.4, -15.4]);
  },
  // Księżycowa ćma: puchate ciałko, skrzydła z sierpami księżyca, czułki jak piórka
  cma(e) {
    const t = CALM ? 0.4 : T,
      fl = Math.sin(7 * t + (e.ph || 0)),
      near = e.leczCd !== undefined && e.leczCd < 1 ? 1 - Math.max(0, e.leczCd) : 0;
    const wing = (back) => {
      ctx.save();
      ctx.translate(back ? 2 : -2, -3);
      ctx.scale(1, back ? 0.86 : 1);
      ctx.rotate((back ? 0.3 : -0.1) + 0.2 * fl);
      const c = back ? ["#3F5FA8", "#5E83CF", "#8FB0EC"] : ["#4F74C4", "#8DB4F0", "#C6DEFF"];
      // dolny płat z ogonkiem, górny płat, jasny brzeg
      nsPath(c[0], () => (ctx.moveTo(0, 2), ctx.bezierCurveTo(-8, 2, -17, 7, -20, 17), ctx.bezierCurveTo(-11, 16, -3, 11, 1, 4)));
      nsPath(c[0], () => (ctx.moveTo(2, 2), ctx.bezierCurveTo(-4, -10, -13, -19, -23, -18), ctx.bezierCurveTo(-24, -7, -15, 4, 0, 5)));
      nsPath(c[1], () => (ctx.moveTo(1, 1), ctx.bezierCurveTo(-4, -9, -12, -17.4, -21.4, -16.6), ctx.bezierCurveTo(-21.6, -7, -13, 1.6, 0, 3)));
      nsPath(c[2], () => (ctx.moveTo(-3, -4), ctx.bezierCurveTo(-8, -12, -14, -16.4, -21.4, -16.6), ctx.bezierCurveTo(-16, -13.6, -9, -8, -3, -4)));
      if (!back) {
        // sierp księżyca na skrzydle
        ctx.fillStyle = near ? "#FFFBE0" : "#FFE9A3";
        circ(-12.4, -7.4, 3.8);
        ctx.fillStyle = c[1];
        circ(-10.8, -8.2, 3.2);
      }
      ctx.restore();
    };
    if (near) ((ctx.fillStyle = `rgba(190,255,214,${0.4 * near})`), circ(0, -4, 21));
    wing(true);
    // ciałko
    skyEl("#B9A9DB", -1, 4.6, 5.4, 8.4, 0.5);
    skyEl("#F2ECFF", -0.6, 3.6, 5.2, 8, 0.5);
    for (const [x, y] of [
      [-4, 7.4],
      [-2.2, 4],
    ])
      skyEl("#CDBDEB", x, y, 4, 1.1, 0.5);
    wing(false);
    // kołnierz z puchu i głowa
    skyEnPuff(3, -2, 8, "#FFFFFF", "#D8CFF2");
    skyEl("#CFC0EE", 6.6, -6.2, 6, 5.7);
    skyEl("#F8F4FF", 6.4, -7, 5.8, 5.4);
    for (const x of [5.4, 10]) skyEnEye(x, -6.6, 1.9);
    skyEl("#FFB3C7", 3.4, -4.2, 1.6, 1);
    ctx.strokeStyle = "#6E86C9";
    ctx.lineCap = "round";
    for (const [x, a] of [
      [4, -0.35],
      [8.4, 0.3],
    ]) {
      ctx.save();
      ctx.translate(x, -11.6);
      ctx.rotate(a + 0.06 * fl);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -8.4);
      for (let i = 1; i < 4; i++) (ctx.moveTo(-2.6 + 0.4 * i, -2.4 * i - 1.6), ctx.lineTo(0, -2.4 * i), ctx.lineTo(2.6 - 0.4 * i, -2.4 * i - 1.6));
      ctx.stroke();
      ctx.restore();
    }
  },
  // Meteorowy żuk: rogaty żuk z boku – sześć zgiętych nóżek, głowa z rozwidlonym rogiem i czułkami, przedplecze i gładkie, błyszczące pokrywy.
  // Po pęknięciu pancerza (e.pek) otwiera pokrywy jak do startu, wystawia skrzydełka i przyspiesza (pomysł użytkowniczki).
  zuk(e) {
    const t = CALM ? 0 : T,
      st = Math.sin((e.pek ? 16 : 8) * t + (e.ph || 0));
    // nóżki: udo w górę do kolana, goleń w dół, stopka
    const legs = (c, dx, w, s0) => {
      ctx.strokeStyle = c;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.lineWidth = w;
      ctx.beginPath();
      for (const [x, k, s] of [
        [-13, -3.4, 1],
        [-4, -2.6, -1],
        [6, 3, 1],
      ]) {
        const m = 1.5 * s * s0 * st,
          X = x + dx;
        ctx.moveTo(X, 7.4);
        ctx.lineTo(X + k + m * 0.5, 6.6 - 0.5 * Math.abs(m));
        ctx.lineTo(X + k * 1.45 + m, 11);
        ctx.lineTo(X + k * 1.45 + m + 2.2, 11.4);
      }
      ctx.stroke();
    };
    legs("#2C2649", 3.4, 1.9, -1);
    // pokrywy zamknięte: jedna gładka kopuła, bez wzorów (kratery, gwiazdki, pasek i kolec odrzucone)
    const kopula = () => (ctx.moveTo(1, 8.4), ctx.bezierCurveTo(2, 2, 2.4, -7, 0, -10.4), ctx.bezierCurveTo(-9, -14.6, -23.4, -10.6, -24.4, 4.6), ctx.quadraticCurveTo(-24.4, 8.4, -20, 8.4));
    // kształt w kolorze cienia, a na nim ten sam podniesiony o dy – zostaje cień od spodu
    const zCieniem = (cien, c, dy, f) => (nsPath(cien, f), ctx.save(), ctx.beginPath(), f(), ctx.clip(), ctx.translate(0, dy), nsPath(c, f), ctx.restore());
    if (e.pek) {
      // otwarte do lotu: dwie uniesione pokrywy, dwa drżące skrzydełka i jasny odwłok w paski
      const odwlok = () => (ctx.moveTo(2, 8.4), ctx.bezierCurveTo(3, 2, 3, -3, 1, -6), ctx.bezierCurveTo(-8, -8, -19.6, -4.6, -21.4, 4), ctx.quadraticCurveTo(-21.4, 8.4, -17, 8.4));
      const listek = () => (ctx.moveTo(2, 2.4), ctx.bezierCurveTo(1, -7, -15, -11.4, -24.6, -1.6), ctx.bezierCurveTo(-25.6, 0.6, -24, 2.6, -21, 3), ctx.quadraticCurveTo(-9, 5.4, 2, 2.4));
      const pokrywa = (a, k, cien, c) => (
        ctx.save(),
        ctx.translate(1.5, -7.6),
        ctx.rotate(a),
        ctx.scale(k, k),
        zCieniem(cien, c, -1.3, listek),
        k === 1 && skyEl("#B7ACE8", -12, -6.6, 4.2, 0.9, 0.06),
        ctx.restore()
      );
      const skrzydlo = (a, c, l) => (
        ctx.save(),
        ctx.translate(1, -6),
        ctx.rotate(a + 0.09 * st),
        nsPath(c, () => (ctx.moveTo(1, 0), ctx.bezierCurveTo(-8, -5, 4 - l, -7.4, -l, -1), ctx.bezierCurveTo(1 - l, 4, -10, 4, 1, 1))),
        ctx.restore()
      );
      pokrywa(1.28, 0.94, "#2F2853", "#463D72");
      skrzydlo(0.62, "rgba(200,222,255,.85)", 27);
      zCieniem("#8C80C9", "#C4B9F0", -1, odwlok);
      ctx.strokeStyle = "#A498DC";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (const x of [-5, -10.4, -15.4]) (ctx.moveTo(x, -5 - 0.16 * (x + 5)), ctx.quadraticCurveTo(x - 2.2, 1, x - 0.8, 6.2));
      ctx.stroke();
      skrzydlo(0.24, "rgba(236,245,255,.93)", 28);
      pokrywa(0.86, 1, "#3A3263", "#6A5FA6");
    } else {
      zCieniem("#3A3263", "#6A5FA6", -1.2, kopula);
      skyEl("#B7ACE8", -9.6, -9.4, 5, 1.3, -0.05);
      skyEl("#B7ACE8", -17.4, -6.6, 1.5, 1, -0.7);
    }
    legs("#463D72", 0, 2.4, 1);
    // przedplecze: równe z pokrywami
    nsPath("#3A3263", () => (ctx.moveTo(-1, 8.4), ctx.bezierCurveTo(1.6, 2, 1.6, -6, -0.6, -11), ctx.bezierCurveTo(7, -12, 13.4, -6, 13, 7.4), ctx.quadraticCurveTo(6, 9.6, -1, 8.4)));
    nsPath("#544A8A", () => (ctx.moveTo(0.6, 7), ctx.bezierCurveTo(2.8, 1, 2.6, -6, 1, -10.2), ctx.bezierCurveTo(7.4, -10.4, 12.4, -5, 12.2, 5.8), ctx.quadraticCurveTo(6, 7.8, 0.6, 7)));
    skyEl("#9A8FD4", 6, -7, 2.6, 1, 0.45);
    // długi róg: zwęża się ku górze i kończy dwoma szpicami, końce jaśniejsze
    nsPath(
      "#3A3263",
      () => (
        ctx.moveTo(14, 0),
        ctx.quadraticCurveTo(20.4, -3, 20.6, -9),
        ctx.quadraticCurveTo(19.6, -11.6, 16.8, -13),
        ctx.quadraticCurveTo(20.6, -13.6, 22.6, -11.6),
        ctx.quadraticCurveTo(24.6, -13.4, 25, -17),
        ctx.quadraticCurveTo(27.6, -12, 25, -7.6),
        ctx.quadraticCurveTo(23.6, -1.6, 18.6, 1.6)
      ),
    );
    nsPath(
      "#F7B267",
      () => (
        ctx.moveTo(20.3, -11),
        ctx.quadraticCurveTo(19, -12.4, 16.8, -13),
        ctx.quadraticCurveTo(20.6, -13.6, 22.6, -11.6),
        ctx.quadraticCurveTo(24.6, -13.4, 25, -17),
        ctx.quadraticCurveTo(27.3, -12.6, 25.4, -8.6),
        ctx.quadraticCurveTo(22.6, -8.4, 20.3, -11)
      ),
    );
    // dwa cienkie czułki z buławkami
    ctx.strokeStyle = "#3A3263";
    ctx.lineWidth = 0.9;
    for (const [x, y] of [
      [26.4, -2.6],
      [27, 1.2],
    ]) {
      ctx.beginPath();
      ctx.moveTo(18.6, 0.6);
      ctx.quadraticCurveTo(23, y - 2, x, y + 0.4 * st);
      ctx.stroke();
      ctx.fillStyle = "#F7B267";
      circ(x, y + 0.4 * st, 1.1);
    }
    // głowa
    skyEl("#3A3263", 15, 3.8, 6, 5.4);
    skyEl("#6A5FA6", 15, 2.9, 5.8, 5.1);
    ctx.fillStyle = "#FFF6E3";
    circ(16.8, 1.8, 2.9);
    skyEnEye(17.3, 2, 1.9);
    skyEl("#F28CA8", 13.6, 5.4, 1.7, 1);
    if (e.pek) {
      // zawzięta brew
      ctx.strokeStyle = "#2C2649";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(13.8, -1.6);
      ctx.lineTo(19.4, 0.4);
      ctx.stroke();
    }
  },
  // Nocny Smok: długi smok z nocnych obłoków, gwiazdy na grzbiecie, skrzydła jak niebo o zmierzchu, księżyc między rogami
  smo(e) {
    const t = CALM ? 0.3 : T,
      f = e.faza || 0,
      sw = Math.sin((f === 2 ? 3.4 : 2) * t + (e.ph || 0)),
      fl = Math.sin((f === 2 ? 5.5 : 3.2) * t + (e.ph || 0)),
      ready = e.stunCd !== undefined && e.stunCd < 1 ? 1 - Math.max(0, e.stunCd) : 0,
      zar = f === 2 ? "#FF7FB0" : f === 1 ? "#FFC46B" : "#8FE3F7"; // blask brzucha i księżyca: coraz groźniejszy
    const wing = (back) => {
      ctx.save();
      ctx.translate(back ? 6 : -3, -8);
      ctx.rotate((back ? 0.32 : 0) + 0.16 * fl);
      const c = back ? ["#231C52", "#3A2F78", "#51459A"] : ["#2C2464", "#5A4BB0", "#8E79DC"];
      nsPath(c[0], () => {
        ctx.moveTo(7, 2);
        ctx.bezierCurveTo(4, -14, -10, -30, -26, -36);
        ctx.quadraticCurveTo(-33, -40, -40, -37);
        ctx.quadraticCurveTo(-36, -27, -39, -18);
        ctx.quadraticCurveTo(-31, -19, -29, -8);
        ctx.quadraticCurveTo(-21, -11, -17, 1);
        ctx.quadraticCurveTo(-11, -1, -8, 8);
        ctx.quadraticCurveTo(4, 12, 7, 2);
      });
      nsPath(c[1], () => {
        ctx.moveTo(5, 2);
        ctx.bezierCurveTo(1, -14, -12, -29, -27, -34);
        ctx.quadraticCurveTo(-32, -36.6, -37, -35.4);
        ctx.quadraticCurveTo(-33.6, -27, -36, -20);
        ctx.quadraticCurveTo(-28.6, -20, -27, -10.6);
        ctx.quadraticCurveTo(-20, -13, -15.6, -2);
        ctx.quadraticCurveTo(-10, -4, -7, 7);
        ctx.quadraticCurveTo(3, 10, 5, 2);
      });
      // kości skrzydła
      ctx.strokeStyle = c[2];
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.bezierCurveTo(-1, -14, -13, -29, -29, -34.6);
      for (const [x, y] of [
        [-34, -21],
        [-26, -12],
      ])
        (ctx.moveTo(-16, -23), ctx.quadraticCurveTo((x - 16) / 2 - 3, (y - 23) / 2 - 4, x, y));
      ctx.stroke();
      if (!back)
        ((ctx.fillStyle = "#FFE9A3"),
          [
            [-22, -25, 1.9],
            [-13, -13, 1.5],
            [-29, -27.5, 1.3],
          ].forEach(([x, y, r]) => tdStar(x, y, r)));
      ctx.restore();
    };
    wing(true);
    // ogon: gładki, zwężający się łuk z gwiazdą na końcu
    const og = (i) => [-14 - 4.4 * i, 6 + 5 * Math.sin(0.5 * i + 1.8 * t * (CALM ? 0 : 1)) * (i / 9) - 1.5 * i, 8.6 - 0.8 * i],
      [ex, ey] = og(9);
    for (const [c, dy, q] of [
      ["#2C2464", 1.7, 0],
      ["#4A3E9C", 0, 0.5],
    ])
      nsPath(c, () => {
        for (let i = 0; i <= 9; i += 0.5) ctx.lineTo(og(i)[0], og(i)[1] + dy - og(i)[2] + q);
        for (let i = 9; i >= 0; i -= 0.5) ctx.lineTo(og(i)[0], og(i)[1] + dy + og(i)[2] - q);
      });
    ctx.fillStyle = zar;
    tdStar(ex - 3, ey, 7);
    ctx.fillStyle = "#FFFFFF";
    tdStar(ex - 3.4, ey - 0.6, 3.4);
    // łapa: udo, stopa i jasne pazurki
    const lapa = (x, y, c, cs, r) => {
      skyEl(c, x, y, r, r * 1.1, -0.2);
      skyEl(cs, x + 2.4, y + 7, 5.8, 3.1);
      for (let i = 0; i < 3; i++) skyEl("#DCD3FF", x + 4 + 1.9 * i, y + 8.2 - 0.5 * i, 1, 0.8);
    };
    lapa(-15 - sw, 11, "#2C2464", "#2C2464", 6);
    lapa(20 + sw, 9.6, "#2C2464", "#2C2464", 5);
    // tułów z piersią i szyją: jedna gładka bryła
    const cialo = () => {
      ctx.moveTo(11, -16);
      ctx.bezierCurveTo(12, -8, 4, -8.6, -4, -8.6);
      ctx.bezierCurveTo(-16, -8.6, -25, -3, -25, 5);
      ctx.bezierCurveTo(-25, 14, -14, 17, -2, 17);
      ctx.bezierCurveTo(17, 17, 32, 9, 29, -12);
    };
    ctx.save();
    ctx.translate(0, 1.7);
    nsPath("#2C2464", cialo);
    ctx.restore();
    nsPath("#4A3E9C", cialo);
    ctx.save();
    ctx.beginPath();
    cialo();
    ctx.clip();
    skyEl("#6A5BC4", -9, -5.4, 14, 5, -0.06);
    // jasny brzuch od szyi aż po ogon, na nim świecące łuski
    nsPath("#DCD3FF", () => {
      ctx.moveTo(26, -12);
      ctx.bezierCurveTo(24, 3, 13, 8.6, -2, 10);
      ctx.bezierCurveTo(-10, 10.8, -16, 13, -19, 19);
      ctx.lineTo(36, 19);
      ctx.lineTo(36, -12);
    });
    ctx.fillStyle = zar;
    for (const [x, y, a] of [
      [27, -1, -1.2],
      [23.6, 5, -0.9],
      [18, 9.8, -0.6],
      [3, 13.8, -0.1],
      [-4.6, 14.2, 0],
    ])
      ell(x, y, 2.2, 1.4, a);
    ctx.restore();
    // grzebień z obłoczków
    for (const [x, y, r] of [
      [-19, -4.4, 4.4],
      [-12, -8, 5.4],
      [4, -9.6, 5],
    ])
      skyEnPuff(x, y, r, "#A493EA", "#6A5BC4");
    wing(false);
    skyEnPuff(-3.4, -1.6, 5.4, "#A493EA", "#6A5BC4"); // obłoczek u nasady skrzydła
    lapa(-13 + sw, 10.4, "#5648AE", "#4A3E9C", 6.8);
    lapa(10 - sw, 11.4, "#5648AE", "#4A3E9C", 5.4);
    SMO_GLOWY[SMO_G](t, f, zar, ready);
    // gwiazdy na boku
    ctx.fillStyle = "#FFE9A3";
    for (const [x, y, r] of [
      [-18, 1.4, 1.7],
      [7, -1.4, 1.6],
      [0.6, 5.6, 2],
    ])
      tdStar(x, y, r * (CALM ? 1 : 0.85 + 0.25 * Math.sin(3 * t + x)));
  },
});
// Głowa Nocnego Smoka – trzy wersje do wyboru użytkowniczki; po wyborze zostawić jedną. t – czas, f – etap (0–2), zar – barwa blasku, ready – ładowanie grzmotu
let SMO_G = "przod";
const smoKsiezyc = (x, y, r, f, zar, ready) => {
  if (ready) ((ctx.fillStyle = `rgba(255,240,170,${0.55 * ready})`), circ(x, y, r * 2.3));
  ctx.fillStyle = f ? zar : "#FFF1B8";
  circ(x, y, r);
  skyEl("#FFFFFF", x - 0.3 * r, y - 0.35 * r, r * 0.34, r * 0.22, -0.5);
};
// róg: x, y – nasada, m – w którą stronę się wygina (-1 w lewo), k – wielkość
const smoRog = (x, y, m, k, c) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(m * k, k);
  nsPath(c, () => {
    ctx.moveTo(-3.6, 2);
    ctx.quadraticCurveTo(4, -4, 3.4, -14);
    ctx.quadraticCurveTo(12, -6, 4, 3);
  });
  ctx.restore();
};
// oko jak u innych stworów: duże, ciemne, z blaskiem; od 2. etapu z barwną obwódką, w 3. zmrużone
const smoOko = (x, y, r, f, zar, m) => {
  if (f) ((ctx.fillStyle = zar), ell(x, y, r * 1.22, r * 1.32));
  ctx.fillStyle = "#1E1746";
  ell(x, y, r, r * 1.12);
  ctx.fillStyle = f ? zar : "#6FC8F2";
  ell(x, y + r * 0.5, r * 0.62, r * 0.42);
  ctx.fillStyle = "#FFFFFF";
  circ(x + r * 0.32, y - r * 0.42, r * 0.36);
  circ(x - r * 0.38, y + r * 0.28, r * 0.17);
  // powieka: lekko groźna, w kolorze głowy
  ctx.save();
  ctx.translate(x, y - r * 1.05);
  ctx.rotate(m * (0.24 + 0.09 * f));
  ctx.fillStyle = "#3A2F78";
  rr(-r * 1.25, -r * 0.42, r * 2.5, r * 0.72, r * 0.36);
  ctx.fill();
  ctx.restore();
};
const smoUsmiech = (P, kly) => {
  ctx.strokeStyle = "#231C52";
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(P[0], P[1]);
  ctx.quadraticCurveTo(P[2], P[3], P[4], P[5]);
  ctx.stroke();
  for (const [x, y] of kly) skyEnPoly("#FFFFFF", [x - 1.4, y, x + 1.4, y, x, y + 3.2]);
};
const smoProfil = (c, dy) =>
  nsPath(c, () => {
    ctx.moveTo(6, -19 + dy);
    ctx.bezierCurveTo(6, -29 + dy, 14, -33 + dy, 21, -32.4 + dy);
    ctx.bezierCurveTo(29, -31.6 + dy, 32, -26 + dy, 33, -21.6 + dy);
    ctx.bezierCurveTo(40, -21 + dy, 42, -16 + dy, 41, -12 + dy);
    ctx.bezierCurveTo(39.6, -6 + dy, 31, -5 + dy, 23, -6 + dy);
    ctx.bezierCurveTo(12, -6.4 + dy, 6, -11 + dy, 6, -19 + dy);
  });
const smoBokiem = (f, zar) => {
  smoProfil("#2C2464", 1.5);
  smoProfil("#5648AE", 0);
  ctx.save();
  ctx.beginPath();
  ctx.rect(20, -12.4, 30, 10);
  ctx.clip();
  skyEl("#DCD3FF", 32.4, -10.6, 8, 4.4, -0.08);
  ctx.restore();
  skyEl("#8270DA", 16, -28, 6.4, 2.6, -0.4);
  skyEl("#2C2464", 37.6, -17.4, 1.3, 1);
  smoOko(25.6, -19.6, 4.9, f, zar, 1);
  skyEl("#FF9CC0", 18.4, -11.8, 3.2, 1.9);
  smoUsmiech([39, -12.4, 33, -8.4, 25.6, -11.6], [[35.4, -10.8]]);
};
const SMO_GLOWY = {
  // przodem: okrągła buzia, dwoje oczu, księżyc między rogami
  przod(t, f, zar, ready) {
    smoRog(11.6, -29, -1, 1.05, "#FFE3A3");
    smoRog(30.4, -29, 1, 1.05, "#FFE3A3");
    smoKsiezyc(21, -39, 5.4, f, zar, ready);
    skyEl("#2C2464", 21, -17.4, 16, 13.8);
    skyEl("#5648AE", 21, -19, 15.8, 13.4);
    skyEl("#8270DA", 14, -28, 5.6, 2.2, -0.4);
    for (const x of [6, 36]) skyEnPuff(x, -19.4, 5.6, "#A493EA", "#6A5BC4");
    skyEl("#DCD3FF", 22, -11.4, 9.4, 6);
    for (const x of [19.4, 24.8]) skyEl("#2C2464", x, -14.4, 1.1, 0.8);
    smoOko(14.4, -20, 4.3, f, zar, 1);
    smoOko(29, -20, 4.3, f, zar, -1);
    for (const x of [10.6, 33]) skyEl("#FF9CC0", x, -13, 2.7, 1.6);
    smoUsmiech(
      [16.6, -11.2, 22, -6.8, 27.6, -11.2],
      [
        [19, -9.6],
        [25.2, -9.6],
      ],
    );
  },
  // bokiem: krótki, zaokrąglony pyszczek i jedno duże oko
  bok(t, f, zar, ready) {
    smoRog(20, -30, -1, 1, "#C9A66B");
    smoRog(12, -28, -1, 1, "#FFE3A3");
    smoKsiezyc(29, -40, 5.6, f, zar, ready);
    smoBokiem(f, zar);
    skyEnPuff(8.4, -20, 5.8, "#A493EA", "#6A5BC4");
  },
  // bokiem z grzywą z obłoczków od czoła po kark
  grzywa(t, f, zar, ready) {
    smoRog(25, -31, 1, 0.9, "#FFE3A3");
    smoKsiezyc(35, -42, 5.4, f, zar, ready);
    for (const [x, y, r] of [
      [3.4, -9.6, 6.6],
      [1.6, -19, 6.4],
      [6, -27.4, 6.8],
    ])
      skyEnPuff(x, y, r, "#A493EA", "#6A5BC4");
    smoBokiem(f, zar);
    skyEnPuff(15, -32, 6.4, "#A493EA", "#6A5BC4");
  },
};
Object.assign(TD_TOP_EN, { kom: 1.25, zol: 1.2, cma: 1.2, zuk: 1.25, smo: 1.35 });
Object.assign(POP_MAX, { kom: 0.6, zol: 0.8, cma: 0.7, zuk: 0.7, smo: 2 });
// odłamki rozlatujące się w koło
function nsOdl(n, d, r, c, p, f) {
  for (let i = 0; i < n; i++) {
    const b = (i * 6.283) / n + 0.2;
    ctx.save();
    ctx.translate(Math.cos(b) * d, Math.sin(b) * d * 0.85 + 9 * p * p);
    ctx.rotate(b + 3 * p);
    ctx.fillStyle = c[i % c.length];
    f(r);
    ctx.restore();
  }
}
Object.assign(SKY_POP, {
  kom(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.8 * a);
    nsOdl(8, 4 + 20 * o, 3.8 * (1 - 0.5 * p), ["#FFC93E", "#8FD8FA", "#FFF0B0"], p, (r) => tdStar(0, 0, r));
  },
  zol(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.5 * a);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    NS_TECZA.forEach((c, i) => ((ctx.strokeStyle = c), ctx.beginPath(), ctx.arc(0, 6 - 6 * o, (24 - 3.4 * i) * (0.5 + 0.6 * o), Math.PI, Math.PI * (1 + Math.min(1, 1.6 * p + 0.3))), ctx.stroke()));
    skyEnPuff(0, 4, 9 + 4 * o, "#FFFFFF", "#CFE6FF");
  },
  cma(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.6 * a);
    skyEnPuff(0, -6 * o, 10 + 4 * o, "#F2ECFF", "#C6DEFF");
    nsOdl(7, 5 + 19 * o, 3.2, ["#8DB4F0", "#FFE9A3", "#C6DEFF"], p, (r) => ell(0, 0, r, r * 0.5));
  },
  zuk(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.8 * a);
    nsOdl(8, 5 + 18 * o, 4, ["#574E86", "#FF9646", "#7A70B0"], p, (r) => skyEnPoly(ctx.fillStyle, [-r, r * 0.6, -r * 0.5, -r, r * 0.8, -r * 0.6, r, r * 0.7]));
  },
  // smok rozpływa się w nocne niebo: obłoki, krąg i deszcz gwiazd
  smo(p, o, a) {
    ctx.globalAlpha = 0.8 * a;
    ctx.strokeStyle = "#D9CCFF";
    ctx.lineWidth = 6 * a + 0.5;
    ctx.beginPath();
    ctx.ellipse(0, 8, 24 + 70 * o, 11 + 32 * o, 0, 0, 6.283);
    ctx.stroke();
    ctx.globalAlpha = Math.min(1, 1.5 * a);
    for (const m of [-1, 1]) skyEnPuff(m * (24 + 16 * o), -4 - 10 * o, 17, "#8E79DC", "#4A3E9C");
    skyEnPuff(0, -14 - 16 * o, 27 + 6 * o, "#A493EA", "#5648AE");
    for (let i = 0; i < 18; i++) {
      const b = i * 2.4,
        d = (10 + (i % 6) * 5) * (0.5 + 1.8 * o);
      ctx.fillStyle = ["#FFE9A3", "#FFFFFF", "#8FE3F7"][i % 3];
      tdStar(d * Math.cos(b), -14 + 0.7 * d * Math.sin(b) + 34 * p * p, 4.4 * (1 - 0.6 * p));
    }
  },
});
// ---------- znaki stanu i kręgi mocy ----------
// tarcza Tęczowego żółwia na stworze: bańka z tęczowym brzegiem, blednie, gdy słabnie
function skyEnTar(e, x, y, r) {
  const q = r * 1.35 + 2,
    a = 0.35 + 0.65 * Math.min(1, e.tarS / (e.tarM || e.tarS));
  ctx.fillStyle = `rgba(190,236,255,${0.24 * a})`;
  circ(x, y - 1, q);
  ctx.lineWidth = 1.8;
  NS_TECZA.forEach((c, i) => ((ctx.strokeStyle = c), (ctx.globalAlpha = a), ctx.beginPath(), ctx.arc(x, y - 1, q, 1.257 * i, 1.257 * (i + 1)), ctx.stroke()));
  ctx.globalAlpha = 1;
  ctx.fillStyle = `rgba(255,255,255,${0.8 * a})`;
  ell(x - 0.45 * q, y - 1 - 0.5 * q, q * 0.22, q * 0.12, -0.7);
}
SKY_RING.tarcza = (g, p) => {
  ctx.lineWidth = 3;
  ctx.globalAlpha = 1 - p;
  NS_TECZA.forEach((c, i) => ((ctx.strokeStyle = c), ctx.beginPath(), ctx.ellipse(g.x, g.y, g.r * popOut(p), g.r * popOut(p) * 0.8, 0, 1.257 * i, 1.257 * (i + 1)), ctx.stroke()));
  ctx.globalAlpha = 1;
};
SKY_RING.lecz = (g, p) => {
  const o = popOut(p);
  ctx.fillStyle = `rgba(150,240,185,${0.24 * (1 - p)})`;
  ell(g.x, g.y, g.r * o, g.r * o * 0.8);
  ctx.fillStyle = `rgba(60,185,105,${1 - p})`;
  for (let i = 0; i < 8; i++) {
    const a = i * 0.785,
      x = g.x + g.r * 0.8 * o * Math.cos(a),
      y = g.y + g.r * 0.62 * o * Math.sin(a) - 8 * p;
    ctx.fillRect(x - 3, y - 1, 6, 2);
    ctx.fillRect(x - 1, y - 3, 2, 6);
  }
};
// ---------- poziomy 5–7 wieży ----------
// jedna, dwie albo trzy fioletowe gwiazdki na wstążce pod koroną (woła tdTower, 26b)
function skyRanga(x, y, n) {
  const w = 9 * n + 7;
  ctx.fillStyle = "#4F3A94";
  rr(x - w / 2, y + 10.6, w, 9.6, 4.8);
  ctx.fill();
  ctx.fillStyle = "#7C5FD0";
  rr(x - w / 2, y + 9.8, w, 9, 4.5);
  ctx.fill();
  ctx.fillStyle = "#FFE79A";
  for (let i = 0; i < n; i++) tdStar(x + 9 * (i - (n - 1) / 2), y + 14.4, 3.9);
}
