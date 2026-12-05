#!/usr/bin/env python3
"""Generator arkusza „Biała mysz” (wersja 2, czysta).

Uruchom:  python3 docs/rpg_koncepty/biala_mysz_gen.py
Wynik:    docs/rpg_koncepty/biala_mysz.html (sam SVG, bez internetu)

Zasady (ustalone 5.12.2026):
- jedna głowa (z pozy głównej) dla wszystkich widoków z boku i portretów,
- na dwóch łapach: poza główna i obroty; na czterech: bieg po mapie,
- bez wąsów; oko = migdał, do mimiki oko okrągłe,
- każda poza ma punkt zerowy (0,0) na ziemi pod środkiem postaci,
- wszystkie pozy rysowane w tych samych „jednostkach bohatera”
  (wzrost od ziemi do czubka ucha ≈ 650), potem tylko skalowane.
"""
import math, os

PALETA = {  # klasa: (kolor, opis)
    'f':  ('#F4EFEA', 'futro'),
    'c':  ('#DBD4CC', 'cień futra'),
    'r':  ('#E2B4AD', 'róż: ucho, łapki, ogon, nos'),
    'rc': ('#D39E96', 'cień różu'),
    'ud': ('#C6BEB5', 'dalsze ucho'),
    'uo': ('#EFEAE4', 'obwódka ucha'),
    'o':  ('#231F20', 'oko'),
    'p':  ('#7D4135', 'płaszcz'),
    'pc': ('#5C2E25', 'cień płaszcza'),
    'sk': ('#5E4E3D', 'skóra: pasy, sakwa'),
    'sj': ('#786550', 'jasna skóra'),
    'zl': ('#D6AE4F', 'złoto'),
    'k':  ('#A3947C', 'koc'),
    'kc': ('#8C7E68', 'cień koca'),
    'kt': ('#665643', 'tobołek'),
    'ks': ('#6E614E', 'spirala koca'),
    'pa': ('#FBF9F7', 'papier (tło)'),
}

def P(cls, d, extra=''):
    return f'<path class="{cls}" d="{d}"{extra}/>'

def S(cls, d, w):  # kreska (łapy, oczy-łuki): kolor w stroke
    return f'<path class="ln-{cls}" d="{d}" stroke-width="{w}"/>'

# ---------- zwężane kształty (ogon) ----------
def bez(p, t):
    a, b, c, d = p
    u = 1 - t
    return tuple(u**3*a[i] + 3*u*u*t*b[i] + 3*u*t*t*c[i] + t**3*d[i] for i in (0, 1))

def ogon(segs, w0, w1, n=18):
    """segs: lista krzywych [(p0,p1,p2,p3), ...]; szerokość maleje w0 -> w1."""
    pts = []
    for s in segs:
        for i in range(n):
            pts.append(bez(s, i / n))
    pts.append(segs[-1][3])
    L, R = [], []
    for i, p in enumerate(pts):
        q = pts[min(i + 1, len(pts) - 1)]; o = pts[max(i - 1, 0)]
        dx, dy = q[0] - o[0], q[1] - o[1]; m = math.hypot(dx, dy) or 1
        w = (w0 + (w1 - w0) * i / (len(pts) - 1)) / 2
        nx, ny = -dy / m * w, dx / m * w
        L.append((p[0] + nx, p[1] + ny)); R.append((p[0] - nx, p[1] - ny))
    ring = L + R[::-1]
    return 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in ring) + ' Z'

# =====================================================================
# GŁOWA Z PROFILU (z pozy głównej). Punkt zerowy = dół szyi, środek.
# =====================================================================
G0 = (300, 280)  # przesunięcie oryginalnych współrzędnych
GLOWA_TYL = [  # rysowane przed tułowiem? nie – dalsze ucho jest w grupie głowy
    P('ud', 'M 258 176 C 256 128, 268 96, 290 90 C 312 86, 330 110, 334 168 Z'),
]
GLOWA_KSZTALT = 'M 244 274 L 244 236 C 228 216, 224 186, 236 160 C 248 134, 284 128, 336 138 C 376 146, 412 168, 448 194 C 448 206, 438 220, 424 232 C 406 248, 384 264, 358 274 L 362 284 C 322 286, 280 284, 244 274 Z'
GLOWA = [
    P('f', 'M 244 274 L 244 236 C 228 216, 224 186, 236 160 C 248 134, 284 128, 336 138 C 376 146, 412 168, 448 194 C 448 206, 438 220, 424 232 C 406 248, 384 264, 358 274 L 362 284 C 322 286, 280 284, 244 274 Z'),
    # cień pod żuchwą: przycięty do kształtu głowy, więc zawsze idzie po jej konturze
    P('c', 'M 320 300 L 320 290 C 360 274, 404 242, 448 202 L 470 300 Z', ' clip-path="url(#klip-glowa)"'),
    P('uo', 'M 262 162 C 258 100, 212 50, 170 62 C 134 72, 136 144, 174 182 C 198 206, 234 208, 260 188 Z'),
    P('r', 'M 250 158 C 244 108, 206 66, 174 76 C 146 84, 148 144, 180 174 C 200 192, 230 192, 250 158 Z'),
    P('r', 'M 426 194 C 436 192, 446 194, 449 200 C 449 206, 442 214, 436 214 C 430 212, 426 202, 426 194 Z'),
]
OCZY = {  # w układzie oryginalnym głowy
    'migdal': P('o', 'M 320 172 C 336 172, 354 176, 362 184 C 360 194, 345 198, 332 192 C 323 188, 319 180, 320 172 Z'),
    'okragle': '<circle class="o" cx="340" cy="182" r="14"/>',
    'wesole': S('o', 'M 322 186 C 330 172, 348 170, 358 184', 7),
    'zle': P('o', 'M 322 178 C 336 182, 352 184, 362 184 C 360 194, 345 198, 332 192 C 324 188, 321 183, 322 178 Z')
           + S('o', 'M 316 164 L 362 178', 7),
}
USTA_OTWARTE = (P('pc', 'M 392 236 C 410 226, 428 222, 440 222 C 438 246, 420 262, 402 262 C 394 256, 390 246, 392 236 Z')
                + P('rc', 'M 400 252 C 410 244, 424 242, 432 244 C 426 256, 414 262, 404 262 Z'))

def glowa(oko='migdal', usta=False):
    t = f'translate({-G0[0]} {-G0[1]})'
    return (f'<g class="glowa" transform="{t}">' + ''.join(GLOWA_TYL) + ''.join(GLOWA)
            + OCZY[oko] + (USTA_OTWARTE if usta else '') + '</g>')

# =====================================================================
# CIAŁO NA DWÓCH ŁAPACH Z PROFILU (z pozy głównej). Zero = ziemia, środek.
# =====================================================================
B0 = (310, 700)
def b(items):
    return f'<g transform="translate({-B0[0]} {-B0[1]})">' + ''.join(items) + '</g>'

OGON_PROFIL = [
    P('r', 'M 206 614 C 98 622, 26 574, 34 470 C 42 378, 146 318, 152 242 C 156 196, 114 166, 68 186 C 56 191, 48 197, 43 203 C 54 186, 74 172, 102 174 C 146 177, 170 216, 154 268 C 134 334, 54 394, 51 476 C 48 556, 106 600, 206 596 Z'),
    P('rc', 'M 206 614 C 118 621, 56 584, 38 518 C 58 574, 118 606, 206 604 Z'),
]
NOGA_DALSZA = [
    P('rc', 'M 318 600 L 322 650 C 356 654, 398 658, 418 668 C 420 675, 402 678, 372 674 C 344 671, 318 668, 300 664 C 296 646, 296 622, 296 600 Z'),
]
TULOW = [
    P('f', 'M 248 268 C 220 320, 196 400, 188 480 C 180 560, 196 622, 252 632 L 322 630 C 402 622, 446 562, 448 490 C 450 410, 420 330, 362 272 Z'),
    P('c', 'M 190 540 C 196 596, 214 626, 252 632 L 322 630 C 402 622, 446 562, 448 500 C 430 560, 384 598, 320 604 C 262 610, 214 584, 190 540 Z'),
]
# NOWE: bliższa noga – udo + podudzie, stopa do przodu (w prawo)
NOGA_BLIZSZA = [
    P('r', 'M 214 596 C 210 630, 212 660, 222 684 C 252 688, 300 690, 336 694 C 344 700, 334 708, 306 708 C 266 708, 226 706, 204 702 C 194 678, 190 636, 194 600 Z'),
    P('rc', 'M 204 698 C 244 702, 300 703, 340 700 C 334 707, 318 708, 306 708 C 266 708, 226 706, 204 702 Z'),
    P('f', 'M 188 548 C 190 506, 232 486, 270 500 C 306 514, 312 568, 286 600 C 266 624, 222 630, 200 614 C 188 600, 186 572, 188 548 Z'),
    P('c', 'M 188 576 C 196 604, 228 618, 262 610 C 280 604, 294 592, 300 576 C 300 596, 290 612, 270 620 C 244 630, 214 626, 200 614 C 192 604, 188 592, 188 576 Z'),
]
LAPKA_DALSZA = [
    P('rc', 'M 404 416 C 422 422, 436 436, 436 452 C 436 462, 428 466, 422 458 C 418 446, 412 436, 404 432 Z'),
]
# bliższa łapka luźno (obroty) – z cieniem rzucanym, żeby odcinała się od brzucha
def reka(d, palec):
    # podstawa w kolorze cienia + futro przesunięte w lewo-górę = cień od strony brzucha
    return [P('c', d), P('f', d, ' transform="translate(-8 -5)"'), P('r', palec)]
REKA_LUZNA = reka('M 318 328 C 318 372, 336 412, 368 436 C 378 442, 390 432, 384 422 C 362 402, 348 370, 346 330 Z',
                  'M 372 422 C 386 414, 404 420, 408 434 C 412 448, 398 456, 386 452 C 374 448, 366 434, 372 422 Z')
LAPKA_DALSZA_LUZNA = [P('rc', 'M 404 410 C 418 410, 432 420, 434 432 C 436 442, 426 446, 418 440 C 412 432, 406 424, 400 420 Z')]
# bliższa łapka trzyma pasek na piersi (poza główna)
REKA_PASEK = reka('M 252 330 C 236 380, 240 440, 270 470 L 304 452 C 286 426, 284 386, 296 336 Z',
                  'M 270 446 C 288 436, 310 442, 314 460 C 318 476, 302 486, 288 482 C 274 478, 264 462, 270 446 Z')

STROJ_TYL = [P('pc', 'M 232 296 L 122 522 C 128 564, 168 594, 224 598 L 414 606 C 452 600, 464 576, 462 544 L 382 326 Z')]
STROJ = [
    P('kt', 'M 164 358 L 222 358 L 216 422 C 214 432, 204 438, 192 438 L 166 438 C 158 438, 154 428, 158 416 Z'),
    P('k', 'M 186 286 L 258 286 C 276 286, 286 306, 286 328 C 286 350, 276 370, 258 370 L 186 370 Z'),
    P('kc', 'M 186 346 L 278 346 C 272 362, 264 370, 258 370 L 186 370 Z'),
    '<ellipse class="k" cx="186" cy="328" rx="34" ry="42"/>',
    S('ks', 'M 186 304 C 173 304, 165 316, 165 328 C 165 342, 175 352, 188 352 C 200 352, 207 342, 207 330 C 207 320, 200 314, 192 314 C 184 314, 180 320, 180 326 C 180 332, 185 335, 190 334', 4.5),
    P('pc', 'M 244 274 C 284 278, 348 274, 386 280 C 398 288, 396 308, 386 320 L 244 312 Z'),
    P('p', 'M 240 274 C 234 292, 234 310, 240 322 C 194 376, 152 446, 122 522 C 144 508, 168 498, 192 492 C 212 434, 248 374, 296 336 C 322 340, 346 336, 366 326 C 408 374, 438 452, 452 546 C 464 546, 472 540, 470 524 C 462 448, 434 368, 388 318 C 398 302, 396 284, 382 276 C 354 282, 304 284, 240 274 Z'),
    P('pc', 'M 240 322 C 212 362, 180 412, 156 466 C 178 446, 212 400, 254 352 Z'),
    P('sk', 'M 356 328 C 328 370, 286 416, 254 450 L 274 460 C 308 422, 348 378, 376 338 Z'),
    '<circle class="zl" cx="374" cy="316" r="24"/>',
    P('sk', 'M 222 442 C 282 454, 354 450, 404 434 L 408 468 C 354 486, 282 490, 218 476 Z'),
    '<g transform="translate(346 438)"><rect class="zl" width="40" height="48" rx="6"/><rect class="sk" x="9" y="9" width="22" height="30" rx="2.5"/><rect class="zl" x="19" y="21" width="19" height="6" rx="2.5"/></g>',
    '<g transform="translate(204 456)">' + P('sk', 'M 4 14 L 84 14 L 80 76 C 78 88, 66 96, 52 96 L 26 96 C 12 96, 4 86, 4 72 Z')
    + P('sj', 'M 2 10 C 28 4, 60 4, 86 10 L 82 40 C 60 50, 26 50, 4 40 Z') + '<circle class="zl" cx="43" cy="42" r="6"/></g>',
]
GLOWA_NA_CIELE = (300 - B0[0], 280 - B0[1])  # gdzie siedzi głowa na ciele z profilu

def g(tr, *parts, cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<g{c} transform="{tr}">' + ''.join(parts) + '</g>'

def glowa_na(x, y, rot=0, **kw):
    return g(f'translate({x} {y}) rotate({rot})', glowa(**kw))

def poza_glowna():
    return (b(OGON_PROFIL + STROJ_TYL + NOGA_DALSZA + TULOW + NOGA_BLIZSZA + STROJ[:5])
            + b(REKA_PASEK[:2] + STROJ[5:] + LAPKA_DALSZA + REKA_PASEK[2:]) + glowa_na(*GLOWA_NA_CIELE))

def profil():
    # dalsza łapka schowana za ciałem (stoi bokiem)
    return b(OGON_PROFIL + NOGA_DALSZA + TULOW + NOGA_BLIZSZA + REKA_LUZNA) + glowa_na(*GLOWA_NA_CIELE)

# =====================================================================
# PRZÓD / 3/4 / TYŁ (te same jednostki: ziemia 0, czubek ucha ≈ -650)
# =====================================================================
TULOW_PRZOD = 'M -70 -420 C -112 -360, -142 -252, -138 -150 C -134 -64, -80 -22, 0 -22 C 80 -22, 134 -64, 138 -150 C 142 -252, 112 -360, 70 -420 Z'
CIEN_PRZOD = 'M -136 -120 C -126 -54, -76 -22, 0 -22 C 76 -22, 126 -54, 136 -120 C 116 -74, 66 -50, 0 -50 C -66 -50, -116 -74, -136 -120 Z'
GLOWA_PRZOD = 'M 0 -588 C 62 -588, 96 -548, 94 -502 C 92 -458, 44 -420, 0 -402 C -44 -420, -92 -458, -94 -502 C -96 -548, -62 -588, 0 -588 Z'

def ucho_przod(x, y, rot, s=1.0, tyl=False):
    if tyl:
        return g(f'translate({x} {y}) rotate({rot}) scale({s})',
                 '<ellipse class="uo" rx="66" ry="80"/>', P('c', 'M -62 20 C -50 60, 50 60, 62 20 C 50 74, -50 74, -62 20 Z'))
    return g(f'translate({x} {y}) rotate({rot}) scale({s})',
             '<ellipse class="uo" rx="66" ry="80"/>', '<ellipse class="r" cx="0" cy="6" rx="52" ry="66"/>')

OKO_MIGDAL_L = 'M -19 -2 C -14 -10, 12 -10, 19 -2 C 18 7, 8 12, 0 12 C -8 12, -18 7, -19 -2 Z'  # spokojny owal, płaska górna powieka, bez skosu

def oko(x, y, lustro=False, s=1.0):
    sc = f'scale({-s} {s})' if lustro else f'scale({s})'
    return g(f'translate({x} {y}) {sc}', P('o', OKO_MIGDAL_L))

def stopy_przod():
    return (P('r', 'M -40 -40 L -66 -40 C -70 -24, -96 -8, -122 -2 C -126 6, -106 10, -82 6 C -62 2, -44 -8, -36 -18 Z')
            + P('r', 'M 40 -40 L 66 -40 C 70 -24, 96 -8, 122 -2 C 126 6, 106 10, 82 6 C 62 2, 44 -8, 36 -18 Z'))

RAMIE_PRZOD = 'M -112 -330 C -138 -292, -146 -250, -138 -222 C -132 -210, -116 -212, -114 -226 C -112 -252, -106 -282, -92 -312 Z'
DLON_PRZOD = 'M -140 -228 C -138 -242, -122 -246, -114 -236 C -106 -226, -110 -208, -124 -206 C -136 -206, -142 -216, -140 -228 Z'
def lapki_przod():
    out = ''
    for sx in (1, -1):
        m = f'scale({sx} 1)'
        out += g(m, P('c', RAMIE_PRZOD), P('f', RAMIE_PRZOD, ' transform="translate(-7 -4)"'), P('r', DLON_PRZOD))
    return out

def przod():
    return (stopy_przod()
            + ucho_przod(-104, -604, -18) + ucho_przod(104, -604, 18)
            + P('f', TULOW_PRZOD) + P('c', CIEN_PRZOD) + lapki_przod()
            + P('c', 'M -62 -428 C -30 -404, 30 -404, 62 -428 C 40 -398, 20 -392, 0 -390 C -20 -392, -40 -398, -62 -428 Z')
            + P('f', GLOWA_PRZOD)
            + oko(-38, -500) + oko(38, -500, lustro=True)
            + P('r', 'M -12 -418 C -4 -422, 4 -422, 12 -418 C 10 -410, 4 -404, 0 -404 C -4 -404, -10 -410, -12 -418 Z'))

def tyl():
    t = ogon([((0, -40), (10, 20), (-120, 30), (-190, 10)), ((-190, 10), (-250, -6), (-270, -40), (-250, -70))], 26, 6)
    return (stopy_przod()
            + ucho_przod(-104, -604, -18, tyl=True) + ucho_przod(104, -604, 18, tyl=True)
            + P('f', TULOW_PRZOD) + P('c', CIEN_PRZOD) + lapki_przod()
            + P('f', 'M 0 -588 C 62 -588, 96 -548, 94 -500 C 92 -452, 50 -420, 0 -412 C -50 -420, -92 -452, -94 -500 C -96 -548, -62 -588, 0 -588 Z')
            + P('c', 'M -70 -436 C -40 -416, 40 -416, 70 -436 C 50 -414, 26 -408, 0 -408 C -26 -408, -50 -414, -70 -436 Z')
            + P('r', t) )

def trzy_czwarte():
    """3/4 z przodu, głowa w prawo: widać oba oczy, oba uszy, pyszczek w prawo."""
    t = ogon([((-90, -60), (-170, -40), (-200, -140), (-170, -230)), ((-170, -230), (-150, -290), (-190, -330), (-215, -320))], 26, 6)
    glowa34 = 'M -98 -516 C -98 -568, -56 -598, -4 -598 C 48 -598, 84 -566, 90 -526 C 104 -500, 122 -474, 126 -458 C 118 -440, 70 -416, 24 -408 C -40 -404, -98 -452, -98 -516 Z'
    return (P('r', t)
            + P('rc', 'M 70 -36 L 92 -36 C 100 -20, 130 -10, 156 -6 C 160 2, 140 6, 116 4 C 92 2, 74 -8, 68 -18 Z')
            + ucho_przod(60, -628, 12, s=.78)
            + P('f', 'M -60 -420 C -104 -360, -138 -252, -132 -150 C -128 -64, -76 -22, 4 -22 C 84 -22, 132 -64, 132 -150 C 134 -252, 108 -360, 74 -420 Z')
            + P('c', 'M -130 -120 C -120 -54, -72 -22, 4 -22 C 80 -22, 124 -54, 130 -120 C 110 -74, 66 -50, 4 -50 C -60 -50, -110 -74, -130 -120 Z')
            + P('r', 'M -36 -40 L -60 -40 C -56 -22, -40 -8, -10 -2 C 14 4, 30 0, 26 -8 C 6 -14, -20 -24, -36 -40 Z')
            + g('scale(-.92 1) translate(-6 0)', P('c', RAMIE_PRZOD), P('rc', DLON_PRZOD))
            + reka_34()
            + P('c', 'M -50 -430 C -10 -402, 60 -404, 100 -430 C 70 -400, 40 -394, 20 -392 C -10 -394, -34 -406, -50 -430 Z')
            + ucho_przod(-92, -612, -22)
            + P('f', glowa34)
            + P('c', 'M 40 -414 C 80 -424, 108 -440, 124 -458 C 118 -440, 76 -418, 30 -409 Z')
            + oko(-22, -504) + g('translate(70 -498) scale(.62 .9)', P('o', OKO_MIGDAL_L))
            + P('r', 'M 116 -470 C 124 -472, 132 -468, 132 -460 C 130 -452, 122 -450, 116 -452 C 112 -458, 112 -466, 116 -470 Z'))

def reka_34():
    d = 'M -92 -350 C -112 -312, -114 -270, -96 -244 C -88 -234, -74 -238, -74 -250 C -84 -276, -80 -312, -66 -344 Z'
    return (P('c', d) + P('f', d, ' transform="translate(-8 -5)"')
            + P('r', 'M -98 -256 C -88 -264, -72 -262, -68 -248 C -64 -234, -76 -224, -88 -228 C -98 -232, -102 -246, -98 -256 Z'))

# =====================================================================
# NA CZTERECH ŁAPACH (bieg po mapie). Ta sama głowa, ta sama skala.
# =====================================================================
def noga(pts, w, cls='r'):
    """Łapa zwężana: udo/ramię grube, potem coraz cieńsza; okrągłe końce = gładkie stawy."""
    mn = [1.0, 0.72, 0.58]
    return ''.join(S(cls, f'M {a[0]} {a[1]} L {c[0]} {c[1]}', round(w * mn[min(i, 2)], 1))
                   for i, (a, c) in enumerate(zip(pts, pts[1:])))

def lapa(x, y, rot=0, cls='r'):
    """Prosta łapka: mała zaokrąglona plamka wystająca spod brzuszka (jak na pierwszym arkuszu)."""
    return g(f'translate({x} {y}) rotate({rot})', P(cls, 'M -24 0 C -24 -12, -8 -16, 8 -14 C 22 -12, 30 -6, 30 0 C 30 6, 18 8, 2 8 C -14 8, -24 6, -24 0 Z'))

def czworonog(tulow, cien, glowa_xy, glowa_rot, ogon_d, lapy_dalsze, lapy_blizsze, udo, dy=0):
    cialo = g(f'translate(0 {dy})', P('r', ogon_d))
    # wszystkie łapki za ciałem – wystają spod brzuszka
    return (cialo + ''.join(lapy_dalsze) + ''.join(lapy_blizsze)
            + g(f'translate(0 {dy})', P('f', tulow), P('c', cien), P('f', udo[0]), P('c', udo[1]))
            + glowa_na(glowa_xy[0], glowa_xy[1] + dy, rot=glowa_rot))

def trucht():
    tul = 'M -210 -190 C -220 -270, -130 -310, -20 -304 C 80 -298, 150 -270, 168 -210 C 182 -158, 148 -116, 76 -110 C -4 -104, -104 -104, -164 -118 C -200 -128, -206 -160, -210 -190 Z'
    cien = 'M -208 -170 C -200 -140, -186 -126, -164 -118 C -104 -104, -4 -104, 76 -110 C 130 -114, 160 -140, 168 -172 C 150 -146, 110 -134, 60 -132 C -20 -128, -120 -132, -170 -146 C -190 -152, -202 -160, -208 -170 Z'
    udo = ('M -236 -190 C -236 -250, -170 -270, -126 -246 C -86 -224, -84 -160, -112 -130 C -140 -104, -200 -104, -224 -134 C -234 -148, -236 -168, -236 -190 Z',
           'M -234 -160 C -224 -128, -184 -114, -146 -120 C -122 -124, -104 -136, -96 -150 C -100 -126, -118 -110, -144 -104 C -184 -98, -220 -110, -230 -136 C -233 -144, -234 -152, -234 -160 Z')
    og = ogon([((-226, -210), (-300, -230), (-310, -330), (-270, -400)), ((-270, -400), (-250, -440), (-210, -440), (-196, -414))], 28, 6)
    dal = [lapa(-214, -14, 22, 'rc'), lapa(110, -8, 0, 'rc')]
    bli = [lapa(-150, -8, 0), lapa(136, -22, -22)]
    return czworonog(tul, cien, (150, -196), 8, og, dal, bli, udo, dy=94)

def skok():
    tul = 'M -230 -300 C -236 -370, -140 -404, -20 -398 C 90 -392, 160 -364, 178 -310 C 190 -262, 156 -232, 80 -226 C -10 -220, -120 -222, -180 -236 C -214 -246, -226 -270, -230 -300 Z'
    cien = 'M -228 -282 C -220 -256, -204 -244, -180 -236 C -120 -222, -10 -220, 80 -226 C 132 -230, 166 -252, 176 -280 C 156 -258, 116 -250, 66 -248 C -20 -244, -130 -248, -182 -260 C -204 -266, -220 -272, -228 -282 Z'
    udo = ('M -250 -300 C -250 -356, -186 -376, -144 -354 C -106 -332, -104 -272, -132 -246 C -160 -222, -216 -224, -238 -250 C -248 -262, -250 -282, -250 -300 Z',
           'M -248 -272 C -236 -242, -196 -230, -160 -236 C -138 -240, -122 -252, -114 -264 C -118 -242, -136 -228, -160 -222 C -198 -216, -232 -228, -242 -250 C -246 -258, -248 -264, -248 -272 Z')
    og = ogon([((-244, -320), (-300, -330), (-340, -360), (-350, -410)), ((-350, -410), (-356, -440), (-330, -460), (-306, -446))], 28, 6)
    dal = [lapa(-236, -246, 14, 'rc'), lapa(196, -266, -8, 'rc')]
    bli = [lapa(-252, -234, 18), lapa(186, -248, -4)]
    cien_ziemi = '<ellipse class="c" cx="-20" cy="-4" rx="230" ry="10" opacity=".7"/>'
    return cien_ziemi + czworonog(tul, cien, (152, -318), -6, og, dal, bli, udo)

def czajenie():
    tul = 'M -200 -110 C -206 -190, -120 -230, -20 -222 C 70 -214, 130 -170, 140 -118 C 148 -76, 110 -40, 50 -36 C -30 -30, -110 -32, -160 -44 C -194 -54, -198 -84, -200 -110 Z'
    cien = 'M -198 -92 C -192 -66, -180 -52, -160 -44 C -110 -32, -30 -30, 50 -36 C 104 -40, 136 -68, 140 -104 C 120 -74, 84 -62, 40 -60 C -30 -56, -120 -60, -168 -70 C -186 -76, -194 -84, -198 -92 Z'
    udo = ('M -226 -110 C -226 -168, -160 -188, -118 -164 C -80 -142, -80 -82, -108 -54 C -136 -30, -192 -32, -214 -58 C -224 -72, -226 -92, -226 -110 Z',
           'M -224 -82 C -212 -52, -172 -40, -136 -46 C -114 -50, -98 -62, -90 -74 C -94 -52, -112 -38, -136 -32 C -174 -26, -208 -38, -218 -60 C -222 -68, -224 -74, -224 -82 Z')
    og = ogon([((-220, -130), (-290, -170), (-300, -270), (-250, -320)), ((-250, -320), (-220, -350), (-180, -340), (-176, -312))], 28, 6)
    dal = [lapa(-112, -8, 0, 'rc'), lapa(134, -8, 0, 'rc')]
    bli = [lapa(-172, -8, 0), lapa(84, -8, 0)]
    return czworonog(tul, cien, (124, -100), 22, og, dal, bli, udo, dy=14)

# =====================================================================
# PORTRETY (głowa + czysto zakończone popiersie)
# =====================================================================
POPIERSIE = [
    P('f', 'M -56 -20 C -70 30, -96 70, -110 110 L 150 110 C 130 60, 100 20, 62 -12 Z'),
]

def portret(oko='migdal', rot=0, usta=False, znaki=False):
    z = ''
    if znaki:
        z = (S('o', 'M -10 -258 L -2 -222', 7) + S('o', 'M 30 -244 L 14 -214', 7)
             + S('o', 'M 50 -210 L 24 -200', 7))
    return ''.join(POPIERSIE) + glowa_na(0, 0, rot=rot, oko=oko, usta=usta) + z

# =====================================================================
# ARKUSZ
# =====================================================================
def poza(id_, tytul, x, y, s, tresc):
    return (f'<g id="{id_}" data-tytul="{tytul}" transform="translate({x} {y}) scale({s})">{tresc}</g>')

def arkusz():
    css = ''.join(f'.{k}{{fill:{v[0]}}}.ln-{k}{{fill:none;stroke:{v[0]};stroke-linecap:round;stroke-linejoin:round}}'
                  for k, v in PALETA.items())
    T = 0.52; Q = 0.5; R = 0.62
    pozy = [
        poza('poza-glowna', '1. Poza główna – poszukiwacz przygód', 300, 712, 1.0, poza_glowna()),
        poza('przod', '2. Przód', 615, 430, T, przod()),
        poza('profil', '3. Profil prawy', 870, 430, T, profil()),
        poza('trzy-czwarte', '4. 3/4 z przodu', 1135, 430, T, trzy_czwarte()),
        poza('tyl', '5. Tył', 1380, 430, T, tyl()),
        poza('czajenie', '6. Na czterech – czajenie / węszenie', 655, 700, Q, czajenie()),
        poza('trucht', '7. Na czterech – trucht (mapa)', 985, 700, Q, trucht()),
        poza('skok', '8. Na czterech – skok', 1335, 700, Q, skok()),
        poza('mina-spokojna', '9. Mina: spokojna (migdał)', 175, 958, R, portret()),
        poza('mina-czujna', '10. Mina: czujna (okrągłe oko)', 475, 958, R, portret('okragle', znaki=True)),
        poza('mina-wesola', '11. Mina: wesoła', 775, 958, R, portret('wesole')),
        poza('mina-krzyk', '12. Mina: ziewanie / krzyk', 1075, 958, R, portret('okragle', rot=-14, usta=True)),
        poza('mina-zla', '13. Mina: zła / zdeterminowana', 1375, 958, R, portret('zle')),
    ]
    return (f'<svg id="biala-mysz" viewBox="0 0 1536 1024" xmlns="http://www.w3.org/2000/svg">'
            f'<style>{css}</style><defs><clipPath id="klip-glowa"><path d="{GLOWA_KSZTALT}"/></clipPath></defs><rect class="pa" width="1536" height="1024"/>' + ''.join(pozy) + '</svg>')

def strona():
    legenda = ''.join(f'<span><i style="background:{v[0]}"></i>{k} – {v[1]}</span>' for k, v in PALETA.items())
    return f'''<!DOCTYPE html>
<html lang="pl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Biała mysz – arkusz v2</title>
<style>body{{margin:0;background:#FBF9F7;font:13px system-ui,sans-serif;color:#231F20}}
svg{{width:100%;height:auto;display:block}}.leg{{display:flex;flex-wrap:wrap;gap:6px 14px;padding:10px 14px}}
.leg i{{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-2px;border:1px solid #0001}}</style>
</head><body>
<!-- WYGENEROWANE przez biala_mysz_gen.py – zmiany rób w generatorze. -->
{arkusz()}
<div class="leg">{legenda}</div>
</body></html>
'''

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'biala_mysz.html')
    open(out, 'w', encoding='utf-8').write(strona())
    print('zapisano', out)
