"""Wspólne narzędzia modeli. Jednostka: 1 = 10 cm. Przód postaci = -Y, góra = +Z."""
import bpy, math, numpy as np
from mathutils import Vector
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates

A = lambda *v: np.array(v, dtype=float)
# ---------- bryły (odległość ze znakiem), p = (N,3) ----------
def ell(p, c, r, rot=None):
    q = p - A(*c)
    if rot is not None: q = q @ rot
    r = A(*r); k0 = np.linalg.norm(q/r, axis=1); k1 = np.linalg.norm(q/(r*r), axis=1)
    return k0*(k0-1)/np.maximum(k1, 1e-9)
def kul(p, c, r): return np.linalg.norm(p-A(*c), axis=1)-r
def con(p, a, b, ra, rb=None):
    rb = ra if rb is None else rb; a, b = A(*a), A(*b); ab = b-a
    h = np.clip((p-a)@ab/(ab@ab), 0, 1)
    return np.linalg.norm(p-a-h[:,None]*ab, axis=1)-(ra+(rb-ra)*h)
def lancuch(p, pts, rs, k=.02):
    d = con(p, pts[0], pts[1], rs[0], rs[1])
    for i in range(1, len(pts)-1): d = smin(d, con(p, pts[i], pts[i+1], rs[i], rs[i+1]), k)
    return d
def pud(p, c, h, r=0, rot=None):
    q = p-A(*c)
    if rot is not None: q = q @ rot
    q = np.abs(q)-A(*h)+r
    return np.linalg.norm(np.maximum(q, 0), axis=1)+np.minimum(q.max(1), 0)-r
def smin(a, b, k):
    h = np.maximum(k-np.abs(a-b), 0)/k; return np.minimum(a, b)-h*h*k*.25
def smax(a, b, k): return -smin(-a, -b, k)
def rot(ax, deg):
    a = math.radians(deg); c, s = math.cos(a), math.sin(a)
    return {"x":np.array([[1,0,0],[0,c,-s],[0,s,c]]),"y":np.array([[c,0,s],[0,1,0],[-s,0,c]]),"z":np.array([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
def gl(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
_sz = np.random.default_rng(7).random((64,64,64))
def szum(p, f, o=3):
    """szum -1..1"""
    v = 0; a = 1; s = 0
    for i in range(o):
        v = v+a*(map_coordinates(_sz, ((p*f*2**i+i*17.3)%64).T, order=1, mode="grid-wrap")*2-1); s += a; a *= .5
    return v/s*1.6
def norm(v): return v/np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def grad(f, p, e=.004):
    return norm(np.stack([f(p+d)-f(p-d) for d in np.eye(3)*e], 1))

# ---------- siatki ----------
def siatka(f, lo, hi, h):
    lo, hi = A(*lo), A(*hi); n = np.ceil((hi-lo)/h).astype(int)+1
    ax = [lo[i]+h*np.arange(n[i]) for i in range(3)]; V = np.empty(n, np.float32)
    # najpierw rzadka siatka, żeby liczyć gęsto tylko przy powierzchni
    B = 12
    for i in range(0, n[0], B):
        for j in range(0, n[1], B):
            for k in range(0, n[2], B):
                s = (slice(i, i+B), slice(j, j+B), slice(k, k+B)); a = [ax[q][s[q]] for q in range(3)]
                c = A(*[x.mean() for x in a])[None]; d = f(c)[0]
                if abs(d) > B*h*1.6+.12: V[s] = d; continue
                g = np.stack(np.meshgrid(*a, indexing="ij"), -1); V[s] = f(g.reshape(-1,3)).reshape(g.shape[:3])
    v, t, _, _ = marching_cubes(V, 0); return v*h+lo, t
def obiekt(n, v, faces, mat, uv=None, kol=None, gladko=True, col=None):
    m = bpy.data.meshes.new(n); v = np.asarray(v, np.float32); faces = np.asarray(faces, np.int32); k = faces.shape[1]
    m.vertices.add(len(v)); m.vertices.foreach_set("co", v.ravel()); m.loops.add(faces.size); m.loops.foreach_set("vertex_index", faces.ravel())
    m.polygons.add(len(faces)); m.polygons.foreach_set("loop_start", np.arange(0, faces.size, k, dtype=np.int32))
    m.update(calc_edges=True); m.validate()
    if gladko: m.polygons.foreach_set("use_smooth", np.ones(len(m.polygons), bool))
    if uv is not None:
        l = m.uv_layers.new(name="UV"); l.data.foreach_set("uv", np.asarray(uv, np.float32)[faces.ravel()].ravel())
    if kol is not None:
        a = m.color_attributes.new("kol", "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", np.c_[np.asarray(kol, np.float32), np.ones(len(v), np.float32)].ravel())
    o = bpy.data.objects.new(n, m); m.materials.append(mat); KOL[-1].objects.link(o); return o
KOL = [None]; POZA = [lambda p: p]
def nowa(n):
    c = bpy.data.collections.new(n); bpy.context.scene.collection.children.link(c); KOL.append(c); return c
def bryla(n, f, lo, hi, h, mat, kol=None, uv=None):
    v, t = siatka(f, lo, hi, h); k = kol(v) if kol else None; u = uv(v) if uv else None
    obiekt(n, POZA[-1](v), t, mat, kol=k, uv=u); return v, t
def punkty(v, t, n, maska=None, ziarno=1):
    """losuje punkty na siatce; zwraca położenia i normalne"""
    r = np.random.default_rng(ziarno); a, b, c = v[t[:,0]], v[t[:,1]], v[t[:,2]]; N = np.cross(b-a, c-a); ar = np.linalg.norm(N, axis=1)
    i = r.choice(len(t), n, p=ar/ar.sum()); x, y = r.random((2, n)); z = x+y > 1; x[z], y[z] = 1-x[z], 1-y[z]
    p = a[i]+(b-a)[i]*x[:,None]+(c-a)[i]*y[:,None]; m = N[i]/np.maximum(ar[i,None], 1e-12)
    if maska is not None: q = maska(p) > r.random(n); p, m = p[q], m[q]
    return p, m
def rzadko(p, d):
    """zostawia punkty odległe o co najmniej d"""
    from scipy.spatial import cKDTree
    d = np.broadcast_to(d, len(p)); t = cKDTree(p); ok = np.ones(len(p), bool)
    for i, s in enumerate(t.query_ball_point(p, d)):
        if ok[i]:
            for j in s:
                if j > i: ok[j] = False
    return ok
def wlosy(n, P, R, C, mat):
    """P (N,K,3) punkty, R (N,K) promienie, C (N,K,3) kolory"""
    N, K = P.shape[:2]; P = POZA[-1](P.reshape(-1,3)).reshape(P.shape)
    h = bpy.data.hair_curves.new(n); h.add_curves([K]*N)
    h.points.foreach_set("position", P.astype(np.float32).ravel())
    a = h.attributes.get("radius") or h.attributes.new("radius", "FLOAT", "POINT"); a.data.foreach_set("value", R.astype(np.float32).ravel())
    a = h.attributes.new("kol", "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", np.c_[C.reshape(-1,3), np.ones(N*K)].astype(np.float32).ravel())
    h.materials.append(mat); o = bpy.data.objects.new(n, h); KOL[-1].objects.link(o); return o
def futro(n, p, m, kier, dl, gr, kol, mat, K=6, wzn=.5, kepy=.5, roz=.25, kep_d=.05, ziarno=3, kon=None):
    """sierść: p punkty, m normalne, kier kierunek czesania, dl długość, gr grubość; sklejana w kępki"""
    from scipy.spatial import cKDTree
    r = np.random.default_rng(ziarno); N = len(p); dl = np.broadcast_to(dl, N)*(.7+.5*r.random(N)); wzn = np.broadcast_to(wzn, N)
    t = kier+r.normal(0, roz, (N,3)); t = norm(t-(t*m).sum(1, keepdims=True)*m); s = np.linspace(0, 1, K)[None,:,None]
    P = p[:,None]+dl[:,None,None]*(t[:,None]*s+m[:,None]*wzn[:,None,None]*(s-.55*s*s))
    i = r.choice(N, max(1, N//14), replace=False); c = i[cKDTree(p[i]).query(p)[1]]
    P += (P[c]-P)*(s**1.5)*kepy*(np.linalg.norm(p[c]-p, axis=1) < kep_d*2)[:,None,None]
    R = gr*(1-.85*np.linspace(0, 1, K)**2)[None]*(.7+.6*r.random((N,1)))
    k = kol(p)*(.8+.4*r.random((N,1))); kk = k[:,None]*(.62+.5*s) if kon is None else k[:,None]*(1-s**2)+kon(p)[:,None]*s**2
    return wlosy(n, P, R, np.clip(kk, 0, 1), mat)
def obrot(n, prof, mat, seg=96, fal=None, uv=True):
    """toczona bryła z profilu [(r,z)]"""
    pr = np.array(prof); a = np.linspace(0, 2*np.pi, seg+1); V = []; U = []; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; L /= L[-1]
    for j, (r, z) in enumerate(pr):
        rr = r*(fal(a, j/(len(pr)-1)) if fal else np.ones_like(a)); V.append(np.c_[rr*np.cos(a), rr*np.sin(a), np.full_like(a, z)]); U.append(np.c_[a/2/np.pi, np.full_like(a, L[j])])
    V = np.concatenate(V); U = np.concatenate(U); w = seg+1
    F = [(j*w+i, j*w+i+1, (j+1)*w+i+1, (j+1)*w+i) for j in range(len(pr)-1) for i in range(seg)]
    return obiekt(n, POZA[-1](V), F, mat, uv=U)
def rura(n, pts, r, mat, seg=10, spl=1, zam=False):
    """rurka po punktach"""
    P = np.array(pts, float); r = np.broadcast_to(r, len(P)); T = norm(np.gradient(P, axis=0)); u = np.cross(T[0], [0,0,1.]); u = u if np.linalg.norm(u) > .1 else np.cross(T[0], [1.,0,0]); V = []
    a = np.linspace(0, 2*np.pi, seg, endpoint=False); u = u/np.linalg.norm(u); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; U = []
    for i in range(len(P)):
        u = u-(u@T[i])*T[i]; u /= np.linalg.norm(u); w = np.cross(T[i], u); V.append(P[i]+r[i]*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w*spl)); U.append(np.c_[a/6.283, np.full(seg, L[i])])
    V = np.concatenate(V); F = [(i*seg+j, i*seg+(j+1)%seg, (i+1)*seg+(j+1)%seg, (i+1)*seg+j) for i in range(len(P)-1) for j in range(seg)]
    F += [(k, k+(j+1), k+(j+2), k+(j+2)) for k in (0, (len(P)-1)*seg) for j in range(seg-2)]
    return obiekt(n, POZA[-1](V), F, mat, uv=np.concatenate(U))
def krzywa(pts, n=40):
    from scipy.interpolate import CubicSpline
    P = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; return CubicSpline(t, P)(np.linspace(0, t[-1], n))
def szwy(n, pts, dl, gr, mat, m=None, odst=.45):
    """przeszycie: krótkie nitki wzdłuż linii"""
    P = np.array(pts); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.arange(dl/2, L[-1]-dl, dl)
    g = lambda q: np.stack([np.interp(q, L, P[:,i]) for i in range(3)], 1); a, b = g(s), g(s+dl*(1-odst)); c = (a+b)/2
    if m is not None: c = c+m(c)*gr*.8
    Q = np.stack([a, a*.6+c*.4, c, b*.6+c*.4, b], 1); return wlosy(n, Q, np.full((len(a),5), gr), np.full((len(a),5,3), .6), mat)

# ---------- materiały ----------
def hx(h): return tuple((lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in (0,2,4))
class Mt:
    def __init__(s, n):
        m = s.m = bpy.data.materials.new(n); m.use_nodes = True; s.nt = m.node_tree; s.b = s.nt.nodes["Principled BSDF"]
    def w(s, typ, **k):
        n = s.nt.nodes.new("ShaderNode"+typ)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def l(s, a, b): s.nt.links.new(a, b)
    def poz(s, sk=(1,1,1), uv=False):
        t = s.w("TexCoord"); mp = s.w("Mapping"); mp.inputs["Scale"].default_value = sk; s.l(t.outputs["UV" if uv else "Object"], mp.inputs[0]); return mp.outputs[0]
    def szum(s, f, a, b, det=6, sk=(1,1,1), lo=.35, hi=.65, uv=False):
        t = s.w("TexNoise"); t.inputs["Scale"].default_value = f; t.inputs["Detail"].default_value = det; s.l(s.poz(sk, uv), t.inputs["Vector"])
        r = s.w("MapRange"); r.inputs[1].default_value = lo; r.inputs[2].default_value = hi; r.inputs[3].default_value = a; r.inputs[4].default_value = b; s.l(t.outputs[0], r.inputs[0]); return r.outputs[0]
    def voro(s, f, a, b, lo, hi, cecha="DISTANCE_TO_EDGE", sk=(1,1,1), uv=False):
        t = s.w("TexVoronoi", feature=cecha); t.inputs["Scale"].default_value = f; s.l(s.poz(sk, uv), t.inputs["Vector"])
        r = s.w("MapRange"); r.inputs[1].default_value = lo; r.inputs[2].default_value = hi; r.inputs[3].default_value = a; r.inputs[4].default_value = b; s.l(t.outputs[0], r.inputs[0]); return r.outputs[0]
    def mix(s, f, a, b, tryb="MIX"):
        m = s.w("Mix", data_type="RGBA", blend_type=tryb); q = [i for i in m.inputs if i.type == "RGBA"]
        for i, v in ((m.inputs[0], f), (q[0], a), (q[1], b)):
            if isinstance(v, str): i.default_value = hx(v)+(1,)
            elif isinstance(v, (int, float)): i.default_value = v
            else: s.l(v, i)
        return [o for o in m.outputs if o.type == "RGBA"][0]
    def at(s, n="kol"): a = s.w("Attribute"); a.attribute_name = n; return a.outputs["Color"]
    def mat(s, op, a, b):
        m = s.w("Math", operation=op)
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): m.inputs[i].default_value = v
            else: s.l(v, m.inputs[i])
        return m.outputs[0]
    def set(s, **k):
        for a, v in k.items():
            i = s.b.inputs[a.replace("_", " ")]
            if isinstance(v, str): i.default_value = hx(v)+(1,)
            elif isinstance(v, (int, float, tuple)): i.default_value = v
            else: s.l(v, i)
        return s
    def bump(s, h, sila, d):
        b = s.w("Bump"); b.inputs["Strength"].default_value = sila; b.inputs["Distance"].default_value = d; s.l(h, b.inputs["Height"])
        i = s.b.inputs["Normal"]
        if i.is_linked: s.l(i.links[0].from_socket, b.inputs["Normal"])
        s.l(b.outputs[0], i); return s
def m_futro(n="futro", ro=.45):
    m = Mt(n); h = m.w("BsdfHairPrincipled", model="CHIANG", parametrization="COLOR"); h.inputs["Roughness"].default_value = ro; h.inputs["Radial Roughness"].default_value = .55; h.inputs["Random Roughness"].default_value = .3
    m.l(m.at(), h.inputs["Color"]); o = [x for x in m.nt.nodes if x.type == "OUTPUT_MATERIAL"][0]; m.l(h.outputs[0], o.inputs[0]); return m.m
def m_kolce():
    m = Mt("kolce"); m.set(Base_Color=m.at(), Roughness=.38, Specular_IOR_Level=.5); return m.m
def m_skora(n, kol, r=.45, sss=.25, mapa=False):
    m = Mt(n); c = m.mix(m.szum(9, .0, .55), kol, m.at() if mapa else kol); c = m.mix(m.szum(26, .0, .35), m.at() if mapa else kol, "7A4A40"); m.set(Base_Color=c, Roughness=r, Subsurface_Weight=sss, Subsurface_Radius=(.08,.03,.02), Subsurface_Scale=.6)
    m.bump(m.voro(34, 0, 1, 0, .25), .35, .008).bump(m.szum(70, 0, 1), .3, .004); return m.m
def m_tkanina(n, a, b, skala=46, brud="3A3022", r=.95, spl=.9):
    """tkanina: skos nitek, przetarcia i brud"""
    m = Mt(n); c = m.mix(m.szum(3, 0, 1), a, b); c = m.mix(m.szum(24, 0, .4), c, brud); c = m.mix(m.szum(1.7, 0, .55, lo=.52, hi=.75), c, brud)
    w1 = m.w("TexWave", bands_direction="Z"); w1.inputs["Scale"].default_value = skala*.85; w1.inputs["Distortion"].default_value = .6; m.l(m.poz(), w1.inputs["Vector"])
    w2 = m.w("TexWave", bands_direction="DIAGONAL"); w2.inputs["Scale"].default_value = skala*.85; w2.inputs["Distortion"].default_value = .6; m.l(m.poz((1,1,.05)), w2.inputs["Vector"])
    h = m.mat("MULTIPLY", w1.outputs[1], w2.outputs[1]); c = m.mix(m.mat("MULTIPLY", m.mat("SUBTRACT", 1, h), .38), c, brud)
    m.set(Base_Color=c, Roughness=r, Sheen_Weight=.35, Sheen_Roughness=.5); m.bump(h, spl*.6, .004).bump(m.szum(14, 0, 1), .35, .02); return m.m
def m_rzemien(n, a, b, r=.55, stary=.5):
    m = Mt(n); c = m.mix(m.szum(2.2, 0, 1), a, b); c = m.mix(m.szum(17, 0, stary), c, "2A1B12"); p = m.voro(9, .55*stary, 0, 0, .05); c = m.mix(p, c, "1D130D")
    c = m.mix(m.szum(5, 0, .5*stary, lo=.56, hi=.72), c, "A98A62"); m.set(Base_Color=c, Roughness=m.szum(8, r-.12, r+.2)); m.bump(m.voro(48, 0, 1, 0, .3), .3, .006).bump(m.voro(9, 0, 1, 0, .04), .5*stary, .01).bump(m.szum(6, 0, 1), .3, .02); return m.m
def m_drewno(n, a, b, os=2, r=.7):
    m = Mt(n); sk = [9,9,9]; sk[os] = .8; f = m.szum(2.4, 0, 1, 9, tuple(sk)); c = m.mix(f, a, b); c = m.mix(m.szum(30, 0, .45, 4, tuple(q/9 for q in sk)), c, "2B1C11"); m.set(Base_Color=c, Roughness=r); m.bump(f, .6, .012); return m.m
def m_metal(n, a, b, r=.35):
    m = Mt(n); f = m.szum(11, 0, 1); m.set(Base_Color=m.mix(f, a, b), Metallic=m.szum(13, 1, .55), Roughness=m.szum(18, r, r+.3)); m.bump(m.szum(30, 0, 1), .25, .006); return m.m
def m_oko(n="oko", kol="060403"):
    return Mt(n).set(Base_Color=kol, Roughness=.12, Coat_Weight=1., Coat_Roughness=.02, Specular_IOR_Level=.6).m
def m_pazur(n="pazur", a="B79A7C", b="6A4C3A"):
    m = Mt(n); m.set(Base_Color=m.mix(m.szum(8, 0, 1), a, b), Roughness=.35, Subsurface_Weight=.2, Subsurface_Radius=(.04,.02,.01)); return m.m
def kula(n, c, r, mat, ob=None):
    a = np.linspace(0, np.pi, 33); prof = [(max(1e-5, math.sin(t)), -math.cos(t)) for t in a]; o = obrot(n, prof, mat, 48, uv=True); v = np.empty(len(o.data.vertices)*3, np.float32); return o
def kulka(n, c, r, mat, R=None):
    """kula (lub elipsoida) z biegunem w -Y; UV: v od bieguna"""
    a = np.linspace(0, np.pi, 41); t = np.linspace(0, 2*np.pi, 65); V = np.array([(math.sin(i)*math.cos(j), -math.cos(i), math.sin(i)*math.sin(j)) for i in a for j in t]); U = np.array([(j/6.2832, i/math.pi) for i in a for j in t])
    V = V*A(*np.broadcast_to(r, 3)); V = V @ R.T if R is not None else V; V = V+A(*c); F = [(i*65+j, (i+1)*65+j, (i+1)*65+j+1, i*65+j+1) for i in range(40) for j in range(64)]
    return obiekt(n, POZA[-1](V), F, mat, uv=U)
def dlon(p, w, f, n, s, sk=1, zgi=(.3,.3,.3,.3), rozst=.33, palce=4, kciuk=1, gr=.036, dl=.13):
    """dłoń: w nadgarstek, f kierunek palców, n strona wewnętrzna, s bok kciuka; zwraca odległość i pazury"""
    f, n, s = norm(A(*f)), norm(A(*n)), norm(A(*s)); w = A(*w); c = w+f*.10*sk; B = np.stack([s, n, f], 1)
    d = ell(p, c, (.105*sk, .055*sk, .13*sk), B); paz = []
    for i in range(palce):
        o = (i/(palce-1)-.5)*2; b = w+f*.17*sk-s*o*.075*sk; g = zgi[i % 4]; k = norm(f-s*o*rozst); L = dl*sk*(1-.16*o*o); a = b+(k*math.cos(g)+n*math.sin(g))*L*.6; e = a+(k*math.cos(g*2.4)+n*math.sin(g*2.4))*L*.5
        d = smin(d, lancuch(p, (b, a, e), (gr*sk, gr*.92*sk, gr*.8*sk)), .02*sk); q = norm(e-a); paz.append((e+q*gr*.3*sk, q, n))
    if kciuk:
        b = w+f*.07*sk+s*.07*sk; a = b+(s*.8+f*.6+n*.35)*.075*sk; e = a+(f*.9+n*.6)*.06*sk; d = smin(d, lancuch(p, (b, a, e), (gr*sk, gr*.9*sk, gr*.75*sk)), .02*sk); q = norm(e-a); paz.append((e+q*gr*.3*sk, q, n))
    return d, paz
def pazury(n, paz, L, r, mat, zak=.5):
    for i, (e, q, m) in enumerate(paz):
        t = np.linspace(0, 1, 9)[:,None]; P = e-q*r+q*t*L+m*zak*L*t*t; rura(f"{n}{i}", P, r*(1-t[:,0]**1.6)+.002, mat, 10)

# ---------- styl postaci: gładko i matowo, bez futra i splotów ----------
def m_mat(n, k, r=.78, sss=.12, zm=.10):
    """matowy, gładki kolor z ledwo widoczną zmianą odcienia; k=None bierze kolor z wierzchołków"""
    if n in bpy.data.materials: return bpy.data.materials[n]
    m = Mt(n); c = m.at() if k is None else m.mix(0., k, k); c = m.mix(m.szum(1.6, 0, zm*2, 2), c, "5A4028", "MULTIPLY"); m.set(Base_Color=c, Roughness=r, Specular_IOR_Level=.3, Subsurface_Weight=sss, Subsurface_Radius=(.05,.025,.015)); return m.m
def odb(p): q = p.copy(); q[:,0] = np.abs(q[:,0]); return q
def na(q, f, od=0):
    """przyciąga punkty do powierzchni f=od"""
    q = np.array(q, float)
    for _ in range(14): q = q-(f(q)-od)[:,None]*grad(f, q)
    return q
def kolce(n, p, m, kier, dl, gr, mat, wzn=.7, jas="E2CDA4", cie="4A3426", ziarno=3, roz=.16):
    r = np.random.default_rng(ziarno); N = len(p); dl = np.broadcast_to(dl, N)*(.85+.3*r.random(N)); t = norm(kier-(kier*m).sum(1)[:,None]*m+r.normal(0, roz, (N,3))); D = norm(t+m*np.broadcast_to(wzn, N)[:,None]*(.85+.3*r.random((N,1))))
    s = np.linspace(0, 1, 10); P = p[:,None]-m[:,None]*.035+D[:,None]*(dl[:,None,None]*s[None,:,None])-m[:,None]*(dl[:,None,None]*.08*(s**2)[None,:,None])
    R = np.interp(s, [0,.15,.55,.85,1], [.45,1,.92,.5,.10])[None]*gr*(.9+.2*r.random((N,1))); w = np.clip(np.interp(s, [0,.15,.34,.50,.68,.84,1], [.5,.62,.12,.02,.40,.95,.9])[None,:,None]+r.normal(0,.07,(N,1,1)), 0, 1); C = A(*hx(cie))+(A(*hx(jas))-A(*hx(cie)))*w; C = C*(.85+.3*r.random((N,1,1))); return wlosy(n, P, R, np.clip(C, 0, 1), mat)
def piora(n, p, m, kier, dl, sz, kol, mat, wzn=.12, wyp=.18, ziarno=1, roz=.06, ost=.0):
    """gładkie, lekko wypukłe piórka-dachówki; kol(u,v,i) daje kolor: u -1..1 wszerz, v 0..1 wzdłuż"""
    r = np.random.default_rng(ziarno); N = len(p); dl = np.broadcast_to(dl, N)*(.92+.16*r.random(N)); sz = np.broadcast_to(sz, N); t = norm(kier-(kier*m).sum(1)[:,None]*m+r.normal(0, roz, (N,3))); b = np.cross(t, m); d = norm(t+m*np.broadcast_to(wzn, N)[:,None]); g = np.cross(b, d)
    v = np.linspace(0, 1, 13); u = np.linspace(-1, 1, 9); U, W = np.meshgrid(u, v); szer = np.where(W < .55, .62+.38*np.sin(np.clip(W/.55,0,1)*1.57), np.sqrt(np.maximum(1-((W-.55)/.45)**2, .0))**(1-ost*.4)*(1-ost*(W-.55)/.45)); szer = np.maximum(szer, .02)
    P = p[:,None,None]+d[:,None,None]*(dl[:,None,None]*W)[...,None]+b[:,None,None]*(sz[:,None,None]*U*szer)[...,None]+g[:,None,None]*(sz[:,None,None]*(-wyp*(U*szer)**2)-dl[:,None,None]*.10*W**2)[...,None]; P = P.reshape(-1,3)
    F = np.array([(i*9+j, i*9+j+1, (i+1)*9+j+1, (i+1)*9+j) for i in range(12) for j in range(8)]); F = (F[None]+np.arange(N)[:,None,None]*117).reshape(-1,4); C = np.concatenate([np.repeat(kol(U*szer, W, i)[None], 1, 0).reshape(-1,3) for i in range(N)]); o = obiekt(n, POZA[-1](P), F, mat, kol=C)
    s = o.modifiers.new("g", "SOLIDIFY"); s.thickness = .010; s.offset = 0; return o
def lapka(p, w, f, n, s, r=.09, palce=3, dl=.085):
    """prosta łapka: miękka kulka, krótkie okrągłe paluszki i kciuk"""
    w, f, n, s = A(*w), norm(A(*f)), norm(A(*n)), norm(A(*s)); B = np.stack([s, n, f], 1); d = ell(p, w+f*r*.6, (r, r*.78, r*1.1), B)
    for i in range(palce):
        o = (i-(palce-1)/2); a = w+f*r*1.1-s*o*r*.62; d = smin(d, con(p, a, a+norm(f*.8+n*.65-s*o*.15)*dl, r*.40, r*.34), .03)
    a = w+f*r*.5+s*r*.7; return smin(d, con(p, a, a+norm(s*.6+f*.6+n*.5)*dl*.8, r*.40, r*.34), .03)
