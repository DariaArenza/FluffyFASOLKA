// Zasady gry jako książka: wiersze aktualnego biomu dzielone na strony (tyle, ile mieści się na kartce),
// na dole strzałki ‹ › i kropki stron, kartkowanie też przesunięciem palca i strzałkami na klawiaturze.
// Okładka i gałązki w rogach dopasowane do biomu (atrybut data-b na .rbook, kolory w style_b.css).
const RB_SPRIG = [
  // 0 – lawenda
  '<path d="M20 58 C20 40 21 25 22 6" stroke="#5FAA4B" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M20 46 C12 44 8 38 7 32 C14 34 18 38 20 46Z" fill="#7CC862"/><path d="M21 40 C29 38 33 32 34 26 C27 28 23 32 21 40Z" fill="#5FAA4B"/><ellipse cx="18.8" cy="24" rx="3.2" ry="4.3" fill="#9479D6" transform="rotate(-20 18.8 24)"/><ellipse cx="25.2" cy="20" rx="3.2" ry="4.3" fill="#B597E8" transform="rotate(20 25.2 20)"/><ellipse cx="18.8" cy="16" rx="3.2" ry="4.3" fill="#9479D6" transform="rotate(-20 18.8 16)"/><ellipse cx="25.2" cy="12" rx="3.2" ry="4.3" fill="#B597E8" transform="rotate(20 25.2 12)"/><ellipse cx="18.8" cy="8" rx="3.2" ry="4.3" fill="#9479D6" transform="rotate(-20 18.8 8)"/><ellipse cx="25.2" cy="4" rx="3.2" ry="4.3" fill="#B597E8" transform="rotate(20 25.2 4)"/>',
  // 1 – gałązka wiśni
  '<path d="M20 59 C19 44 22 30 26 8" stroke="#7A4A3E" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M21 38 C14 34 10 30 8 24" stroke="#7A4A3E" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M23 44 C28 42 31 39 33 35 C28 35 25 38 23 44Z" fill="#7CC862"/><g fill="#F6A9C4"><circle cx="8" cy="20" r="3.2"/><circle cx="12" cy="18" r="3.2"/><circle cx="12.5" cy="23" r="3.2"/><circle cx="8.5" cy="25" r="3.2"/><circle cx="6" cy="22" r="3"/></g><circle cx="9.4" cy="21.6" r="1.6" fill="#E0557F"/><g fill="#F9C3D6"><circle cx="26" cy="5" r="3"/><circle cx="30" cy="7" r="3"/><circle cx="29" cy="11.5" r="3"/><circle cx="24.5" cy="11" r="3"/><circle cx="23" cy="7" r="2.8"/></g><circle cx="26.6" cy="8.4" r="1.5" fill="#E0557F"/><g fill="#F6A9C4"><circle cx="31" cy="24" r="2.4"/><circle cx="34" cy="26" r="2.4"/><circle cx="32" cy="29" r="2.4"/><circle cx="28.6" cy="27" r="2.4"/></g><circle cx="31.4" cy="26.6" r="1.2" fill="#E0557F"/>',
  // 2 – koral i wodorost
  '<path d="M14 58 C10 46 16 38 11 28 C8 22 12 16 10 10" stroke="#3FA37A" stroke-width="3.4" fill="none" stroke-linecap="round"/><g stroke="#F08A9A" stroke-width="4" fill="none" stroke-linecap="round"><path d="M25 58 V34"/><path d="M25 46 C31 44 32 38 32 30"/><path d="M25 40 C19 38 18 32 18 26"/><path d="M25 34 C26 26 28 20 27 12"/><path d="M32 30 C35 27 35 22 34 18"/></g><g fill="#FFC4CE"><circle cx="27" cy="11" r="2.6"/><circle cx="18" cy="25" r="2.4"/><circle cx="34" cy="17" r="2.4"/></g><circle cx="9" cy="44" r="2" fill="#BDE8F2"/><circle cx="6" cy="36" r="1.4" fill="#BDE8F2"/>',
  // 3 – grzybki
  '<path d="M17 58 C17 48 18 40 17 32" stroke="#EDE3F7" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 33 C4 20 30 20 30 33 C24 36 10 36 4 33Z" fill="#B56FD6"/><circle cx="11" cy="28" r="2" fill="#F3D9FF"/><circle cx="20" cy="26" r="2.6" fill="#F3D9FF"/><circle cx="25" cy="31" r="1.5" fill="#F3D9FF"/><path d="M29 58 C29 52 30 48 29 44" stroke="#EDE3F7" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M22 45 C22 37 37 37 37 45 C33 47 26 47 22 45Z" fill="#7FD0B8"/><circle cx="28" cy="41" r="1.5" fill="#E2FFF6"/><path d="M8 58 C9 54 12 52 14 52" stroke="#6CB65A" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  // 4 – gałązka kawy
  '<path d="M20 59 C20 44 21 28 23 6" stroke="#6B8E3E" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M21 48 C12 47 6 41 5 34 C13 35 18 40 21 48Z" fill="#5E9A45"/><path d="M21 36 C30 35 35 29 36 22 C28 23 23 28 21 36Z" fill="#78B85A"/><path d="M22 20 C15 18 12 13 12 7 C18 9 21 13 22 20Z" fill="#5E9A45"/><g fill="#C8423B"><ellipse cx="16" cy="28" rx="3.6" ry="4.2"/><ellipse cx="24.5" cy="44" rx="3.4" ry="4"/></g><g fill="#8E2C2A"><ellipse cx="21" cy="29" rx="3.4" ry="4"/><ellipse cx="28.5" cy="13" rx="3.2" ry="3.8"/></g><g fill="#6A3E2E"><ellipse cx="9" cy="52" rx="3.6" ry="4.8" transform="rotate(-25 9 52)"/><ellipse cx="31" cy="54" rx="3.4" ry="4.6" transform="rotate(30 31 54)"/></g><g stroke="#A8775A" stroke-width="1" fill="none" stroke-linecap="round"><path d="M10.6 48.6 C8.4 51 9.2 54 7.6 55.6"/><path d="M29.4 50.6 C31.6 53 30.4 56 32.6 57.2"/></g>',
  // 5 – planeta z pierścieniem i gwiazdki
  '<path d="M20 58 C17 46 23 34 20 22" stroke="#7F92E6" stroke-width="2" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/><circle cx="20" cy="13" r="8" fill="#F2C14E"/><path d="M20 5a8 8 0 0 1 0 16a10 10 0 0 0 0-16z" fill="#D9952E"/><ellipse cx="20" cy="13" rx="14" ry="3.4" fill="none" stroke="#FFD45E" stroke-width="1.8" transform="rotate(-18 20 13)"/><path d="M8 30l.9 2.3 2.3.9-2.3.9L8 36.4l-.9-2.3-2.3-.9 2.3-.9z" fill="#fff"/><circle cx="32" cy="36" r="1.6" fill="#BFF4FF"/><circle cx="29" cy="49" r="1.2" fill="#fff"/>',
];
const RB_ICO = ["💜", "🌸", "🐚", "🍄", "☕", "🪐"];
const RB = { pg: 0, pages: [] };

// Wiersze zasad aktualnego biomu i na końcu sterowanie
function rbItems() {
  const id = BI < 2 ? "rulesPlat" : ["rulesTD", "rulesGL", "rulesKW", "rulesKM"][BI - 2];
  return [...$(id).querySelectorAll(".rrow"), $("rkeysBox")];
}

// Dzieli wiersze na strony – zachłannie, ile zmieści się w wysokości kartki
function rbPaginate() {
  const box = $("rPages"),
    items = rbItems();
  items.forEach((e) => (e.style.display = ""));
  const H = box.clientHeight - 4,
    gap = 7;
  let pages = [],
    cur = [],
    h = 0;
  items.forEach((e) => {
    const eh = e.offsetHeight;
    if (cur.length && h + gap + eh > H) (pages.push(cur), (cur = []), (h = 0));
    ((h += (cur.length ? gap : 0) + eh), cur.push(e));
  });
  (cur.length && pages.push(cur), (RB.pages = pages), (RB.pg = Math.min(RB.pg, pages.length - 1)));
}

function rbShow(dir) {
  const n = RB.pages.length,
    box = $("rPages");
  (RB.pages.forEach((p, i) => p.forEach((e) => (e.style.display = i === RB.pg ? "" : "none"))),
    ($("rPrev").disabled = RB.pg <= 0),
    ($("rNext").disabled = RB.pg >= n - 1),
    ($("rPgN").textContent = RB.pg + 1 + " / " + n));
  let d = "";
  for (let i = 0; i < n; i++) d += '<i class="' + (i === RB.pg ? "on" : "") + '"></i>';
  $("rDots").innerHTML = d;
  if (dir && !CALM) {
    box.classList.remove("rfN", "rfP");
    void box.offsetWidth;
    box.classList.add(dir > 0 ? "rfN" : "rfP");
  }
}

function rbTurn(d) {
  const t = RB.pg + d;
  t < 0 || t >= RB.pages.length || ((RB.pg = t), rbShow(d), uiSfx("page"));
}

function rulesOpen() {
  ($("rulesPlat").style.display = BI < 2 ? "" : "none"),
    ($("rulesTD").style.display = 2 === BI ? "" : "none"),
    ($("rulesGL").style.display = 3 === BI ? "" : "none"),
    ($("rulesKW").style.display = 4 === BI ? "" : "none"),
    ($("rulesKM").style.display = 5 === BI ? "" : "none");
  const book = $("rulesP").querySelector(".rbook"),
    b = Math.max(0, Math.min(5, BI | 0));
  ((book.dataset.b = b),
    book.querySelectorAll(".sprig svg").forEach((s) => (s.innerHTML = RB_SPRIG[b])),
    ($("rHead").textContent = RB_ICO[b] + " " + ((BIOMES[b] && BIOMES[b].name) || "")),
    showPop("rulesP"),
    (RB.pg = 0),
    rbPaginate(),
    rbShow(0));
}

(($("rPrev").onclick = () => rbTurn(-1)),
  ($("rNext").onclick = () => rbTurn(1)),
  (() => {
    // Przesunięcie palcem w bok kartkuje stronę
    let sx = null,
      sy = 0;
    const p = $("rPaper");
    (p.addEventListener("pointerdown", (e) => ((sx = e.clientX), (sy = e.clientY))),
      p.addEventListener("pointerup", (e) => {
        if (null === sx) return;
        const dx = e.clientX - sx,
          dy = e.clientY - sy;
        ((sx = null), Math.abs(dx) > 40 && Math.abs(dx) > 1.3 * Math.abs(dy) && rbTurn(dx < 0 ? 1 : -1));
      }),
      p.addEventListener("pointercancel", () => (sx = null)));
  })(),
  addEventListener("keydown", (e) => {
    "flex" === $("rulesP").style.display &&
      ("ArrowRight" === e.code || "KeyD" === e.code
        ? (e.preventDefault(), rbTurn(1))
        : ("ArrowLeft" !== e.code && "KeyA" !== e.code) || (e.preventDefault(), rbTurn(-1)));
  }),
  addEventListener("resize", () => {
    "flex" === $("rulesP").style.display && (rbPaginate(), rbShow(0));
  }));
