"""Szkice trzech kosmicznych stworków do wyboru: a = szypułkowe oczy i miękki pyszczek, b = czułki i skrzela, c = trzy oczy, grzebień i ogon."""
from lib import *
import lib
RP = dict(a=[(.40,-.02,1.02),(.62,-.08,.80),(.50,-.40,.72)], b=[(.28,-.02,1.02),(.50,-.06,.82),(.40,-.36,.76)], c=[(.46,-.12,1.12),(.88,-.26,.93),(.63,-.76,.90)])
OCZY = dict(a=[(A(.33,-.185,2.12),.195,A(.10,-1,.05))], b=[(A(.285,-.300,1.64),.215,A(.42,-1,.02))], c=[(A(.255,-.505,1.665),.135,A(.45,-1,.10)),(A(0,-.500,1.850),.145,A(0,-1,.25))])
BARWY = dict(a=("5E8C7C","CFCB9E","3C6A64","D08A5A"), b=("8C7298","DCC0B4","66507A","D98E7A"), c=("BC8A48","E6CF9A","4E7F7A","A85A3A"))
UB = dict(a=("B5763A","D29A58"), b=("4E6A5C","6E8A74"), c=("7A4A44","A06A58"))
# nowe wersje zielonego: 1 = senne oczy na głowie, 2 = jedno oko, 3 = szeroka głowa z oczami po bokach
WA = [""]
OA = {"1": [(A(.250,-.325,1.74),.190,A(.30,-1,.02))], "2": [(A(0,-.285,1.84),.275,A(0,-1,.05))], "3": [(A(.640,-.150,1.80),.180,A(.35,-1,.02))]}
def tul(p, t):
    if t == "a": return smin(ell(p, (0,.0,.68), (.545,.51,.47)), ell(p, (0,-.02,1.36), (.545,.48,.40)), .42)
    if t == "b": return smin(ell(p, (0,.0,.66), (.42,.39,.40)), ell(p, (0,.0,1.02), (.27,.25,.30)), .25)
    return smin(ell(p, (0,.06,.88), (.60,.60,.66)), ell(p, (0,-.10,1.32), (.46,.45,.42)), .3)
def glowa(p, t):
    q = odb(p)
    if t == "a" and WA[0]:
        d = smin(tul(p, t), ell(p, (0,.0,1.66), (.535,.485,.44)) if WA[0] != "3" else smin(con(p, (-.56,.0,1.74), (.56,.0,1.74), .215), ell(p, (0,.0,1.62), (.42,.42,.36)), .2), .25); return smax(d, -ell(q, (.062,-.535,1.445), (.019,.09,.030), rot("y",18)), .018)
    if t == "a":
        d = tul(p, t); d = smin(d, lancuch(q, [(.24,-.08,1.58),(.31,-.10,1.86),(.33,-.10,2.12)], (.15,.095,.185), .05), .16)
        d = smin(d, ell(p, (0,-.46,1.42), (.21,.13,.13)), .20)
        return smax(d, -ell(q, (.062,-.59,1.445), (.019,.05,.030), rot("y",18)), .018)      # szeroki, miękki pyszczek z dziurkami
    if t == "b":
        d = ell(p, (0,.0,1.66), (.60,.50,.45)); d = smin(d, ell(p, (0,-.10,1.42), (.42,.36,.24)), .2); return smin(d, ell(p, (0,-.42,1.50), (.10,.07,.05)), .10)
    d = smin(ell(p, (0,-.18,1.64), (.50,.45,.37)), ell(p, (0,-.42,1.46), (.33,.25,.19)), .18); return smax(d, -ell(odb(p), (.060,-.675,1.505), (.017,.03,.028)), .015)
_W = krzywa([(.105,-.56,1.355),(.19,-.70,1.30),(.33,-.745,1.17),(.46,-.70,1.10),(.55,-.66,1.135)], 25)
def wasy(q): return lancuch(q, [tuple(v) for v in _W], np.linspace(.042,.017,25), .02)
def dodatki(p, t):
    q = odb(p); d = 9+0*p[:,0]
    if t == "a":        # guzki na grzbiecie
        for z, y, r in ((1.72,.20,.10),(1.55,.40,.12),(1.30,.50,.13)): d = np.minimum(d, kul(p, (0,y+(.10 if WA[0] else 0)*(z > 1.5)+(.04 if WA[0] else 0),z+(.16 if WA[0] else 0)*(z > 1.5)), r))
        return np.minimum(d, wasy(q))
    if t == "b":        # pierzaste skrzela po bokach i czułki
        for i, (dz, L, h) in enumerate(((.20,.36,.24),(.02,.42,.05),(-.15,.34,-.12))): c = krzywa([(.50,.10,1.66+dz),(.50+L*.55,.17,1.68+dz+h*.4),(.50+L,.20,1.66+dz+h)], 17); d = np.minimum(d, lancuch(q, [tuple(v) for v in c], np.linspace(.085,.055,17), .05))
        c = krzywa([(.16,-.04,2.05),(.21,-.10,2.24),(.33,-.20,2.35),(.45,-.28,2.31)], 21); return np.minimum(d, lancuch(q, [tuple(v) for v in c], np.linspace(.045,.024,21), .03))
    for i in range(8):  # grzebień i ogon
        if i > 2: continue      # niżej grzebień nie wchodzi pod ubranie
        a = i/7; y, z = .05+.62*math.sin(a*2.0+.05), 2.02-1.45*a-.0; r = .125*(1-.45*abs(a-.35)); d = np.minimum(d, ell(p, (0,y+.03,z), (.045,r,r*1.15), rot("x",-20-70*a)))
    return smin(d, lancuch(p, [(0,.45,.45),(0,.78,.24),(0,1.02,.20),(0,1.16,.34)], (.24,.15,.10,.065), .08), .06)
def rece(p, t):
    q = odb(p); P = RP[t]; r = dict(a=(.115,.095,.080), b=(.090,.075,.062), c=(.140,.120,.095))[t]; return smin(lancuch(q, P, r, .06), lapka(q, P[2], (-.55,-.8,.1), (-.5,.6,.3), (0,.1,1), r[2]*1.22, 3, .085), .04)
def nogi(p, t):
    q = odb(p); x, r = dict(a=(.25,.15), b=(.19,.12), c=(.30,.19))[t]; d = smin(con(q, (x,.02,.40), (x+.02,.0,.12), r*1.15, r*.85), ell(q, (x+.03,-.10,.08), (r*.95,.21,.082)), .07)
    for i in (-1, 1): d = smin(d, ell(q, (x+.03+i*r*.52,-.27,.07), (.085*r/.15,.10,.070)), .03)
    return smax(d, .002-p[:,2], .02)
def cialo(p, t):
    q = odb(p); d = smin(tul(p, t), glowa(p, t), .10); d = smin(smin(smin(d, dodatki(p, t), .06), rece(p, t), .06), nogi(p, t), .07)
    return d
def kol(p, t):
    x, y, z = p.T; a, j, c, r_ = (A(*hx(h)) for h in BARWY[t]); q = np.tile(a, (len(p),1)); b = gl(-.12,-.40,y+.35*np.abs(x))*(gl(1.62,1.30,z) if t != "b" else gl(1.62,1.40,z));  q = q+(j-q)*(b*.85)[:,None]
    from scipy.spatial import cKDTree
    r = np.random.default_rng(3); s = r.uniform((-.9,-.6,.2),(.9,1.2,2.4),(520,3)); m = r.uniform(.02,.062,520); D, I = cKDTree(s).query(p); pl = gl(1.05,.85,D/m[I])*(1-b)*gl(.9,1.3,z+.5*y); q = q+(c-q)*(pl*.75)[:,None]
    kon = np.clip(gl(.03,-.01,dodatki(p, t))*(tul(p,t) > .02)*(glowa(p,t) > .01), 0, 1)
    if t == "a": w = 0*x; m = gl(.012,-.002,wasy(odb(p)))*gl(.16,.40,np.abs(x))*.8; q = q+(c-q)*m[:,None]
    elif t == "b": w = kon*np.where(z > 2.08, gl(.30,.46,np.abs(x)), gl(.52,.85,np.abs(x)))
    else: w = kon*.0; q = q+(c-q)*(kon*(y < .7)*.85)[:,None]
    w = np.maximum(w, .6*gl(.10,.02,z)*(y < -.2)); w = np.maximum(w, .5*gl(.03,-.02,rece(p,t))*gl(-.30,-.55,y)*(z < 1.1)); return q+(r_-q)*np.clip(w,0,1)[:,None]
def ubranie(p, t):
    a = np.arctan2(p[:,0], -p[:,1]); z = p[:,2]; r = np.hypot(p[:,0], p[:,1]); f = .014*np.sin(a*9+szum(p,1.2,2)*3)+.008*szum(p,2.5,2)
    if t == "a": g, d, h, s = .94+.05*np.cos(a), .20, .045, smin(tul(p,t), con(odb(p), (.25,.02,.40), (.27,.0,.12), .185, .165), .07)
    elif t == "b": g, d, h, s = 1.13, .47+.018*np.sin(a*6), .030, tul(p,t); s = smin(s, np.maximum(r-(.265+.45*np.clip(1.10-z,0,1)), z-1.08), .06); f = f*(.4+1.5*gl(1.1,.6,z))
    else: g, d, h, s = .93-.05*np.cos(a), .20, .050, smin(tul(p,t), con(odb(p), (.30,.02,.40), (.32,.0,.12), .235, .20), .07)
    e = s-h-f-(.030*gl(.84,.97,z) if t == 'c' else 0); m = np.maximum(z-g, d-z); m = np.maximum(m, -(dodatki(p,t)-.02)) if t == "c" else m; return e, m
def powieka(c, R, k, s, sk, ko, skos, kat):
    """gładka powieka: czasza nałożona na gałkę, z zaokrągloną krawędzią"""
    up = norm(A(0,0,1)-k[2]*k); bok = norm(np.cross(up, k)); os = norm(up*.86-k*.50+bok*np.sign(bok[0])*np.sign(-c[0]*s if c[0] else 0)*skos); e = norm(np.cross(os, k)); f = np.cross(os, e); th = math.radians(kat)
    pr = [((R+.020)*math.sin(a), (R+.020)*math.cos(a)) for a in np.linspace(1e-4, th, 40)]; g = .013; m = R+.007
    pr += [(m*math.sin(th)+g*(math.sin(th)*math.cos(b)+math.cos(th)*math.sin(b)), m*math.cos(th)+g*(math.cos(th)*math.cos(b)-math.sin(th)*math.sin(b))) for b in np.linspace(0, math.pi, 12)[1:]]
    al = np.linspace(0, 2*np.pi, 97); V = np.concatenate([np.array([c*A(s,1,1)+os*z+(e*math.cos(x)+f*math.sin(x))*q for x in al]) for q, z in pr]); n = len(pr); F = [(i*97+j_, (i+1)*97+j_, (i+1)*97+j_+1, i*97+j_+1) for i in range(n-1) for j_ in range(96)]; obiekt("powieka", V, F, sk, kol=ko(V))
def stroj_b(b):
    """strój nocnej strażniczki: jasna tunika z rękawami, granatowa pelerynka ze złotą lamówką, gwiazdkami, broszą i kołnierzem"""
    gran, jas, zl = m_mat("granat", "2C3C5E", .7, .05), m_mat("tunika_b", "CDBFB6"), zloto()
    P = RP["b"]; w = norm(A(*P[2])-A(*P[1]))
    def tun(p): a = np.arctan2(p[:,0], -p[:,1]); z = p[:,2]; return smin(tul(p,"b"), np.maximum(np.hypot(p[:,0], p[:,1])-(.35+.09*gl(.8,.36,z)), z-.80), .08)-.030-.016*np.sin(a*10)*gl(.75,.36,z)
    def rek(p): q = odb(p); return smax(lancuch(q, P, (.115,.112,.100), .06)-.006*szum(q,4,2), (q-A(*P[2]))@w+.045, .025)
    b("tunika", lambda p: smax(smax(smin(tun(p), rek(p), .04), -(tun(p)+.034), .006), np.maximum(p[:,2]-1.075, .335-p[:,2]), .02), jas, .009, (-.85,-.75,.25), (.85,.65,1.25))
    b("lam", lambda p: smax(np.abs(tun(p)+.004)-.020, np.abs(p[:,2]-.375)-.020, .012), zl, .007, (-.7,-.65,.3), (.7,.65,.45)); b("lam", lambda p: smax(np.abs(tun(p)+.004)-.012, np.abs(p[:,2]-.430)-.007, .006), zl, .006, (-.7,-.65,.38), (.7,.65,.48))
    def mank(p): q = odb(p); c = A(*P[2])-w*.065; v = q-c; l = v@w; return smax(np.abs(np.linalg.norm(v-l[:,None]*w, axis=1)-.100)-.022, np.abs(l)-.030, .018)
    b("mankiet", mank, zl, .007, (-.65,-.6,.6), (.65,.1,1.))
    def zwis(p):         # ręka rozciągnięta pionowo w dół: tkanina na niej leży i zwisa
        q = odb(p); d = np.full(len(p), 9.); o = q[:,0] > .15; u = q[o]; h = np.clip((lambda s: P[1][2]+(1-s)*(P[0][2]-P[1][2]))(gl(P[0][0],P[1][0],u[:,0]))-u[:,2], 0, .5); d[o] = np.minimum(lancuch(u+h[:,None]*A(0,0,1), P, (.112,.112,.100), .06), lancuch(u, P, (.112,.112,.100), .06))-.052; return d
    def pel(p): return smin(pel0(p), zwis(p), .07)
    def pel0(p): a = np.arctan2(p[:,0]*.93, -p[:,1]); z = p[:,2]; t = np.clip(1.15-z, 0, 1); return (np.hypot(p[:,0]*.93, p[:,1])-(.262+.50*t**.62*(1-.15*t))-.020*np.sin(a*9+.6)*gl(.05,.5,t))*.78
    def mp(p): a = np.abs(np.arctan2(p[:,0]*.93, -p[:,1])); z = p[:,2]; dol = .63-.17*gl(1.1,2.9,a)+.030*np.abs(np.sin(a*4.5)); otw = (.05+1.18*gl(1.10,.72,z)-a)*.40; return np.maximum.reduce([smax(dol-z, otw, .08), z-1.13])
    L, H = (-.95,-.8,.35), (.95,.8,1.35); V = b("pelerynka", lambda p: smax(np.abs(pel(p))-.016, mp(p), .018), gran, .009, L, H); b("lam", lambda p: smax(np.abs(pel(p))-.023, np.abs(mp(p)+.022)-.016, .012), zl, .008, L, H)
    def kol_(p): z = p[:,2]; a = np.abs(np.arctan2(p[:,0], -p[:,1])); return np.hypot(p[:,0], p[:,1])-(.292+.33*np.clip(z-1.10,0,1)), np.maximum(np.maximum(1.105-z, z-1.235-.03*np.cos(a)*-1), (.20+.9*np.clip(z-1.10,0,1)-a)*.3)
    b("kolnierz", lambda p: smax(np.abs(kol_(p)[0])-.017, kol_(p)[1], .018), gran, .008, (-.45,-.45,1.0), (.45,.45,1.32)); b("lam", lambda p: smax(np.abs(kol_(p)[0])-.023, np.abs(kol_(p)[1]+.014)-.011, .010), zl, .007, (-.45,-.45,1.0), (.45,.45,1.32))
    q = na([(0,-.4,1.085)], pel, .02)[0]; klejnot(q, grad(pel, q[None])[0], .070, "D98A2E", zl)
    P_, N = punkty(*V, 2600, lambda p: 1.*(pel(p) > .008)*(mp(p) < -.075), 9); ok = rzadko(P_, .115); P_, N = P_[ok], N[ok]; F, W = [], []
    r = np.random.default_rng(2)
    for c, n in zip(P_, N):      # haftowane czteroramienne gwiazdki
        e = norm(np.cross(A(0,0,1), n)); f = np.cross(n, e); R = r.choice([.034,.024,.016], p=[.25,.4,.35]); m = len(W); W.append(c+n*.007); W += [c+n*.001+(e*math.cos(i*math.pi/4)+f*math.sin(i*math.pi/4))*(R if i%2 == 0 else R*.30) for i in range(8)]; F += [(m, m+1+i, m+1+(i+1)%8) for i in range(8)]
    obiekt("gwiazdki", np.array(W), F, zl, gladko=False)
def zloto():
    if "zloto_mat" in bpy.data.materials: return bpy.data.materials["zloto_mat"]
    m = Mt("zloto_mat"); m.set(Base_Color="C79A48", Roughness=.42, Metallic=.55); return m.m
def klejnot(q, n, R, kolor, zl):
    """kamień w złotej oprawie na powierzchni"""
    e = norm(np.cross(A(0,0,1), n)); B = np.stack([e, n, np.cross(e, n)], 1); kulka("oprawa", q, (R, R*.38, R), zl, B); m = Mt("klejnot"); m.set(Base_Color=kolor, Roughness=.1, Coat_Weight=1., Emission_Color=kolor, Emission_Strength=.25); kulka("klejnot", q+n*R*.24, (R*.62, R*.38, R*.62), m.m, B)
def stroj_c(b):
    """strój ciepłej kluski: gruby dziergany komin ze spinką i szelki; brzuszek zostaje na wierzchu"""
    zl = zloto(); P = RP["c"]; cia = lambda p: smin(tul(p,"c"), lancuch(odb(p), P[:2], (.140,.120), .06), .08)
    def srodek(p): a = np.arctan2(p[:,0], -p[:,1]); return p[:,2]-(1.325-.095*np.cos(a)+.045*np.sin(a)**2), a
    def komin(p):
        s, a = srodek(p); d = 9+0*s
        for k, r_, o in ((-.075,.088,.050),(.070,.078,.040)): x = s-k; d = smin(d, np.sqrt((x*.92)**2+(tul(p,"c")-o)**2)-r_-.0075*np.abs(np.sin(a*26+np.sign(x)*x*22))+.004, .025)      # sploty w jodełkę
        return smax(d, .003-cia(p), .01)*.8
    def kk(p):
        s, a = srodek(p); m, k = A(*hx("3F7472")), A(*hx("E0CFA2")); x = s+.075; w = gl(.012,.004,np.abs(np.abs(x-.022*np.sign(np.sin(a*13))*np.abs(np.sin(a*13)))-.0)-.012); q = m+(k-m)*w[:,None]; q = q+(k-q)*gl(.110,.122,s)[:,None]; return q*(.82+.22*np.abs(np.sin(a*26+np.sign(s)*0+np.abs(s)*22)))[:,None]
    bryla("komin", komin, (-.95,-.85,.95), (.95,.85,1.65), .0085, m_mat("welna", None, .9, .1, .05), kol=kk)
    q = na([(.17,-.9,1.17)], komin, .004)[0]; klejnot(q, norm(q*A(1,1,.2)-A(0,-.10,.2)), .078, "D98A2E", zl)
    off = lambda z: .026+.098*gl(1.10,.95,z); sk = m_mat("skora_pasa", "4A2E1E", .55); X = .235
    def szelka(p): return smax(smax(np.abs(tul(p,"c")-off(p[:,2]))-.015, np.abs(np.abs(p[:,0])-X)-.055, .014), np.maximum(p[:,2]-1.32, .80-p[:,2]), .016)
    b("szelki", szelka, sk, .008, (-.4,-.9,.7), (.4,.95,1.4))
    for s in (-1, 1):
        for y in (-.9,.9): q = na([(s*X,y,.855)], lambda p: tul(p,"c")-off(p[:,2]), .012)[0]; n = norm(grad(lambda p: tul(p,"c"), q[None])[0]); e = norm(np.cross(A(0,0,1), n)); kulka("guzik", q, (.040,.018,.040), zl, np.stack([e, n, np.cross(e, n)], 1))
def buduj(t="a"):
    WA[0] = t[1:]; t = t[0]
    if WA[0]: OCZY["a"] = OA[WA[0]]
    nowa("kosmita_"+t); L, H = (-1.15,-1.05,-.02), (1.15,1.3,2.55); k1, k2 = UB[t]
    def b(n, f, m, h=.011, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    bryla("cialo", lambda p: cialo(p, t), L, H, .0115, m_mat("skora_"+t, None, .48, .35, .06), kol=lambda p: kol(p, t))
    m1, m2 = m_mat("ubranie_"+t, k1), m_mat("lamowka_"+t, k2); mos = m_mat("mosiadz_mat", "A9854C", .4); skr = m_mat("skora_pasa", "4A2E1E", .55); nit = m_mat("nitka", "C9B78E")
    def sz(p): e, m = ubranie(p, t); return smax(np.abs(e)-.017, m, .02)
    def lam(p): e, m = ubranie(p, t); return smax(np.abs(e-.006)-.024, np.abs(m+.03)-.026, .016)
    lo, hi = (-.95,-.85,.1), (.95,1.,1.25); 
    if t == "c": stroj_c(b)
    if t == "b": stroj_b(b)
    else: b("ubranie", sz, m1, .010, lo, hi); b("lamowka", lam, m2, .009, lo, hi)
    pw = lambda p: ubranie(p, t)[0]
    zp = dict(a=.68, b=.0, c=.70)[t]
    if zp:
        b("pas", lambda p: smax(np.abs(pw(p)-.030)-.020, np.maximum(np.abs(p[:,2]-zp)-.042, -(dodatki(p,t)-.03) if t == "c" else -9), .014), skr, .009, lo, hi); y = na([(0,-.8,zp)], pw, .055)[0][1]; b("klamra", lambda p: smax(np.abs(kul(p*A(1,0,1), (0,0,zp), .062))-.013, np.abs(p[:,1]-y+.006)-.014, .010), mos, .006, (-.1,y-.06,zp-.1), (.1,y+.06,zp+.1))
        q = na([(.36,-.6,zp-.12)], pw, .06)[0]; b("sakiewka", lambda p: smin(ell(p, q-A(0,0,.03), (.105,.075,.115)), con(p, q+A(0,0,.06), q+A(0,0,.13), .040, .055), .04), m_mat("sakiewka", "7E5B3A"), .008, q-.2, q+.22)
    for c, R, k in OCZY[t]:
        for s in ((-1, 1) if c[0] else (1,)):
            k_ = norm(k*A(s,1,1)*A(.6,1,1)); e = norm(np.cross(A(0,0,1), k_)); R3 = np.stack([e, -k_, np.cross(e, -k_)], 1); mt = Mt("oko_"+t); uv = mt.w("TexCoord"); sx = mt.w("SeparateXYZ"); mt.l(uv.outputs["UV"], sx.inputs[0]); rr = mt.w("ValToRGB"); mt.l(sx.outputs[1], rr.inputs[0]); el = rr.color_ramp.elements; ir = dict(a=("0A0705","B8822E"), b=("050308","150D1C"), c=("0A0705","7FA25A"))[t]
            el[0].position = 0; el[0].color = hx(ir[0])+(1,); el[1].position = 1; el[1].color = hx("0C0908")+(1,)
            for ps, cc in ((.205,ir[0]),(.245,ir[1]),(.31,ir[1]),(.40,"0C0908")): x = el.new(ps); x.color = hx(cc)+(1,)
            mt.set(Base_Color=rr.outputs[0], Roughness=.08, Coat_Weight=1., Coat_Roughness=.02); kulka("oko", c*A(s,1,1), R, mt.m, R3); powieka(c, R, norm(k*A(s,1,1)), s, bpy.data.materials['skora_'+t], lambda v: kol(v, t), *dict(a=(.0,70), b=(-.12,58), c=(-.40,64))[t])
    if t == "b":
        g = Mt("swiatelko"); g.set(Base_Color="F2C98A", Emission_Color="FFB860", Emission_Strength=2.2, Roughness=.4)
        for s in (-1, 1): kulka("swiatelko", (s*.47,-.285,2.295), .066, g.m)
    return lib.KOL[-1]
