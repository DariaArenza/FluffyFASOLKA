"""Nowe pomysły na lud z wąsami: k = pękata kluska z zawiniętym czubkiem, d = długa szyja, p = pancerz z płytek (zimą zwija się w kulkę)."""
from lib import *
import lib
from kosmici import powieka, zloto, klejnot
BARWA = dict(k=("A3944A","E2D6A4","6F6A34"), d=("4F7D8E","C6D0BE","33596B"), p=("8E9A78","D3D3A8","66724F"))
OKO = dict(k=(A(.185,-.600,1.255),.130,A(.22,-1,.10),68), d=(A(.225,-.265,2.10),.150,A(.35,-1,.03),66), p=(A(.205,-.420,1.575),.155,A(.30,-1,.03),64))
RECE = dict(k=[(.72,-.06,.92),(.95,-.20,.70),(.74,-.60,.68)], d=[(.28,.0,1.00),(.64,-.07,.80),(.47,-.60,.77)], p=[(.46,-.10,1.05),(.70,-.20,.80),(.48,-.52,.76)])
GR = dict(k=(.140,.115,.092), d=(.105,.080,.068), p=(.120,.100,.080)); NOGA = dict(k=(.34,.17), d=(.21,.13), p=(.25,.15))
WAS = dict(k=[(.09,-.70,1.02),(.24,-.86,.98),(.50,-.88,.88),(.74,-.78,.92),(.82,-.72,1.04)], d=[(.08,-.44,1.90),(.17,-.58,1.80),(.24,-.60,1.52),(.32,-.56,1.28),(.42,-.54,1.24)], p=[(.09,-.51,1.36),(.19,-.67,1.32),(.38,-.72,1.20),(.54,-.66,1.17),(.62,-.62,1.24)])
WAS = {t: krzywa(v, 29) for t, v in WAS.items()}; GW = dict(k=.055, d=.040, p=.040)
def bryl(p, t):
    if t == "k": d = smin(ell(p, (0,.0,.80), (.84,.74,.64)), ell(p, (0,.0,1.22), (.58,.55,.45)), .35); return smin(d, lancuch(p, [tuple(v) for v in krzywa([(0,.02,1.50),(.02,.06,1.78),(.12,.10,1.98),(.30,.10,2.06),(.43,.06,1.97)], 21)], np.linspace(.27,.075,21), .05), .22)
    if t == "d": d = smin(ell(p, (0,.0,.62), (.47,.45,.42)), lancuch(p, [tuple(v) for v in krzywa([(0,.0,.90),(0,.06,1.30),(0,.02,1.65),(0,-.06,1.95)], 15)], np.interp(np.linspace(0,1,15),[0,.5,1],[.30,.18,.20]), .05), .22); return smin(d, smin(ell(p, (0,-.10,2.07), (.36,.35,.27)), ell(p, (0,-.30,1.98), (.24,.20,.16)), .12), .14)
    return smin(ell(p, (0,.0,.80), (.53,.50,.52)), ell(p, (0,-.12,1.50), (.44,.42,.38)), .28)
def wasy(p, t): return lancuch(odb(p), [tuple(v) for v in WAS[t]], np.interp(np.linspace(0,1,29),[0,.7,1],[GW[t],GW[t]*.62,GW[t]*.36]), .02)
def rece(p, t): q = odb(p); P, r = RECE[t], GR[t]; return smin(lancuch(q, P, r, .06), lapka(q, P[2], (-.55,-.8,.1), (-.5,.6,.3), (0,.1,1), r[2]*1.22, 3, .085), .04)
def nogi(p, t):
    q = odb(p); x, r = NOGA[t]; d = smin(con(q, (x,.02,.36), (x+.02,.0,.12), r*1.15, r*.85), ell(q, (x+.03,-.10,.08), (r*.95,.21,.082)), .07)
    for i in (-1, 1): d = smin(d, ell(q, (x+.03+i*r*.52,-.27,.07), (.57*r,.10,.070)), .03)
    return smax(d, .002-p[:,2], .02)
def cialo(p, t): return smin(smin(smin(bryl(p, t), rece(p, t), .07), nogi(p, t), .07), wasy(p, t), .05)
def segm(p):        # kąt wzdłuż pancerza: 0 = nad czołem, 1 = dół pleców
    return (math.radians(128)-np.arctan2(p[:,2]-1.10, p[:,1]+.12))/math.radians(196)
def pancerz(p):
    n = 8; s = np.clip(segm(p), -.2, 1.2); u = s*n; f = u-np.floor(u); e = ell(p, (0,.08,1.08), (.590,.545,.905)); grub = .050*(f**.8)*gl(0,.08,1-f)
    g = np.maximum(-s, s-1)*1.9; bok = .13-.40*gl(1.45,1.95,p[:,2])-p[:,1]+.018*np.cos(u*2*np.pi); return smax(np.abs(e-grub+.010)-.032, np.maximum(g, bok), .022)*.8
def kolp(p):
    n = 8; u = np.clip(segm(p), 0, 1)*n; f = u-np.floor(u); a, b, c = A(*hx("4F6A70")), A(*hx("86A09C")), A(*hx("37494F")); k = a+(c-a)*(gl(.30,.0,f)*.8)[:,None]; k = k+(b-k)*(gl(.70,.95,f)*.75)[:,None]; return k*(1+.10*szum(p,2,2))[:,None]
def kol(p, t):
    x, y, z = p.T; a, j, c = (A(*hx(h)) for h in BARWA[t]); q = np.tile(a, (len(p),1)); X = np.abs(x)
    zg = dict(k=(1.22,.95), d=(1.0,.7), p=(1.52,1.30))[t]; b = gl(-.10,-.42,y+.30*X)*gl(*zg,z); 
    if t == "d": b = np.maximum(b, gl(-.18,-.36,y)*gl(2.06,1.92,z)*gl(1.45,1.80,z))
    q = q+(j-q)*(b*.85)[:,None]
    from scipy.spatial import cKDTree
    r = np.random.default_rng(5); s = r.uniform((-1,-.8,.2),(1,.9,2.4),(420,3)); m = r.uniform(.02,.07,420); D, I = cKDTree(s).query(p); q = q+(c-q)*(gl(1.05,.8,D/m[I])*(1-b)*(.75 if t != "p" else .3))[:,None]
    if t == "k": q = q+(c-q)*(gl(1.70,2.02,z)*.7)[:,None]
    if t == "d": q = q+(c-q)*(np.clip((np.sin(z*22)-.35)*2.2,0,1)*gl(1.0,1.15,z)*gl(1.8,1.6,z)*gl(-.12,.0,y)*.8)[:,None]
    m = gl(.012,-.004,wasy(p,t)); q = q+(j*.95-q)*(m*.75)[:,None]; q = q+(c-q)*(m*gl(.35,.75,X/WAS[t][-1][0])*.8)[:,None]; return q
def stroj_d(b):
    """strój mędrca: kremowa szata, rozpinany bordowy płaszcz z szerokimi rękawami i złotym haftem, szal, zwój i księga u pasa"""
    zl = zloto(); bor, kre, sza, skr = m_mat("rdzawy", "A9562B", .7), m_mat("krem", "D8C9A8"), m_mat("szal_d", "CFA544"), m_mat("skora_pasa", "4A2E1E", .55); P = RECE["d"]; w = norm(A(*P[2])-A(*P[1])); K = A(*P[2])
    def sz(p): a = np.arctan2(p[:,0], -p[:,1]); r = np.hypot(p[:,0], p[:,1]); z = p[:,2]; return smin(bryl(p,"d"), np.maximum(r-(.455+.05*gl(.8,.25,z)), z-.66), .06)-.030-.012*np.sin(a*11)*gl(.8,.25,z)
    b("szata", lambda p: smax(np.abs(sz(p))-.016, np.maximum(p[:,2]-1.12, .20-p[:,2]), .02), kre); b("lam", lambda p: smax(np.abs(sz(p)-.004)-.020, np.abs(p[:,2]-.235)-.020, .012), zl, .008, (-.8,-.8,.1), (.8,.8,.35))
    b("pas", lambda p: smax(np.abs(sz(p)-.030)-.016, np.abs(p[:,2]-.70)-.045, .012), skr, .009, (-.75,-.75,.6), (.75,.75,.8)); q = na([(0,-.8,.70)], sz, .045)[0]; klejnot(q, grad(sz, q[None])[0], .062, "4E8A86", zl)
    def kor(p): a = np.arctan2(p[:,0], -p[:,1]); return sz(p)-.062-.016*np.sin(a*8+.5)*gl(.95,.3,p[:,2])-.03*gl(.9,.3,p[:,2])
    def rek(p): return lancuch(odb(p), [P[0], P[1], tuple(K-w*.02)], (.135,.150,.175), .06)-.006*szum(odb(p),4,2)
    koniec = lambda p: (odb(p)-K)@w+.075
    def mk(p): a = np.abs(np.arctan2(p[:,0], -p[:,1])); z = p[:,2]; return np.maximum.reduce([z-1.13, .27-z+.03*np.cos(a), (.42+.34*gl(1.05,.35,z)-a)*.42])
    plaszcz = lambda p: smax(np.abs(kor(p))-.018, mk(p), .018); srod = lambda p: con(odb(p), tuple(A(*P[1])+w*.12), tuple(K+w*.02), .07, .155)
    b("plaszcz", lambda p: np.minimum(plaszcz(p), smax(smax(smax(rek(p), koniec(p), .02), -srod(p), .012), -(kor(p)+.010), .006)), bor, .0095, (-.95,-.95,.15), (.95,.9,1.3))
    b("lam", lambda p: smax(np.abs(kor(p))-.027, np.abs(mk(p)+.024)-.018, .012), zl, .008, (-.85,-.85,.15), (.85,.85,1.2)); b("lam", lambda p: smax(smax(np.abs(rek(p))-.022, np.abs(koniec(p)+.018)-.024, .012), -srod(p)-.02, .01), zl, .007, (-.8,-.85,.45), (.8,.0,1.05))
    b("rekaw", lambda p: smax(lancuch(odb(p), [P[1], P[2]], (.10,.098), .02), koniec(p)-.012, .015), kre, .008, (-.8,-.85,.45), (.8,.1,1.05))
    for z0, A0, f0 in ((.40,.022,14),): b("haft", lambda p: smax(np.abs(kor(p)-.012)-.013, np.maximum(np.abs(p[:,2]-z0-.028*np.sin(np.arctan2(p[:,0],-p[:,1])*f0))*.75-.0085, mk(p)+.05), .005), zl, .007, (-.8,-.8,.3), (.8,.8,.5))
    def szal(p):
        d = 9+0*p[:,0]; a = np.arctan2(p[:,0], -p[:,1])
        for z0, R, r, k in ((1.205,.262,.080,.05),(1.315,.225,.070,-.04)): q = p[:,2]-z0+k*np.cos(a-.3); d = smin(d, np.sqrt((q*.9)**2+(np.hypot(p[:,0], p[:,1]-.03)-R)**2)-r-.006*np.sin(a*3+q*34), .015)
        return smax(d, .004-bryl(p,"d"), .008)
    b("szal", szal, sza, .009, (-.45,-.45,1.0), (.45,.5,1.5)); q = A(.13,-.315,1.17); b("wezel", lambda p: ell(p, q, (.085,.070,.090))-.004*np.sin(p[:,0]*70), sza, .007, q-.13, q+.13)
    def kon(p, x1, z1):       # luźny koniec szala leżący na płaszczu
        u = np.clip((1.15-p[:,2])/(1.15-z1), 0, 1); x = p[:,0]-(.13+(x1-.13)*u); return smax(smax(np.abs(kor(p)-.045)-.017-.004*np.sin(x*70), np.abs(x)-.055-.030*u, .02), np.maximum(z1-p[:,2], p[:,2]-1.17), .015)
    for x1, z1 in ((.02,.86),(.15,.93)): b("szal", lambda p: kon(p, x1, z1), sza, .007, (0,-.8,.7), (.45,-.1,1.2)); b("lam", lambda p: smax(kon(p, x1, z1)-.006, np.abs(p[:,2]-z1-.045)-.014, .006), zl, .006, (0,-.8,z1-.02), (.45,-.1,z1+.1))
    c = na([(-.62,.10,.62)], kor, .075)[0]; e = norm(A(-c[1],c[0],.0)); n = norm(A(c[0],c[1],0)); R = np.stack([e, n, A(0,0,1.)], 1)
    b("ksiega", lambda p: pud(p, c, (.105,.045,.140), .012, R), m_mat("okladka", "2F5548", .6), .007, c-.22, c+.22); b("kartki", lambda p: pud(p, c+e*.008-A(0,0,.004), (.105,.032,.142), .004, R), m_mat("papier", "E2D5B4"), .007, c-.22, c+.22); b("lam", lambda p: pud(p, c+n*.004, (.018,.050,.146), .008, R), zl, .006, c-.22, c+.22)
    c2 = na([(.64,.10,.66)], kor, .075)[0]; e2 = norm(A(-c2[1],c2[0],.55)); rura("zwoj", [c2-e2*.17, c2-e2*.05, c2+e2*.05, c2+e2*.17], .052, m_mat("papier", "E2D5B4"), 20)
    for s in (-1, 1): kulka("lam", c2+e2*s*.17, (.036,.036,.036), zl)
    rura("wstazka", [c2-e2*.022, c2, c2+e2*.022], .060, m_mat("bordo", "6E2E38"), 20)
def grzywa():
    """płetwa grzbietowa zamiast włosów: od czoła po kark, promienie, falisty brzeg, koniuszek zawinięty na bok"""
    n, m = 260, 44; f = lambda p: bryl(p, "d"); S = krzywa([(0,-.27,2.36),(0,-.08,2.42),(0,.14,2.34),(0,.27,2.12),(0,.24,1.90),(0,.24,1.66),(0,.27,1.43)], n)
    S = na(S, f, -.025); S[:,0] = 0; k = np.ones(15)/15; S = np.stack([np.convolve(np.pad(S[:,i], 7, "edge"), k, "valid") for i in range(3)], 1); T = norm(np.gradient(S, axis=0)); N = np.stack([0*T[:,0], -T[:,2], T[:,1]], 1); N = N*np.sign((N*(S-A(0,-.02,1.7))).sum(1)[len(N)//3])
    u = np.linspace(0, 1, n); pr = 15; fz = pr*(u+.030*np.sin(u*9+1)+.016*np.sin(u*21)); zab = np.abs(np.sin(fz*np.pi)); H = np.interp(u, [0,.04,.12,.24,.38,.55,.78,1], [.34,.74,.95,.86,.68,.46,.28,.05]); H = np.convolve(np.pad(H, 12, "edge"), np.ones(25)/25, "valid")*(.90+.10*zab**.7)*(1+.10*np.sin(u*17+.8))      # najwyższa nad czołem, nierówna
    v = np.linspace(0, 1, m); dv = 1/(m-1); D = norm(N+T*np.interp(u, [0,.12,.25,.45,1], [-.30,.05,.45,.90,.85])[:,None]); fi = np.interp(u, [0,.12,.35,.6,1], [.10,.14,.12,.08,.0])[:,None]+(gl(.46,1.,v)**1.1)[None]*(np.interp(u, [0,.10,.30,.55,.8,1], [1.0,1.45,1.65,1.45,1.0,.5])*(1+.30*np.sin(u*19)))[:,None]+.30*np.sin(u*14+.5)[:,None]*(v*(1-v)*2.4)[None]      # odrzucona na bok, opada miękką falą
    w = np.cumsum(np.cos(fi), 1)*dv-dv; b = np.cumsum(np.sin(fi), 1)*dv; W = S[:,None]+D[:,None]*(H[:,None]*w)[...,None]+A(1.,0,0)*(H[:,None]*b)[...,None]
    W[...,0] += .011*np.sin(fz*2*np.pi)[:,None]*v[None]; gu = np.gradient(W, axis=0); gv = np.gradient(W, axis=1); Q = norm(np.cross(gu, gv)); pro = np.exp(-(np.sin(fz*np.pi)/.30)**2)[:,None]
    gr = (.024*(1-v)**1.3+.0075)[None]*(1+1.0*pro*(1-.35*v[None])); gr = gr*np.sqrt(np.clip(1-np.clip((v-.94)/.06,0,1)**2, .02, 1))[None]*np.sqrt(np.clip(np.minimum(u,1-u)/.02, .02, 1))[:,None]
    V = np.concatenate([(W+Q*gr[...,None]).reshape(-1,3), (W-Q*gr[...,None]).reshape(-1,3)]); c0, c1, c2 = A(*hx("3F6E80")), A(*hx("3E8F8C")), A(*hx("DDB25E")); vv = np.tile(v, (n,1)); C = c0+(c1-c0)*gl(.05,.45,vv)[...,None]; C = C+(c2-C)*(gl(.62,1.,vv)*.85)[...,None]; C = C*(1-.28*pro*(1-.6*vv))[...,None]; C = np.concatenate([C.reshape(-1,3)]*2); o = n*m
    F = [(i*m+k_, (i+1)*m+k_, (i+1)*m+k_+1, i*m+k_+1) for i in range(n-1) for k_ in range(m-1)]; F += [tuple(x+o for x in q[::-1]) for q in F]
    F += [(i*m+m-1, (i+1)*m+m-1, o+(i+1)*m+m-1, o+i*m+m-1) for i in range(n-1)]; F += [(e*m+k_, e*m+k_+1, o+e*m+k_+1, o+e*m+k_) for e in (0, n-1) for k_ in range(m-1)]
    obiekt("grzywa", V, F, m_mat("grzywa", None, .5, .4, .05), kol=C)
def buduj(t="k"):
    nowa("wasacz_"+t); L, H = (-1.2,-1.1,-.02), (1.2,1.,2.5); sk = m_mat("skora_w"+t, None, .5, .35, .06)
    def b(n, f, m, h=.010, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    bryla("cialo", lambda p: cialo(p, t), L, H, .0115, sk, kol=lambda p: kol(p, t))
    if t == "d": grzywa()
    if t == "p": bryla("pancerz", pancerz, (-.85,-.8,.05), (.85,.9,2.25), .010, m_mat("pancerz", None, .42, .1, .06), kol=kolp)
    skr = m_mat("skora_pasa", "4A2E1E", .55); mos = m_mat("mosiadz_mat", "A9854C", .4); c1, c2 = dict(k=("5E4A3A","7C6450"), d=("A8653C","C98A5A"), p=("8A5A34","B07E50"))[t]; m1, m2 = m_mat("ub1"+t, c1), m_mat("ub2"+t, c2); f = lambda p: bryl(p, t)-.012*szum(p,2.2,2)
    if t in "kp":      # fartuch na pasie
        zp, W, dol = dict(k=(.80,.40,.24), p=(.74,.33,.24))[t]; sp = lambda p: smin(f(p), np.maximum(np.hypot(p[:,0]*(.87 if t == "k" else 1), p[:,1])-(.71 if t == "k" else .50), p[:,2]-zp+.05), .04)-.045
        def mk(p): a = np.abs(np.arctan2(p[:,0], -p[:,1]))*W*2.2; return np.maximum(np.maximum(smax(a-W, dol-p[:,2], .12), p[:,2]-zp), p[:,1])
        b("fartuch", lambda p: smax(np.abs(sp(p))-.016, mk(p), .02), m1); b("lamowka", lambda p: smax(np.abs(sp(p)-.006)-.022, np.abs(mk(p)+.03)-.024, .015), m2)
        maska = (lambda p: -(pancerz(p)-.02)) if t == "p" else (lambda p: -9+0*p[:,0]); b("pas", lambda p: smax(np.abs(f(p)-.065)-.022, np.maximum(np.abs(p[:,2]-zp)-.046, maska(p)), .015), skr)
        y = na([(0,-.9,zp)], f, .09)[0][1]; b("klamra", lambda p: smax(np.abs(kul(p*A(1,0,1), (0,0,zp), .066))-.014, np.abs(p[:,1]-y+.006)-.015, .010), mos, .006, (-.1,y-.06,zp-.1), (.1,y+.06,zp+.1))
        q = na([(dict(k=.58,p=.36)[t],-.6,zp-.12)], f, .08)[0]; b("sakiewka", lambda p: smin(ell(p, q-A(0,0,.03), (.105,.075,.115)), con(p, q+A(0,0,.06), q+A(0,0,.13), .040, .055), .04), m_mat("sakiewka", "7E5B3A"), .008, q-.2, q+.22)
    else:               # tunika i szalik na długiej szyi
        stroj_d(b)
    c, R, k, kat = OKO[t]
    for s in (-1, 1):
        k_ = norm(k*A(s*.6,1,1)); e = norm(np.cross(A(0,0,1), k_)); R3 = np.stack([e, -k_, np.cross(e, -k_)], 1); mt = Mt("oko_w"); uv = mt.w("TexCoord"); sx = mt.w("SeparateXYZ"); mt.l(uv.outputs["UV"], sx.inputs[0]); rr = mt.w("ValToRGB"); mt.l(sx.outputs[1], rr.inputs[0]); el = rr.color_ramp.elements; ir = dict(k="9A5A2A", d="D8A63E", p="4E8A86")[t]
        el[0].position = 0; el[0].color = hx("080605")+(1,); el[1].position = 1; el[1].color = hx("0C0908")+(1,)
        for ps, cc in ((.215,"080605"),(.25,ir),(.32,ir),(.40,"0C0908")): x = el.new(ps); x.color = hx(cc)+(1,)
        mt.set(Base_Color=rr.outputs[0], Roughness=.08, Coat_Weight=1., Coat_Roughness=.02); kulka("oko", c*A(s,1,1), R, mt.m, R3); powieka(c, R, norm(k*A(s,1,1)), s, sk, lambda v: kol(v, t), -.12, kat)
    return lib.KOL[-1]
