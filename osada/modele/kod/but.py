"""Stary but z cholewą, 45 cm. Osobno: skóra, podeszwa, obcas, szwy, pasek z klamrą, ucha do wciągania."""
from lib import *
def os_(z): return -.02+.10*gl(1.2,.4,z)+.05*np.sin(z*1.1)
def chol(p, g=0):   # cholewa: owal zwężony w kostce
    z = p[:,2]; r = np.interp(z, [0,.6,1.1,1.8,2.8,3.8,4.5,5], [.46,.47,.47,.56,.68,.73,.76,.78])+g; q = np.hypot(p[:,0]*1.10, (p[:,1]-os_(z))*.92); return (q-r)*.93
def zewn(p):
    x, y, z = p.T; wys = 4.42+.10*np.sin(y*2.2+.4)+.05*np.sin(x*3); d = smax(chol(p), z-wys, .04); d = smax(d, .20-z, .05)
    s = smin(ell(p, (0,-1.42,.42), (.52,.66,.44)), ell(p, (0,-.55,.62), (.46,.95,.56)), .25); s = smin(s, ell(p, (0,.05,.45), (.47,.50,.50)), .15); s = smax(s, .17-z, .05); d = smin(d, s, .32)
    w = szum(p*A(1,1,1), .9, 2); m = np.exp(-((z-1.12-.35*y*.6)/.42)**2)*gl(.35,-.5,y+.25*(z-1)); d = d+.030*np.sin(z*17+w*3+y*6)*m                      # zagniecenia w kostce
    m2 = np.exp(-((y+.95)/.28)**2)*gl(.45,.75,z); d = d+.020*np.sin(y*26+w*3)*m2; m3 = gl(1.8,2.6,z)*gl(4.3,3.6,z); return d+.022*np.sin(z*5.5+w*5+x*2)*m3-.018*szum(p,1.3,3)
def skora(p): z = p[:,2]; return smax(zewn(p), -np.maximum(chol(p,-.10), .75-z), .035)
def obr(p):
    x, y = p[:,0], p[:,1]; a = lambda c, r: np.hypot((x-c[0])/1, y-c[1])-r; return smin(smin(a((.0,-1.42),.60), a((.0,.02),.53), .1), pud(np.c_[x,y,0*x], (0,-.7,0), (.43,.7,1), .1), .35)
def podesz(p): u = .12+.10*gl(-1.5,-2.1,p[:,1]); return smax(obr(p), np.abs(p[:,2]-u)-.075, .03)+.006*szum(p,3,2)
def obcas(p): return smax(smax(obr(p)-.005, -.38-p[:,1]+0*p[:,0], .04)*1.+0, np.abs(p[:,2]-.02)-.17, .025)+.010*(np.abs(((p[:,2]+.15)/.11)%1-.5) > .43)
def pasek(p): z = p[:,2]-1.36-.22*(p[:,1]+.0); return smax(np.abs(zewn(p)-.035)-.028, np.abs(z)-.095, .02)
def buduj():
    nowa("but"); POZA.append(lambda p: np.asarray(p, float)+A(0,0,.15)); L, H = (-1,-2.3,-.2), (1,.9,4.8); sk = m_rzemien("skora_buta", "6A452C", "4C3020", .55, .55); pod = m_rzemien("podeszwa", "4A382A", "33261C", .8, .5); ps = m_rzemien("pasek_buta", "4A2E1E", "38210F", .5, .4); mos = m_metal("mosiadz", "A9854C", "6A5028", .35)
    V = bryla("skora", skora, L, H, .022, sk); bryla("podeszwa", podesz, L, (1,.9,.5), .018, pod); bryla("obcas", obcas, L, (1,.9,.4), .016, pod); bryla("pasek", pasek, (-.9,-1.2,.8), (.9,.8,1.9), .015, ps)
    # rant i szew ramowy
    t = np.linspace(0, 2*np.pi, 260); k = []
    for a in t:
        d = A(math.sin(a), math.cos(a)); c = A(0,-.72); s = np.linspace(.2, 1.9, 300); g = np.c_[c+s[:,None]*d, 0*s]; o = obr(g); k.append(g[np.argmax(o > -.055)])
    k = np.array(k); k[:,2] = .12+.10*gl(-1.5,-2.1,k[:,1])+.082; nit = m_mat("dratwa", "C6B187"); szwy("szew_ramowy", k, .072, .011, nit, lambda c: np.tile(A(0,0,1), (len(c),1)), .35)
    fz = zewn; naz = lambda P: na(P, fz, .004)
    # zapiętek, szew boczny, obszycie góry, nosek
    for s in (-1, 1):
        for dy in (0, .05): szwy("szew", naz(krzywa([(s*.6,.10+dy,1.65),(s*.65,.02+dy,2.4),(s*.7,.0+dy,3.4),(s*.75,.02+dy,4.2)], 80)), .065, .0085, nit, lambda c: grad(fz, c), .35)
        szwy("szew", naz(krzywa([(s*.50,-.05,.32),(s*.48,-.02,.75),(s*.40,.25,1.05),(s*.02,.5,1.18)], 60)), .06, .0085, nit, lambda c: grad(fz, c), .35)
    szwy("szew", naz(krzywa([(-.55,-1.15,.32),(-.42,-1.05,.62),(0,-.98,.85),(.42,-1.05,.62),(.55,-1.15,.32)], 80)), .06, .0085, nit, lambda c: grad(fz, c), .35)
    a = np.linspace(0, 6.283, 200); g = np.c_[.8*np.sin(a), .8*np.cos(a), np.full(200, 4.24)]; g[:,2] += .10*np.sin(g[:,1]*2.0+.4)+.05*np.sin(g[:,0]*3); szwy("szew", naz(g), .065, .0085, nit, lambda c: grad(fz, c), .35)
    # klamra paska
    q = na([(-.62,-.12,1.33)], fz, .075)[0]; n = grad(fz, q[None])[0]; e = norm(np.cross(A(0,0,1), n)); R = np.stack([e, n, np.cross(e, n)], 1)
    bryla("klamra", lambda p: smax(np.abs(pud(p, q, (.12,.1,.13), .04, R))-.020, np.abs((p-q)@n)-.022, .015), q-.22, q+.22, .010, mos); rura("trzpien", [q-e*.11+n*.02, q+n*.04, q+e*.12+n*.02], .014, mos)
    # ucha do wciągania
    for s in (-1, 1):
        P = krzywa([(s*.80,0,3.85),(s*.84,0,4.3),(s*.80,0,4.72),(s*.70,0,4.80),(s*.62,0,4.6),(s*.60,0,4.1)], 40); w = A(0,1,0); T = norm(np.gradient(P, axis=0)); N = np.cross(T, w); v = np.concatenate([P+N*a+w*b for a, b in ((.014,-.075),(.014,.075),(-.014,.075),(-.014,-.075))]); F = [(i+40*j, i+1+40*j, i+1+40*((j+1)%4), i+40*((j+1)%4)) for i in range(39) for j in range(4)]; obiekt("ucho", POZA[-1](v), F, ps)
    # mech przy podeszwie i na nosku
    P, N = punkty(*V, 60000, lambda p: gl(.0,.55,szum(p,1.6,3)+.1)*gl(.75,.25,p[:,2])*(p[:,2] > .2)*(N0(p)), 3); r = np.random.default_rng(3)
    futro("mech", P, N, r.normal(0,1,(len(P),3)), .06, .0065, lambda p: np.tile(A(*hx("66702F")), (len(p),1))*(1+.35*szum(p,4,2))[:,None], m_kolce(), 4, 1.0, .3, .5)
    POZA.pop(); return KOL[-1]
def N0(p): return zewn(p) > -.03
