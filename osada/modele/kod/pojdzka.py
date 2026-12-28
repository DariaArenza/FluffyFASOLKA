"""Pójdźka, 25 cm. Płaska głowa, poważne jasne brwi, żółte oczy, piórka jak dachówki, torba posłańca."""
from lib import *
import lib
def skret(p):
    p = np.array(p, float); a = gl(1.45, 1.75, p[:,2])*math.radians(12); c, s = np.cos(a), np.sin(a); x, y = p[:,0].copy(), p[:,1].copy(); p[:,0], p[:,1] = c*x-s*y, s*x+c*y; return p
def tul(p): return smin(ell(p, (0,.03,.98), (.590,.550,.66)), ell(p, (0,.0,1.46), (.45,.42,.36)), .26)
def glowa(p): q = odb(p); d = ell(p, (0,.0,1.95), (.545,.485,.435)); d = smax(d, p[:,2]-2.33+.14*p[:,1]**2, .25); return smin(d, ell(q, (.215,-.235,1.90), (.265,.235,.265)), .10)
OKO = A(.245,-.42,1.965)
def szlara(p): q = odb(p); return smax(np.minimum(glowa(p)-.018, 9), -(.265-np.linalg.norm((q-A(.195,0,1.91))*A(1,0,.92), axis=1)), .03)+9*(p[:,1] > .05)
def brew(p): q = odb(p); return lancuch(q, [(.055,-.455,2.085),(.21,-.445,2.135),(.40,-.330,2.095)], (.024,.034,.016), .05)
def skrz(p):
    q = odb(p); return smax(ell(q, (.535,.08,1.02), (.15,.40,.60), rot("x",-12) @ rot("y",5)), -9+0*p[:,0], .02)
def nogi(p): q = odb(p); return con(q, (.24,.0,.42), (.245,-.02,.13), .22, .11)
def palce(p):
    q = odb(p); d = kul(q, (.245,-.03,.065), .07)
    for a in (-24,0,24): x, y = math.sin(math.radians(a)), -math.cos(math.radians(a)); d = smin(d, lancuch(q, [(.245,-.03,.065),(.245+x*.13,-.03+y*.13,.062),(.245+x*.22,-.03+y*.22,.036)], (.045,.042,.034), .02), .025)
    return smin(d, con(q, (.245,.0,.06), (.245,.14,.036), .045, .034), .025)
def buduj():
    nowa("pojdzka"); lib.POZA.append(skret); L, H = (-.85,-.75,-.02), (.85,.85,2.5); mp = m_mat("piora", None, .8, .05); br, ciem, krem, bial = A(*hx("76573D")), A(*hx("5A4130")), A(*hx("D9C6A2")), A(*hx("EADCC0"))
    def b(n, f, m, h=.012, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    def kt(p): w = gl(.02,-.12,p[:,1])[:,None]; return br*(1-w)+krem*w
    bryla("tulow", tul, L, H, .014, mp, kol=kt); bryla("glowa", glowa, (-.7,-.7,1.4), (.7,.7,2.5), .011, mp, kol=lambda p: np.tile(br, (len(p),1))); b("szlara", szlara, m_mat("szlara", "DECDAC"), .009, (-.7,-.7,1.5), (.7,.0,2.4)); b("brwi", brew, m_mat("brwi", "E6D7B8"), .008, (-.5,-.6,1.9), (.5,-.2,2.3)); bryla("skrzydla", skrz, L, H, .014, mp, kol=lambda p: np.tile(ciem, (len(p),1))); b("nogi", nogi, m_mat("nogawki", "DCCBA8"), .010, (-.5,-.4,.0), (.5,.4,.7)); b("palce", palce, m_mat("palce", "A98F6C", .6), .008, (-.5,-.4,-.01), (.5,.3,.2))
    for s in (-1, 1):   # oczy: obwódka, tęczówka, źrenica
        o = na([OKO*A(s,1,1)], glowa, .015)[0]; k = norm(A(s*.20,-1,.02)); e1 = norm(np.cross(A(0,0,1), k)); R = np.stack([e1, -k, np.cross(-k, e1)*-1], 1); R[:,2] = np.cross(R[:,0], R[:,1])
        t = Mt("teczowka"); uv = t.w("TexCoord"); sx = t.w("SeparateXYZ"); t.l(uv.outputs["UV"], sx.inputs[0]); rr = t.w("ValToRGB"); t.l(sx.outputs[1], rr.inputs[0]); el = rr.color_ramp.elements; el[0].position = 0; el[0].color = hx("070504")+(1,); el[1].position = 1; el[1].color = hx("17100A")+(1,)
        for ps, c in ((.235,"070504"),(.255,"C98A1E"),(.30,"E0A92E"),(.355,"B87A1C"),(.375,"17100A")): x = el.new(ps); x.color = hx(c)+(1,)
        t.set(Base_Color=rr.outputs[0], Roughness=.14, Coat_Weight=1., Coat_Roughness=.03); kulka("oko", o-k*.058, .128, t.m, R); c = o-k*.058; up = norm(A(-s*.10,-.30,1.)); lid = lambda p: smax(np.abs(kul(p, c, .134))-.008, -((p-c)@up)+.058, .008); b("powieka", lid, m_mat("powieka", "CDB68E"), .006, c-.16, c+.16)
    b("dziob", lambda p: smin(lancuch(p, [(0,-.475,1.925),(0,-.545,1.875),(0,-.548,1.80)], (.060,.046,.014), .03), 9, .01), m_mat("dziob", "A8925E", .42), .006, (-.1,-.65,1.7), (.1,-.3,2.1))
    # ---- piórka
    def rozrzut(f, lo, hi, n, d, maska, z=1): v, t = siatka(f, lo, hi, .03); P, N = punkty(v, t, n, maska, z); ok = rzadko(P, d); P, N = P[ok], N[ok]; i = np.argsort(P[:,2]); return P[i], N[i]
    r = np.random.default_rng(6)
    def plam(baza, plama, x0, y0, rx, ry, odc=.12):
        def k(u, v, i): m = np.clip(1.6-1.6*np.sqrt((u-x0)**2/rx**2+(v-y0)**2/ry**2), 0, 1)[...,None]; return (baza+(plama-baza)*m)*(1+odc*(((i*37)%11)/5.5-1))*(.88+.14*v[...,None])
        return k
    dol = A(0,.0,-1.)
    P, N = rozrzut(tul, L, H, 9000, .080, lambda p: 1.*(p[:,1] < .02)*(p[:,2] > .45)*(p[:,2] < 1.72)*(skrz(p) > .0)); piora("piersi", P, N, np.tile(dol, (len(P),1)), .185, .075, plam(krem, A(*hx("8A6748")), 0, .72, .34, .30, .05), mp, .05, .12, 1)
    P, N = rozrzut(tul, L, H, 9000, .085, lambda p: 1.*(p[:,1] > -.02)*(p[:,2] > .50)*(p[:,2] < 1.80)*(skrz(p) > .0), 2); piora("plecy", P, N, np.tile(A(0,.1,-1), (len(P),1)), .21, .085, plam(br, bial, 0, .70, .30, .17), mp, .08, .14, 2)
    P, N = rozrzut(glowa, (-.7,-.7,1.4), (.7,.7,2.5), 12000, .058, lambda p: 1.*(szlara(p) > .012)*(brew(p) > .012)*(p[:,2] > 1.62), 3); piora("glowa_p", P, N, norm(P-A(0,-.75,2.12)), .125, .052, plam(br, krem, 0, .68, .26, .24), mp, .10, .12, 3)
    P, N = rozrzut(skrz, L, H, 12000, .085, lambda p: 1.*(p[:,2] > .72)*(tul(p) > -.02)*(np.abs(p[:,0]) > .3), 4); piora("pokrywy", P, N, np.tile(A(0,.30,-1), (len(P),1)), .20, .080, plam(ciem*1.15, bial, .1, .70, .30, .15), mp, .07, .14, 4)
    for s in (-1, 1):   # lotki
        for j in range(3):
            n = 8; t = np.linspace(0, 1, n); q = np.c_[np.full(n, s*(.66-.02*j)), -.06+.36*t, .80-.10*t-.02*j]; q = na(q*A(1,1,1), skrz, .012+.012*(2-j)); g = grad(skrz, q); 
            def kl(u, v, i): m = (np.sin(v*17) > .45)[...,None]*(np.abs(u) < .75)[...,None]*.75; return ciem+(krem-ciem)*m
            if j == 1: piora("lotki", q, g, np.tile(A(0,.42,-1), (n,1)), np.linspace(.40,.46,n), .075, kl, mp, .02, .10, 5, .02, .5)
    t = np.linspace(-1, 1, 7); q = np.c_[t*.17, .47-.05*t*t, np.full(7, .56)]; piora("ogon", q, np.tile(A(0,1,.25), (7,1))/1.03, np.c_[t*.22, np.full(7,.25), -np.ones(7)], .36, .085, lambda u, v, i: ciem+(krem-ciem)*((np.sin(v*20) > .4)*.75)[...,None], mp, .0, .10, 6, .01, .3)
    # torba posłańca i szalik
    skr = m_mat("skora_torby", "6E4528", .55); mos = m_mat("mosiadz_mat", "A9854C", .4); zi = 1.0
    pas = lambda p: smax(np.abs(smin(tul(p), 9, .01)-.070)-.016, np.abs((p[:,0]*.62+(p[:,2]-1.22))/1.177)-.040, .014); b("pasek", pas, m_mat("skora_pasa", "4A2E1E", .55), .009, (-.8,-.7,.6), (.8,.75,1.9))
    c = A(.55,-.38,.64); R = rot("z", 48) @ rot("x", -6); q = lambda p: pud(p, c, (.185,.075,.145), .035, R); b("torba", lambda p: q(p)-.006*szum(p,3,2), skr, .008, c-.35, c+.35)
    kl = lambda p: (lambda u: smax(np.abs(pud(u, (0,0,.0), (.195,.090,.155), .04))-.012, smax(-(u[:,2]-.0+.35*np.abs(u[:,0])*0+.045-.10*(u[:,0]/.19)**2), u[:,1]-.05, .02), .016))((p-c)@R); b("klapa", kl, m_mat("skora_klapy", "845634", .55), .008, c-.36, c+.36); kulka("guzik", c+R@A(0,-.105,-.005), (.028,.02,.028), mos)
    rura("list", [c+R@A(-.09,.0,.10), c+R@A(-.10,.01,.17), c+R@A(-.115,.015,.27)], .040, m_mat("papier", "D8C7A0"), 16)
    def szal(p): a = np.arctan2(p[:,0], -p[:,1]); u = p[:,2]-(1.555-.04*np.cos(a)); return np.sqrt((u*1.15)**2+(np.hypot(p[:,0],p[:,1]*1.06)-.435)**2)-.078-.012*np.sin(a*5+u*22+szum(p,2,1)*2)
    b("szal", szal, m_mat("musztardowy", "A67A34"), .010, (-.7,-.7,1.3), (.7,.7,1.8))
    lib.POZA.pop(); return lib.KOL[-1]
