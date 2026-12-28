"""Jeż, 25 cm. Gładki kremowy pyszczek, koralikowe oczy, kubrak z paskiem, gęste kolce."""
from lib import *
import lib
# ręce w lustrzanych współrzędnych: 1 = lewa (przy pasie), -1 = prawa (na młotku); w, f, n, s dłoni
RECE = {1: ([(.38,.0,1.34),(.70,-.10,1.08),(.44,-.55,.98)], (-.85,-.55,-.10), (-.45,.85,-.1), (0,0,1)), -1: ([(.38,.0,1.34),(.69,-.12,1.12),(.70,-.52,1.05)], (0,-1,-.10), (0,.05,-1), (-1,0,0))}
MX, MY = -.70, -.65      # trzonek młotka
def dwie(f): return lambda p: np.minimum(*[f(p*A(s,1,1), *RECE[s]) for s in (1,-1)])
def skret(p):
    p = np.array(p, float); a = gl(1.45, 1.75, p[:,2])*math.radians(-10); c, s = np.cos(a), np.sin(a); x, y = p[:,0].copy(), p[:,1].copy(); p[:,0], p[:,1] = c*x-s*y, s*x+c*y; return p
def glowa(p):
    q = odb(p); d = ell(p, (0,.0,1.91), (.430,.405,.385)); d = smin(d, ell(q, (.21,-.15,1.83), (.235,.235,.205)), .12)
    d = smin(d, lancuch(p, [(0,-.26,1.87),(0,-.46,1.845),(0,-.625,1.865)], (.215,.130,.066), .05), .18); return d
def gran(p):
    x, y, z = p.T; g = np.where(z > 1.6, -.10+.20*gl(2.05,1.75,z)-.12*gl(2.05,2.3,z), .10-.06*gl(1.5,1.2,z)+.02*np.sin(z*5)); return smax(g-y, .36-z, .10)
def kapt(p):   # brązowa czapa i grzbiet pod kolcami
    x, y, z = p.T; d = smin(ell(p, (0,.03,1.93), (.460,.430,.405)), ell(p, (0,.13,1.10), (.38,.33,.60)), .25)
    g = -.10+.20*gl(2.05,1.75,z)-.12*gl(2.05,2.3,z)+.16*np.exp(-((np.abs(x)-.0)/.09)**2)*0; g = np.where(z > 1.6, g, .10); return smax(d, g-y, .05)
def ucho(p): return ell(odb(p), (.352,-.125,2.17), (.100,.055,.102), rot("z",-25) @ rot("y",28))
def uchow(p): return ell(odb(p), (.349,-.162,2.167), (.066,.034,.068), rot("z",-25) @ rot("y",28))
def tul(p): return smin(con(p, (0,.02,1.36), (0,.02,.80), .27, .40), ell(p, (0,-.03,1.0), (.37,.38,.36)), .1)
def fal(p): a = np.arctan2(p[:,0], -p[:,1]); return .018*np.sin(a*9+szum(p,1.2,2)*2.5)*gl(.95,.55,p[:,2])+.010*szum(p,2.4,2)
def brzuch(p): return smin(smin(ell(p, (0,-.02,.84), (.610,.585,.60)), ell(p, (0,.03,1.34), (.40,.36,.34)), .30), 9, .01)
def gran(p):
    x, y, z = p.T; g = np.where(z > 1.6, -.10+.20*gl(2.05,1.75,z)-.12*gl(2.05,2.3,z), .10-.06*gl(1.5,1.2,z)+.02*np.sin(z*5)); return smax(g-y, .36-z, .10)
def kapt(p):   # brązowa czapa i grzbiet pod kolcami
    x, y, z = p.T; d = smin(smin(ell(p, (0,.03,1.93), (.460,.430,.405)), brzuch(p)-.028, .20), ell(p, (0,.22,1.06), (.55,.43,.66)), .15)
    return smax(d, gran(p), .05)
@dwie
def rece(q, P, f, n, s): return smin(lancuch(q, P, (.150,.128,.082), .07), lapka(q, P[2], f, n, s, .098), .04)
def nogi(p): q = odb(p); return smin(con(q, (.25,.0,.46), (.255,.02,.15), .235, .135), stopa(p), .06)
def cialo(p): return smin(smin(brzuch(p), rece(p), .06), nogi(p), .08)
def stopa(p):
    q = odb(p); d = ell(q, (.262,-.10,.082), (.132,.225,.084))
    for i in (-1,0,1): d = smin(d, kul(q, (.268+i*.072,-.282+abs(i)*.022,.056), .049), .022)
    return smax(d, -p[:,2]+.002, .02)
def fal(p): a = np.arctan2(p[:,0], -p[:,1]); return .012*np.sin(a*10+szum(p,1.2,2)*2.5)*gl(.95,.6,p[:,2])+.008*szum(p,2.4,2)
@dwie
def rekaw(q, P, *_):
    u = np.linalg.norm(q-A(*P[1]), axis=1); d = lancuch(q, P, (.180,.166,.122), .08)-.010*szum(q,3,2)-.010*np.sin(u*36+szum(q,2,1))*np.exp(-(u/.2)**2); w = norm(A(*P[2])-A(*P[1])); return smax(d, (q-A(*P[2]))@w+.075, .03)
def koszula(p):
    q = odb(p); m = -gran(p)+.03; t = np.maximum.reduce([brzuch(p)-.024-.7*fal(p), .74-p[:,2], p[:,2]-1.56]); t = smax(smax(t, -(brzuch(p)-.004), .01), m, .02)
    return smin(t, rekaw(p), .05)
@dwie
def mankiet(q, P, *_):
    u = norm(A(*P[2])-A(*P[1])); c = A(*P[2])-u*.09; t = (q-c)@u; r = np.linalg.norm(q-c-t[:,None]*u, axis=1); return smax(np.abs(r-.122-.006*szum(q,4,1))-.026, np.abs(t)-.050, .03)
@dwie
def dlonie(q, P, *_): u = norm(A(*P[2])-A(*P[1])); return -((q-A(*P[2]))@u)-.12
def portki(p):
    q = odb(p); d = smin(brzuch(p), con(q, (.25,.0,.46), (.255,.02,.15), .235, .150), .08)-.022-.006*szum(p,3.5,2); z = p[:,2]; t = np.maximum(.205-z, z-.95); mk = smax(np.abs(d-.004)-.022, np.abs(z-.225)-.032, .02); return smin(smax(smax(d, t, .02), -gran(p)+.03, .02), mk, .012)
def mkam(p):
    x, y, z = p.T; pacha = .185-np.linalg.norm(np.c_[y-.0, (z-1.36)*.85], axis=1)-9*(np.abs(x) < .2); v = .010+.52*np.maximum(z-1.14, 0)-np.abs(x-.03*(z < 1.14))-9*(y > 0); dol = .60+.07*gl(.0,.30,np.abs(np.abs(x)-.13))-z; return np.maximum.reduce([z-1.58, dol, -gran(p)+.015, pacha, v])
def dkam(p): return brzuch(p)-.046-fal(p)*.6
def kamiz(p): d = dkam(p); g = mkam(p); return np.minimum(smax(np.abs(d)-.018, g, .02), smax(np.abs(d-.004)-.024, np.abs(g+.024)-.020, .016))
def pas(p): return smax(np.abs(brzuch(p)-.078)-.020, np.maximum(np.abs(p[:,2]-.80+.02*np.cos(np.arctan2(p[:,0],-p[:,1])))-.044, -gran(p)-.05), .016)
def szal(p):
    a = np.arctan2(p[:,0], -p[:,1]); c = np.stack([(.29*np.sin(a)), -.30*np.cos(a)-.0, 1.55-.045*np.cos(a)], 1); q = p-c; return np.sqrt((q[:,2]*.95)**2+(np.hypot(p[:,0],p[:,1])-.30)**2)-.092-.014*np.sin(a*5+q[:,2]*22+szum(p,2,1)*2)
def konce(p):
    d = smax(np.abs(pud(p, (.10,-.415,1.40), (.066,.05,.15), .02, rot("y",-16) @ rot("x",-10)))-0, np.abs(p[:,1]+.405+.15*(1.40-p[:,2])*0-.012*np.sin(p[:,0]*40))-.016, .012); return smin(d, ell(p, (.045,-.385,1.545), (.062,.055,.062)), .03)
def kol_g(p):
    x, y, z = p.T; a, j, c = A(*hx("D2A97F")), A(*hx("E6CBA6")), A(*hx("AE7F58")); w = gl(1.96,1.80,z); k = a+(j-a)*w[:,None]; m = gl(-.36,-.62,y)*gl(1.83,1.90,z)*.6; k = k+(c-k)*m[:,None]; m = .45*np.exp(-((np.abs(x)-.24)**2/.004+(z-1.84)**2/.003))*(y < -.15); return k+(A(*hx("D08E70"))-k)*m[:,None]
def buduj():
    nowa("jez"); lib.POZA.append(skret); L, H = (-.95,-1,-.02), (.95,.85,2.5)
    krem = m_mat("krem", "D3AB82"); braz = m_mat("braz", "5C4234"); roz = m_mat("roz", "C98F80", sss=.3); ziel = m_mat("zielony", "4C5C48"); zj = m_mat("zielony_jasny", "65755A"); rdz = m_mat("rdzawy", "9A4630"); skr = m_mat("skora_pasa", "4A2E1E", .55); cz = m_oko(); mos = m_mat("mosiadz_mat", "A9854C", .4); len_ = m_mat("len", "B9A47E")
    def b(n, f, m, h=.012, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    bryla("glowa", glowa, (-.5,-.95,1.45), (.5,.5,2.4), .010, m_mat("pyszczek", None), kol=kol_g);
    b("cialo", cialo, m_mat("futerko", "A8855F"), .010); b("dlonie", lambda p: np.minimum(smax(rece(p)-.002, dlonie(p), .02), smax(stopa(p)-.002, p[:,2]-.17, .02)), krem, .009); b("czapa", kapt, braz, .013); b("uszy", ucho, braz, .009, (-.5,-.3,1.9), (.5,.1,2.4)); b("uszy_w", uchow, roz, .007, (-.5,-.3,1.95), (.5,.05,2.35))
    b("nos", lambda p: ell(p, (0,-.688,1.882), (.062,.052,.052)), m_mat("nos", "4A2C30", .35, .1), .005, (-.1,-.82,1.80), (.1,-.65,1.96))
    o = na([(.205,-.5,1.985)], glowa)[0]
    for s in (-1, 1): kulka("oko", (s*o[0],o[1]+.010,o[2]), .054, cz)
    b("szal", szal, rdz, .010, (-.5,-.5,1.35), (.5,.5,1.75))
    b("koszula", koszula, len_, .010); b("mankiety", mankiet, m_mat("len_jasny", "CBB891"), .008, (-.9,-.8,.75), (.9,.1,1.3)); b("portki", portki, m_mat("portki", "6B4E38"), .010)
    b("kamizelka", kamiz, ziel, .010, (-.85,-.8,.45), (.85,.5,1.7)); b("pas", pas, skr, .009, (-.9,-.9,.65), (.9,.8,.95))
    y = na([(0,-.8,.78)], pas)[0][1]; b("klamra", lambda p: smax(np.abs(pud(p, (0,y-.006,.78), (.078,.05,.064), .022))-.011, np.abs(p[:,1]-y+.010)-.013, .009), mos, .005, (-.12,y-.07,.68), (.12,y+.05,.88)); rura("trzpien", [(-.07,y-.012,.78),(0,y-.026,.78),(.075,y-.014,.78)], .008, mos)
    rog = m_mat("rog", "3E2B1E", .45); nit = m_mat("nitka", "C9B78E")
    for q in na([(-.03,-.6,z) for z in (.93,1.03,1.13)], dkam, .022): kulka("guzik", q, (.027,.012,.027), rog)
    for s in (-1, 1): k = na(krzywa([(s*.21,-.6,1.02),(s*.31,-.5,1.03),(s*.41,-.4,1.01)], 30), dkam, .018); rura("kieszen", k, .015, zj, 8)
    fl_ = lambda p: portki(p); o_ = [(-1,-1),(1,-1),(1,1),(-1,1),(-1,-1)]; lat = lambda p: smax(np.abs(portki(p)-.004)-.010, pud(p, (.30,-.35,.44), (.085,.3,.075), .02, rot("y",9)), .012); b("lata", lat, rdz, .007, (.15,-.6,.3), (.45,-.1,.58))
    ys = np.linspace(-.8,-.1,200); k = np.concatenate([np.linspace(A(a[0]*.068,0,a[1]*.058), A(b_[0]*.068,0,b_[1]*.058), 12)[:-1] for a, b_ in zip(o_, o_[1:])]) @ rot("y",9).T+A(.30,-.45,.44); k = np.array([[x, ys[np.argmax(portki(np.c_[np.full(200,x), ys, np.full(200,z)]) < .016)], z] for x, _, z in k]); szwy("szew", k, .028, .0045, nit, lambda c: grad(portki, c))
    # młotek ciesielski
    dr = m_drewno("drewno", "9A7048", "6B4A2C"); dk = m_drewno("drewno_ciemne", "7A5230", "4C311C", 0); zel = m_mat("zelazo", "3E3A38", .5)
    rura("trzonek", krzywa([(MX,MY,1.055),(MX,MY,.9),(MX+.008,MY,.6),(MX,MY,.10)], 24), np.r_[.035,.050,.050,np.linspace(.045,.05,21)], dr, 16); b("obuch", lambda p: pud(p, (MX,MY,.15), (.215,.115,.125), .035)+.004*szum(p,5,2), dk, .011, (MX-.3,MY-.2,-.01), (MX+.3,MY+.2,.34))
    for x in (-.15,.15): b("okucie", lambda p: smax(np.abs(pud(p, (MX+x,MY,.15), (.3,.119,.129), .036))-.007, np.abs(p[:,0]-MX-x)-.024, .006), zel, .007, (MX+x-.05,MY-.18,-.02), (MX+x+.05,MY+.18,.32))
    v, t = siatka(kapt, L, H, .025); P, N = punkty(v, t, 120000, lambda p: 1.*(rece(p) > .03)*(ucho(p) > .035)*(gran(p) < -.012)*(p[:,2] > .40), 5); ok = rzadko(P, .026); P, N = P[ok], N[ok]; z = P[:,2]
    fl = np.stack([P[:,0]*.9, .55+.35*gl(1.9,2.3,z), -.80+1.0*gl(1.7,2.3,z)], 1); br = np.clip(gran(P)/-.22, 0, 1); fl[:,1] -= (1-br)*1.1*gl(1.7,2.1,z); fl[:,0] += np.sign(P[:,0])*(1-br)*.9*gl(1.5,1.75,z); kolce("kolce", P, N, fl, .17+.19*br, .0125, m_kolce(), .62+.35*gl(1.8,2.2,z)+.35*(1-br)*(z > 1.65)); print("czas: kolców", len(P))
    lib.POZA.pop(); return lib.KOL[-1]
