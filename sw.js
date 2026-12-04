// Fasolka – działanie offline. Zmień numer wersji przy każdej aktualizacji gry.
const VERSION = 'fasolka-2.9.4';
const FILES = [
  './',
  './index.html',
  './style.css',
  './manifest.webmanifest',
  './icons/fasolka-192.png',
  './icons/fasolka-512.png',
  './icons/fasolka-maskable-512.png',
  './icons/fasolka-apple-180.png',
  './icons/fasolka-favicon.png',
  './img/tlo_lawenda.webp',
  './img/tlo_wisnia.webp',
  './img/kielich.png',
  './img/tlo_podwodna.webp',
  './img/tlo_grzyby.webp',
  './js/00_podstawy.js',
  './js/01_ksztalty_rosliny.js',
  './js/02_poziom_przeszkody.js',
  './js/03_czapki_dane.js',
  './js/04_stan_zapis.js',
  './js/05_generowanie_mapy.js',
  './js/06_gracz_fizyka.js',
  './js/07_dzwieki_muzyka.js',
  './js/08_sterowanie.js',
  './js/09_menu_wyzwanie.js',
  './js/10_logika_gry.js',
  './js/11_tlo_paralaksa.js',
  './js/12_rysowanie_mapy.js',
  './js/12b_rysowanie_obiekty.js',
  './js/13_myszka_hud_draw.js',
  './js/14_kolekcja_sklep_skrzynie.js',
  './js/15_pokoje_drzwi.js',
  './js/16_akcje_skrzynie.js',
  './js/17_poziomy_sekretne_logika.js',
  './js/18_poziomy_sekretne_wyglad.js',
  './js/18b_sekretne_komnata_koi.js',
  './js/18c_sekretne_jaskinie_ozdoby.js',
  './js/19_wisnia_rysunki.js',
  './js/20_sklep_mapa.js',
  './js/20b_sklep_budynek.js',
  './js/21_statystyki_skorki.js',
  './js/22_borsuk_handlarz.js',
  './js/22b_borsuk_plaszcz.js',
  './js/23_piraci_pagoda.js',
  './js/24_podwodna_dane.js',
  './js/25_podwodna_logika.js',
  './js/26_podwodna_wyglad.js',
  './js/26a_podwodna_dekoracje.js',
  './js/26b_podwodna_wieze_hud.js',
  './js/26c_podwodna_hud.js',
  './js/27_podwodna_sterowanie.js',
  './js/28_dzien_combo.js',
  './js/29_slady_ruchu.js',
  './js/30_grzyby_dane.js',
  './js/31_grzyby_generator.js',
  './js/31b_grzyby_zbiory.js',
  './js/31c_grzyby_wydarzenia.js',
  './js/32_grzyby_logika.js',
  './js/33_grzyby_tlo.js',
  './js/34_grzyby_wyspy.js',
  './js/35_grzyby_przeszkody.js',
  './js/36_grzyby_hud_dzwiek.js',
  './js/37_grzyby_ozdoby.js',
  './js/38_grzyby_sciany.js',
  './js/39_grzyby_strefy.js',
  './js/40_grzyby_duch_statystyki.js',
  './js/41_instalacja.js',
  './js/99_start.js'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Najpierw sieć (żeby od razu widzieć nowe wersje), a bez internetu – kopia z pamięci.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
