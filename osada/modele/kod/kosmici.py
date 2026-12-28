"""Szkice trzech kosmicznych stworków do wyboru: a = szypułkowe oczy i miękki pyszczek, b = czułki i skrzela, c = trzy oczy, grzebień i ogon."""
from lib import *
import lib
RP = dict(a=[(.40,-.02,1.02),(.62,-.08,.80),(.50,-.40,.72)], b=[(.28,-.02,1.02),(.50,-.06,.82),(.40,-.36,.76)], c=[(.46,-.12,1.12),(.70,-.20,.88),(.50,-.54,.84)])
OCZY = dict(a=[(A(.33,-.185,2.12),.195,A(.10,-1,.05))], b=[(A(.285,-.300,1.64),.215,A(.42,-1,.02))], c=[(A(.255,-.505,1.665),.135,A(.45,-1,.10)),(A(0,-.500,1.850),.145,A(0,-1,.25))])
BARWY = dict(a=("5E8C7C","CFCB9E","3C6A64","D08A5A"), b=("8C7298","DCC0B4","66507A","D98E7A"), c=("BC8A48","E6CF9A","4E7F7A","A85A3A"))
UB = dict(a=("B5763A","D29A58"), b=("4E6A5C","6E8A74"), c=("7A4A44","A06A58"))
def tul(p, t):
    if t == "a": return smin(ell(p, (0,.0,.68), (.545,.51,.47)), ell(p, (0,-.02,1.36), (.545,.48,.40)), .42)
    if t == "b": return smin(ell(p, (0,.0,.66), (.42,.39,.40)), ell(p, (0,.0,1.02), (.27,.25,.30)), .25)
    return smin(ell(p, (0,.06,.88), (.60,.60,.66)), ell(p, (0,-.10,1.32), (.46,.45,.42)), .3)
def glowa(p, t):
    q = odb(p)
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
        for z, y, r in ((1.72,.20,.10),(1.55,.40,.12),(1.30,.50,.13)): d = np.minimum(d, kul(p, (0,y,z), r))
        return np.minimum(d, wasy(q))
    if t == "b":        # pierzaste skrzela po bokach i czułki
        for i, (dz, L, h) in enumerate(((.20,.36,.24),(.02,.42,.05),(-.15,.34,-.12))): c = krzywa([(.50,.10,1.66+dz),(.50+L*.55,.17,1.68+dz+h*.4),(.50+L,.20,1.66+dz+h)], 17); d = np.minimum(d, lancuch(q, [tuple(v) for v in c], np.linspace(.085,.055,17), .05))
        c = krzywa([(.16,-.04,2.05),(.21,-.10,2.24),(.33,-.20,2.35),(.45,-.28,2.31)], 21); return np.minimum(d, lancuch(q, [tuple(v) for v in c], np.linspace(.045,.024,21), .03))
    for i in range(8):  # grzebień i ogon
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
    else: g, d, h, s = .98-.04*np.cos(a), .20, .045, smin(tul(p,t), con(odb(p), (.30,.02,.40), (.32,.0,.12), .235, .20), .07)
    e = s-h-f; m = np.maximum(z-g, d-z); m = np.maximum(m, -(dodatki(p,t)-.02)) if t == "c" else m; return e, m
def powieka(c, R, k, s, sk, ko, skos, kat):
    """gładka powieka: czasza nałożona na gałkę, z zaokrągloną krawędzią"""
    up = norm(A(0,0,1)-k[2]*k); bok = norm(np.cross(up, k)); os = norm(up*.86-k*.50+bok*np.sign(bok[0])*np.sign(-c[0]*s if c[0] else 0)*skos); e = norm(np.cross(os, k)); f = np.cross(os, e); th = math.radians(kat)
    pr = [((R+.020)*math.sin(a), (R+.020)*math.cos(a)) for a in np.linspace(1e-4, th, 40)]; g = .013; m = R+.007
    pr += [(m*math.sin(th)+g*(math.sin(th)*math.cos(b)+math.cos(th)*math.sin(b)), m*math.cos(th)+g*(math.cos(th)*math.cos(b)-math.sin(th)*math.sin(b))) for b in np.linspace(0, math.pi, 12)[1:]]
    al = np.linspace(0, 2*np.pi, 97); V = np.concatenate([np.array([c*A(s,1,1)+os*z+(e*math.cos(x)+f*math.sin(x))*q for x in al]) for q, z in pr]); n = len(pr); F = [(i*97+j_, (i+1)*97+j_, (i+1)*97+j_+1, i*97+j_+1) for i in range(n-1) for j_ in range(96)]; obiekt("powieka", V, F, sk, kol=ko(V))
def buduj(t="a"):
    mech = t == "am"; t = t[0]; nowa("kosmita_"+t); L, H = (-1.15,-1.05,-.02), (1.15,1.3,2.55); k1, k2 = UB[t]
    def b(n, f, m, h=.011, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    VC = bryla("cialo", lambda p: cialo(p, t), L, H, .0115, m_mat("skora_"+t, None, .48, .35, .06), kol=lambda p: kol(p, t))
    m1, m2 = m_mat("ubranie_"+t, k1), m_mat("lamowka_"+t, k2); mos = m_mat("mosiadz_mat", "A9854C", .4); skr = m_mat("skora_pasa", "4A2E1E", .55); nit = m_mat("nitka", "C9B78E")
    def sz(p): e, m = ubranie(p, t); return smax(np.abs(e)-.017, m, .02)
    def lam(p): e, m = ubranie(p, t); return smax(np.abs(e-.006)-.024, np.abs(m+.03)-.026, .016)
    lo, hi = (-.95,-.85,.1), (.95,1.,1.25); b("ubranie", sz, m1, .010, lo, hi); b("lamowka", lam, m2, .009, lo, hi)
    pw = lambda p: ubranie(p, t)[0]
    zp = dict(a=.68, b=.0, c=.70)[t]
    if zp:
        b("pas", lambda p: smax(np.abs(pw(p)-.030)-.020, np.maximum(np.abs(p[:,2]-zp)-.042, -(dodatki(p,t)-.03) if t == "c" else -9), .014), skr, .009, lo, hi); y = na([(0,-.8,zp)], pw, .055)[0][1]; b("klamra", lambda p: smax(np.abs(kul(p*A(1,0,1), (0,0,zp), .062))-.013, np.abs(p[:,1]-y+.006)-.014, .010), mos, .006, (-.1,y-.06,zp-.1), (.1,y+.06,zp+.1))
        q = na([(.36,-.6,zp-.12)], pw, .06)[0]; b("sakiewka", lambda p: smin(ell(p, q-A(0,0,.03), (.105,.075,.115)), con(p, q+A(0,0,.06), q+A(0,0,.13), .040, .055), .04), m_mat("sakiewka", "7E5B3A"), .008, q-.2, q+.22)
    else:
        q = na([(0,-.6,1.02)], pw, .02)[0]; kulka("guzik", q, (.045,.020,.045), mos)
    for c, R, k in OCZY[t]:
        for s in ((-1, 1) if c[0] else (1,)):
            k_ = norm(k*A(s,1,1)*A(.6,1,1)); e = norm(np.cross(A(0,0,1), k_)); R3 = np.stack([e, -k_, np.cross(e, -k_)], 1); mt = Mt("oko_"+t); uv = mt.w("TexCoord"); sx = mt.w("SeparateXYZ"); mt.l(uv.outputs["UV"], sx.inputs[0]); rr = mt.w("ValToRGB"); mt.l(sx.outputs[1], rr.inputs[0]); el = rr.color_ramp.elements; ir = dict(a=("0A0705","B8822E"), b=("050308","150D1C"), c=("0A0705","7FA25A"))[t]
            el[0].position = 0; el[0].color = hx(ir[0])+(1,); el[1].position = 1; el[1].color = hx("0C0908")+(1,)
            for ps, cc in ((.205,ir[0]),(.245,ir[1]),(.31,ir[1]),(.40,"0C0908")): x = el.new(ps); x.color = hx(cc)+(1,)
            mt.set(Base_Color=rr.outputs[0], Roughness=.08, Coat_Weight=1., Coat_Roughness=.02); kulka("oko", c*A(s,1,1), R, mt.m, R3); powieka(c, R, norm(k*A(s,1,1)), s, bpy.data.materials['skora_'+t], lambda v: kol(v, t), *dict(a=(.0,70), b=(.14,68), c=(-.40,64))[t])
    if mech:        # mech i grzybki na grzbiecie
        gr = lambda p: (p[:,1]-.10-.30*np.abs(p[:,0])**1.5-.10*szum(p,1.6,3))*1.; P, N = punkty(*VC, 300000, lambda p: gl(.0,.10,gr(p))*(p[:,2] > .90)*gl(1.86,1.72,p[:,2]+.10*szum(p,2,2)), 3); r = np.random.default_rng(3)
        futro("mech", P, N, r.normal(0,1,(len(P),3)), .050+.022*szum(P,3,2), .0062, lambda p: (A(*hx("6B7734"))+(A(*hx("99A04C"))-A(*hx("6B7734")))*gl(-.4,.5,szum(p,2.4,2))[:,None]), m_kolce(), 4, 1.1, .35, .5)
        trz, kap = m_mat("trzonek", "D9CBA8"), m_mat("kapelusz", "A5502F", .5, .2)
        for (x, y, z), h, R in (((.10,.40,1.62),.17,.105),((-.10,.43,1.60),.11,.070),((.30,.36,1.50),.12,.078),((-.26,.42,1.42),.15,.092),((.04,.50,1.36),.10,.062)):
            q = na([(x,y,z)], lambda p: cialo(p, t))[0]; n = grad(lambda p: cialo(p, t), q[None])[0]; o = norm(n*.55+A(0,0,1)); rura("trzonek", krzywa([q-n*.02, q+n*.35*h+o*.25*h, q+n*.3*h+o*h], 12), np.linspace(.36,.24,12)*R, trz, 12)
            e = norm(np.cross(o, A(1,0,0))); f = np.cross(o, e); c = q+n*.3*h+o*h*.92; pr = [(1e-4,.62),(.30,.58),(.62,.42),(.88,.16),(1.0,-.10),(.93,-.20),(.70,-.12),(.25,-.05),(1e-4,-.04)]; pr = krzywa(pr, 40); al = np.linspace(0, 6.28319, 41); V = np.concatenate([np.array([c+o*v*R+(e*math.cos(u)+f*math.sin(u))*w*R for u in al]) for w, v in pr]); obiekt("kapelusz", V, [(i*41+k, (i+1)*41+k, (i+1)*41+k+1, i*41+k+1) for i in range(39) for k in range(40)], kap)
    if t == "b":
        g = Mt("swiatelko"); g.set(Base_Color="F2C98A", Emission_Color="FFB860", Emission_Strength=2.2, Roughness=.4)
        for s in (-1, 1): kulka("swiatelko", (s*.47,-.285,2.295), .066, g.m)
    return lib.KOL[-1]
