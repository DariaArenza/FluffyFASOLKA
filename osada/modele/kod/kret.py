"""Kret, 17 cm (sięga jeżowi do brody). Ciemny i gładki, różowy ryjek, wielkie dłonie, skórzany fartuch, latarenka."""
from lib import *
import lib
RECE = {1: ([(.42,.0,.98),(.63,-.12,.80),(.42,-.52,.80)], (-1,-.25,.12), (-.2,1,0), (0,0,1)), -1: ([(.42,.0,.98),(.66,-.14,.86),(.66,-.48,.90)], (-.1,-1,.15), (0,.1,-1), (-1,0,0))}
def dwie(f): return lambda p: np.minimum(*[f(p*A(s,1,1), *RECE[s]) for s in (1,-1)])
def skret(p):
    p = np.array(p, float); a = gl(1.0, 1.25, p[:,2])*math.radians(9); c, s = np.cos(a), np.sin(a); x, y = p[:,0].copy(), p[:,1].copy(); p[:,0], p[:,1] = c*x-s*y, s*x+c*y; return p
def tul(p): return smin(ell(p, (0,-.02,.66), (.585,.565,.60)), ell(p, (0,.0,1.02), (.47,.44,.36)), .22)
def glowa(p):
    q = odb(p); d = smin(ell(p, (0,-.0,1.33), (.435,.43,.365)), ell(q, (.19,-.17,1.24), (.23,.235,.19)), .14); return smin(d, lancuch(p, [(0,-.28,1.29),(0,-.44,1.265),(0,-.575,1.275)], (.20,.125,.070), .05), .17)
@dwie
def ramie(q, P, *_): return lancuch(q, P, (.165,.145,.108), .07)

@dwie
def dlon_k(q, P, f, n, s): return lapka(q, P[2], f, n, s, .135, 4, .055)
def nogi(p): q = odb(p); return con(q, (.25,.0,.32), (.255,.0,.12), .24, .15)
def stopy(p):
    q = odb(p); d = ell(q, (.262,-.14,.072), (.135,.215,.074))
    for i in (-1,0,1): d = smin(d, kul(q, (.268+i*.074,-.315+abs(i)*.022,.052), .048), .022)
    return smax(d, -p[:,2]+.002, .02)
def futro_(p): return smin(smin(smin(tul(p), glowa(p), .10), ramie(p), .06), nogi(p), .08)
def kol(p):
    x, y, z = p.T; a, j = A(*hx("5A4F49")), A(*hx("8A7A6C")); w = gl(1.42,1.22,z)*gl(.0,-.3,y)*(z > 1.05)*.8; k = a+(j-a)*w[:,None]; m = gl(-.50,-.55,y)*(z > 1.1); k = k+(A(*hx("C98C7C"))-k)*m[:,None]; m = np.exp(-((np.abs(x)-.175)**2+(z-1.395)**2)/.0028)*(y < -.2)*.75; return k+(A(*hx("8C7D70"))-k)*m[:,None]
def fal(p): a = np.arctan2(p[:,0], -p[:,1]); return .010*np.sin(a*8+szum(p,1.2,2)*3)*gl(.75,.4,p[:,2])+.007*szum(p,2.2,2)
def spod(p): r = np.linalg.norm(p[:,:2]-A(0,-.01), axis=1); return smin(tul(p), np.maximum(r-.585, p[:,2]-.66), .05)
def obrys(p):
    x, y, z = p.T; a = np.abs(np.arctan2(x, -y))*.57; kar = np.maximum(np.abs(x)-(.20+.05*gl(1.15,.8,z)), .70-z); return np.maximum(np.maximum(smin(kar, smax(a-.86, z-.76, .06), .12), .25+.05*gl(.3,.7,a)-z), np.maximum(z-1.10, y-.25))
def fartuch(p): d = spod(p)-.030-fal(p); g = obrys(p); return np.minimum(smax(np.abs(d)-.015, g, .016), smax(np.abs(d-.004)-.021, np.abs(g+.026)-.020, .014))
def kieszen(p): d = spod(p)-.056-fal(p); q = pud(np.c_[p[:,0], 0*p[:,1], p[:,2]], (0,0,.47), (.17,9,.095), .03); return np.where(p[:,1] < 0, np.minimum(smax(np.abs(d)-.012, q, .014), smax(np.abs(d-.004)-.017, np.maximum(q, .525-p[:,2]), .012)), 1)
def szelki(p):      # szelki krzyżowane na plecach i troki w pasie
    x, y, z = p.T; X = np.abs(x); d = tul(p)-.022; l = np.where(y < .0, X-.17, np.minimum(np.abs(x-(z-.86)*.62), np.abs(x+(z-.86)*.62))); l = np.where(y < 0, np.abs(l), l); a = np.maximum(l-.036, np.where(y < 0, 1.02-z, .70-z)); b = np.maximum(np.abs(z-.70)-.032, -y+.05); return smax(np.abs(d)-.014, np.minimum(np.maximum(a, z-1.22), b), .012)
def szal(p):
    a = np.arctan2(p[:,0], -p[:,1]); q = p[:,2]-(1.115-.05*np.cos(a)); return np.sqrt((q*1.1)**2+(np.hypot(p[:,0],p[:,1])-.415)**2)-.078-.012*np.sin(a*5+q*22+szum(p,2,1)*2)
LX, LY = -.665, -.585
def buduj():
    nowa("kret"); lib.POZA.append(skret); L, H = (-1,-1,-.02), (1,.8,1.8); rz = m_mat("rozowy_kreta", "CB9080", .6, .25); skr = m_mat("skora_fartucha", "7A5030", .6); skj = m_mat("skora_jasna", "93663F", .6); cie = m_mat("skora_pasa", "4A2E1E", .55); mos = m_mat("mosiadz_mat", "A9854C", .4); zel = m_mat("zelazo", "3E3A38", .5)
    def b(n, f, m, h=.011, lo=L, hi=H): return bryla(n, f, lo, hi, h, m)
    VF = bryla("futro", futro_, L, H, .010, m_mat("futro_kreta", None, .82), kol=kol); b("dlonie", dlon_k, rz, .009, (-.95,-1,.5), (.95,.1,1.3)); b("stopy", stopy, rz, .009, (-.5,-.45,-.01), (.5,.3,.2))
    b("nos", lambda p: smin(ell(p, (0,-.632,1.285), (.074,.056,.060)), 9, .01), m_mat("nos_kreta", "B56E62", .4, .3), .005, (-.12,-.75,1.18), (.1,-.6,1.4))
    for s in (-1, 1):
        o = na([(s*.175,-.5,1.395)], glowa)[0]; kulka("oko", o+A(0,.008,0), .046, m_oko())
        P, f, n, bok = [A(*v) if i else v for i, v in enumerate(RECE[s])]; f, n, bok = norm(f), norm(n), norm(bok)
        for i in range(4):      # krótkie, tępe pazurki
            o = i-1.5; k = norm(f*.8+n*.65-bok*o*.15); e = A(*P[2])+f*.135*1.1-bok*o*.135*.62+k*(.055+.036); t = np.linspace(0, 1, 9)[:,None]; q = (e+k*t*.045)*A(s,1,1); rura("pazur", q, .024*np.sqrt(np.maximum(1-t[:,0]**2, .02)), m_mat("pazurki", "D9C3A0", .5), 10)
    b("fartuch", fartuch, skr, .009, (-.8,-.8,.15), (.8,.4,1.2)); b("kieszen", kieszen, skj, .007, (-.3,-.8,.3), (.3,-.2,.65)); b("szelki", szelki, cie, .008, (-.8,-.8,.55), (.8,.8,1.3)); b("szal", szal, m_mat("szaroniebieski", "4E6072"), .010, (-.65,-.65,.9), (.65,.65,1.35))
    for s in (-1,1): q = na([(s*.165,-.6,1.045)], tul, .055)[0]; kulka("nit", q, (.026,.014,.026), mos)
    oc = [na([(.175,-.5,1.395)], glowa)[0]]
    def maska(p): return 1.*(np.minimum.reduce([fartuch(p), szelki(p), szal(p), dlon_k(p), stopy(p)]) > .004)*(np.linalg.norm(odb(p)-oc[0], axis=1) > .052)*gl(-.56,-.51,np.where(p[:,2] > 1.1, p[:,1], 0))*np.where((spod(p) < .02)&(p[:,1] < -.2)&(obrys(p) < -.03), 0, 1)
    P, N = punkty(*VF, 520000, maska, 5); g = gl(1.0,1.15,P[:,2])[:,None]; futro("futerko", P, N, norm(P-A(0,-.75,1.30))*g+A(0,.15,-1)*(1-g), .030+.035*gl(-.5,-.2,np.where(P[:,2] > 1.1, P[:,1], 0)), .0026, lambda p: kol(p)*.9, m_futro(), 5, .55, .35, .18, .03)
    # dłuto i ołówek w kieszeni
    for x, r_, c, z in ((-.07,.024,"9A7048",.72),(.03,.016,"A8743A",.70)): y = na([(x,-.8,.55)], spod, .045)[0][1]; rura("narzedzie", [(x,y,.42),(x,y+.0,.6),(x+.01,y+.01,z)], r_, m_mat("n"+c, c), 10)
    # latarenka
    z0 = .245; rura("kablak", krzywa([(LX-.10,LY,z0+.36),(LX-.085,LY,z0+.50),(LX,LY,z0+.60),(LX+.085,LY,z0+.50),(LX+.10,LY,z0+.36)], 30), .010, zel, 8); lib.POZA.append(lambda p: p+A(LX,LY,z0))
    obrot("podstawa", [(1e-4,0),(.125,0),(.135,.012),(.135,.045),(.115,.06),(1e-4,.06)], zel, 40); obrot("daszek", [(.13,.29),(.142,.295),(.142,.315),(.09,.36),(.045,.39),(.04,.42),(1e-4,.425)], zel, 40)
    for a in range(4): x, y = .115*math.cos(a*1.571+.785), .115*math.sin(a*1.571+.785); rura("pret", [(x,y,.05),(x,y,.17),(x,y,.30)], .010, zel, 8)
    g = Mt("szklo_lampy") if "szklo_lampy" not in bpy.data.materials else None
    if g: g.set(Base_Color="FFE6B8", Roughness=.08, Transmission_Weight=1., IOR=1.1)
    obrot("szklo", [(.085,.06),(.102,.10),(.102,.24),(.085,.295)], bpy.data.materials["szklo_lampy"], 40); f = Mt("plomien"); f.set(Emission_Color="FFA84C", Emission_Strength=14.); kulka("plomien", (0,0,.17), (.024,.024,.055), f.m); obrot("swieca", [(1e-4,.06),(.04,.06),(.04,.115),(1e-4,.12)], m_mat("wosk", "E6D8B4"), 24); lib.POZA.pop()
    d = bpy.data.lights.new("lampa", "POINT"); d.energy = 5; d.color = hx("FFB060"); d.shadow_soft_size = .05; o = bpy.data.objects.new("lampa", d); o.location = lib.POZA[-1](np.array([[LX,LY,z0+.19]]))[0]; lib.KOL[-1].objects.link(o)
    lib.POZA.pop(); return lib.KOL[-1]
