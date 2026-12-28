"""Bulwiak, 25 cm. Mieszkaniec ziemi: gruszkowaty, wielki nos, odstające uszy, ogrodniczki, dynia pod pachą. Bez ust."""
from lib import *
import lib
# ręce w lustrzanych współrzędnych: 1 = lewa (obejmuje dynię), -1 = prawa (swobodna)
RECE = {1: ([(.31,.02,1.10),(.66,.02,.93),(.66,-.37,.80)], (-.55,-.85,-.05), (-.55,.80,-.1), (0,-.1,1)), -1: ([(.31,.02,1.10),(.55,-.02,.86),(.60,-.20,.62)], (.05,-.45,-1), (-1,.1,0), (0,-1,.3))}
DY = A(.60,-.24,.74); RD = .205
def dwie(f): return lambda p: np.minimum(*[f(p*A(s,1,1), *RECE[s]) for s in (1,-1)])
def skret(p):
    p = np.array(p, float); w = gl(1.18, 1.42, p[:,2]); a = w*math.radians(9); c, s = np.cos(a), np.sin(a); x, y = p[:,0].copy(), p[:,1].copy(); p[:,0], p[:,1] = c*x-s*y, s*x+c*y
    b = w*math.radians(-4); c, s = np.cos(b), np.sin(b); x, z = p[:,0].copy(), p[:,2]-1.3; p[:,0], p[:,2] = c*x+s*z, -s*x+c*z+1.3; return p
OK, RO = A(.200,-.360,1.835), .150
def czaszka(p):
    q = odb(p); d = smin(ell(p, (0,.02,1.80), (.465,.445,.43)), ell(p, (0,.0,1.60), (.50,.44,.33)), .22); d = smin(d, ell(q, (.25,-.21,1.54), (.23,.21,.19)), .12)      # policzki
    return smin(d, ell(p, (0,-.30,1.45), (.22,.17,.12)), .12)
def nos(p): return smin(ell(p, (0,-.555,1.635), (.135,.142,.122)), ell(odb(p), (.095,-.49,1.60), (.085,.085,.075)), .05)
def ucho(p):
    q = odb(p); R = rot("z",24) @ rot("y",20); d = smin(ell(q, (.655,.06,1.72), (.235,.058,.165), R), con(q, (.42,.0,1.70), (.60,.05,1.72), .10, .07), .08); return smax(d, -ell(q, (.650,-.012,1.72), (.172,.066,.110), R), .035)
def glowa(p):
    q = odb(p); d = smin(czaszka(p), nos(p), .07); d = smin(d, kul(q, OK, RO+.020), .10); d = smin(d, ucho(p), .05)
    w = q-OK; d = smax(d, -(np.linalg.norm(w, axis=1)-RO-.001), .004); szp = (np.hypot(w[:,0]/.140, (w[:,2]-.004)/np.where(w[:,2] > .004, .104-.10*w[:,0], .122))-1)*.12; return smax(d, -smax(np.maximum(np.linalg.norm(w, axis=1)-RO-.09, w[:,1]+.02), szp, .015), .018)
def tul(p): return smin(ell(p, (0,-.03,.69), (.500,.485,.40)), ell(p, (0,.03,1.06), (.335,.30,.30)), .30)
@dwie
def rece(q, P, f, n, s): return smin(lancuch(q, P, (.125,.108,.078), .07), lapka(q, P[2], f, n, s, .100, 3, .075), .04)
def nogi(p):
    q = odb(p); d = con(q, (.22,.0,.36), (.235,.0,.12), .19, .12); s = ell(q, (.25,-.13,.085), (.150,.245,.088))
    for i in (-1,0,1): s = smin(s, kul(q, (.255+i*.088,-.335+abs(i)*.030,.064), .060-.008*abs(i)), .025)
    return smax(smin(d, s, .07), .002-p[:,2], .02)
def cialo(p): return smin(smin(tul(p), rece(p), .06), nogi(p), .06)
def kol(p):
    x, y, z = p.T; X = np.abs(x); a, j, r_, c = (A(*hx(h)) for h in ("B98360","DDB48E","A85A44","84503A")); g = z > 1.3
    k = np.tile(a, (len(p),1)); w = gl(1.62,1.42,z)*g*.55; k = k+(j-k)*w[:,None]
    w = np.exp(-(nos(p)/.045).clip(0)**2)*.62; w = np.maximum(w, .42*np.exp(-((X-.33)**2/.012+(z-1.60)**2/.008))*(y < -.1)); w = np.maximum(w, .60*gl(.50,.82,X)*g); w = np.maximum(w, .35*gl(.12,.03,z)); k = k+(r_-k)*np.clip(w,0,1)[:,None]
    r = np.random.default_rng(8); f = norm(np.c_[r.normal(0,.9,60), -np.abs(r.normal(0,.6,60))-.1, r.normal(.25,.45,60)])*.47+A(0,0,1.80); d = np.zeros(len(p))
    for q, m in zip(f, r.uniform(.010,.024,60)): d = np.maximum(d, gl(m*1.4,m*.6,np.linalg.norm(p-q, axis=1)-np.maximum(np.linalg.norm(q-A(0,0,1.8))*0,0)))
    return k+(c-k)*(d*.55*(nos(p) > .03))[:,None]
def fal(p): a = np.arctan2(p[:,0], -p[:,1]); return .012*szum(p,2.2,2)+.008*np.sin(a*7+szum(p,1.2,2)*3)*gl(.7,.35,p[:,2])
@dwie
def rekaw(q, P, *_):
    u = np.linalg.norm(q-A(*P[1]), axis=1); d = lancuch(q, P, (.155,.148,.125), .08)-.008*szum(q,3,2)-.009*np.sin(u*40+szum(q,2,1))*np.exp(-(u/.18)**2); a, b = A(*P[1]), A(*P[2]); w = norm(b-a); return smax(d, (q-a)@w-.17, .03)
def koszula(p): d = tul(p)-.024-.6*fal(p); return smin(smax(np.maximum(d, -(tul(p)-.004)), np.maximum(p[:,2]-1.30, .60-p[:,2]), .02), rekaw(p), .05)
@dwie
def mankiet(q, P, *_): a, b = A(*P[1]), A(*P[2]); w = norm(b-a); c = a+w*.165; t = (q-c)@w; r = np.linalg.norm(q-c-t[:,None]*w, axis=1); return smax(np.abs(r-.133-.005*szum(q,4,1))-.024, np.abs(t)-.045, .028)
def kolnierz(p):
    q = odb(p); a = np.arctan2(q[:,0], -q[:,1]); r = np.hypot(p[:,0], p[:,1]-.0); z = 1.275-.055*np.cos(a); d = np.abs((r-.30)*.75-(z-p[:,2])*.62)-.020; return smax(d, np.maximum(np.abs(p[:,2]-z+.02)-.085-.05*np.exp(-((a-.30)/.22)**2), .10-a+0*r), .025)
def dsp(p): q = odb(p); return smin(tul(p), con(q, (.250,.0,.36), (.250,-.01,.12), .195, .150), .05)-.046-fal(p)
def ospo(p):        # obrys ogrodniczek: spodnie po pas i karczek z przodu
    x, y, z = p.T; pas_ = z-(.80+.05*np.cos(np.arctan2(x,-y))); kar = np.maximum.reduce([np.abs(x)-(.225+.05*gl(1.10,.80,z)), z-1.085, y]); return np.maximum(smin(pas_, kar, .10), .165-z)
def ogrod(p):
    d = dsp(p); g = ospo(p); return np.minimum.reduce([smax(np.abs(d)-.018, g, .02), smax(np.abs(d-.004)-.024, np.abs(g+.028)-.022, .016)])
def nogawka(p): return smax(np.abs(dsp(p)-.012)-.026, np.abs(p[:,2]-.195)-.038, .025)
def kieszen(p): d = dsp(p); q = pud(np.c_[p[:,0], 0*p[:,1], p[:,2]], (0,0,.70), (.150,9,.105), .04); return np.where(p[:,1] < 0, np.minimum(smax(np.abs(d-.022)-.012, q, .014), smax(np.abs(d-.026)-.017, np.maximum(q, .765-p[:,2]), .012)), 1)
def szelki(p):
    x, y, z = p.T; X = np.abs(x); l = np.where(y < .02, np.abs(X-.185), np.abs(X-.185+.30*(1.25-z)*0-.0)); l = np.where(y > .02, np.minimum(np.abs(x-(z-.98)*.62), np.abs(x+(z-.98)*.62)), l); return smax(np.abs(tul(p)-.056)-.015, np.maximum(l-.038, np.where(y < .02, np.maximum(1.02-z, z-1.185), np.maximum(.76-z, z-1.21))), .012)
def dynia(p):
    q = p-DY; a = np.arctan2(q[:,0], q[:,1]); r = np.hypot(q[:,0], q[:,1]); return ell(q, (0,0,0), (RD,RD,RD*.84))+.020*(1-np.abs(np.sin(a*5))**.7*0-np.abs(np.sin(a*5))**.6)*np.clip(r/.15,0,1)+.05*np.exp(-(r/.055)**2)
def m_oko_b():
    t = Mt("oko_bulwiaka"); uv = t.w("TexCoord"); sx = t.w("SeparateXYZ"); t.l(uv.outputs["UV"], sx.inputs[0]); rr = t.w("ValToRGB"); t.l(sx.outputs[1], rr.inputs[0]); el = rr.color_ramp.elements; el[0].position = 0; el[0].color = hx("070403")+(1,); el[1].position = 1; el[1].color = hx("E9DFCB")+(1,)
    for ps, c in ((.150,"070403"),(.165,"3E2412"),(.215,"8A5426"),(.250,"5A3216"),(.264,"24140B"),(.280,"EDE4D2")): x = el.new(ps); x.color = hx(c)+(1,)
    return t.set(Base_Color=rr.outputs[0], Roughness=.12, Coat_Weight=1., Coat_Roughness=.02).m
def buduj():
    nowa("bulwiak"); lib.POZA.append(skret); L, H = (-1.1,-.95,-.02), (1.1,.75,2.5)
    def b(n, f, m, h=.011, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    sk = m_mat("skora_bulwiaka", None, .55, .30, .05); bryla("glowa", glowa, (-1.1,-.8,1.25), (1.1,.6,2.35), .009, sk, kol=kol); bryla("cialo", cialo, L, (1.1,.75,1.5), .011, sk, kol=kol)
    mo = m_oko_b()
    for s in (-1, 1):
        k = norm(A(s*.10,-1,.02)); e = norm(np.cross(A(0,0,1), k)); R = np.stack([e, -k, np.cross(e, -k)], 1); kulka("oko", OK*A(s,1,1), RO-.003, mo, R)
    # brwi i czupryna: grube, miękkie kosmyki
    wl = m_mat("wlosy", "4A5230", .75); r = np.random.default_rng(12)
    for s in (-1, 1):
        t = np.linspace(0,1,12); q = na(np.c_[s*(.115+.20*t), np.full(12,-.6), 2.045+.050*np.sin(t*2.6)-.030*t], glowa, .010); rura("brew", q, .026*np.sin(np.linspace(.5,2.9,12))+.002, wl, 10)
    def linia(p): return p[:,2]-(1.93+.285*gl(.10,-.25,p[:,1])-.33*gl(.0,.35,p[:,1]))      # linia włosów
    vc, tc = siatka(czaszka, (-.7,-.6,1.4), (.7,.6,2.4), .03); P, N = punkty(vc, tc, 9000, lambda p: 1.*(linia(p) > 0), 4); ok = rzadko(P, .062); P, N = P[ok], N[ok]; i = np.argsort(P[:,2]); P, N = P[i], N[i]
    bryla("skora_wlosow", lambda p: smax(czaszka(p)-.012, -linia(p)-.0, .03), (-.7,-.6,1.4), (.7,.6,2.4), .012, wl)
    for q, n in zip(P, N):
        g = norm(q-A(.05,-.02,2.18))*A(1,1,.2); g = norm(g+A(.25,.10,-.25-.35*(q[1] > .1))+r.normal(0,.22,3)); g = norm(g-(g@n)*n); L_ = r.uniform(.17,.25)*(1.15 if q[2] > 2.1 else .9); u = np.linspace(0,1,12)[:,None]; w = r.normal(0,.05,3)
        rura("kosmyk", q-n*.02+g*L_*u+n*L_*(.62*u-.62*u**2)+w*u**2, .040*np.interp(u[:,0],[0,.3,.65,1],[.8,1,.75,.05])*r.uniform(.85,1.15), wl, 8)
    len_ = m_mat("len", "C9B68E"); lj = m_mat("len_jasny", "D9C9A4"); og = m_mat("ogrodniczki", "4F6157"); oj = m_mat("ogrodniczki_jasne", "63766A"); mos = m_mat("mosiadz_mat", "A9854C", .4); nit = m_mat("nitka", "C9B78E")
    b("koszula", koszula, len_, .010, (-1,-.75,.5), (1,.6,1.45)); b("mankiety", mankiet, lj, .008, (-1,-.7,.45), (1,.4,1.2)); b("kolnierz", kolnierz, lj, .008, (-.6,-.6,1.05), (.6,.6,1.45)); b("ogrodniczki", ogrod, og, .010, (-.75,-.75,.1), (.75,.7,1.2)); b("nogawki", nogawka, oj, .009, (-.6,-.4,.1), (.6,.4,.35)); b("kieszen", kieszen, oj, .007, (-.3,-.75,.45), (.3,-.2,.85)); b("szelki", szelki, og, .008, (-.6,-.6,.7), (.6,.6,1.42))
    for s in (-1, 1): q = na([(s*.185,-.6,1.045)], tul, .082)[0]; kulka("guzik", q, (.036,.016,.036), mos)
    fz = lambda p: dsp(p); ys = np.linspace(-.8,-.05,260)
    def rzut(k, od): return np.array([[x, ys[np.argmax(dsp(np.c_[np.full(260,x), ys, np.full(260,z)]) < od)], z] for x, z in k])
    k = np.array([(-.118,.74),(-.118,.64),(-.095,.627),(.095,.627),(.118,.64),(.118,.74)]); k = np.concatenate([np.linspace(k[i], k[i+1], 10)[:-1] for i in range(5)]); szwy("szew", rzut(k, .036), .030, .0045, nit, lambda c: grad(dsp, c))
    lat = lambda p: smax(np.abs(dsp(p)-.024)-.010, np.maximum(pud(p, (-.27,-.3,.40), (.080,.35,.072), .02, rot("y",-10)), p[:,1]), .012); b("lata", lat, m_mat("rdzawy", "9A4630"), .007, (-.45,-.7,.28), (-.1,-.05,.54)); o_ = [(-1,-1),(1,-1),(1,1),(-1,1),(-1,-1)]; k = np.concatenate([np.linspace(A(a[0]*.063,0,a[1]*.055), A(c[0]*.063,0,c[1]*.055), 12)[:-1] for a, c in zip(o_, o_[1:])]) @ rot("y",-10).T+A(-.27,0,.40); szwy("szew", rzut(k[:,[0,2]], .036), .028, .0045, nit, lambda c: grad(dsp, c))
    b("dynia", dynia, m_mat("dynia", "C4662C", .5, .2), .007, DY-.27, DY+.27); rura("ogonek", krzywa([DY+A(0,0,.10),DY+A(-.01,-.01,.19),DY+A(-.05,-.03,.25)], 12), np.linspace(.034,.022,12), m_mat("ogonek", "6E6A3C"), 8)
    lib.POZA.pop(); return lib.KOL[-1]
