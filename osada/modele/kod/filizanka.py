"""Porcelanowa filiżanka ze spodkiem, 8 cm ze spodkiem. Malowany wzór, złoty rant, pęknięcia i osad po deszczówce."""
from lib import *
def wzor(n, W, H, typ):
    """maluje obrazek: polne gałązki niebieską farbą i złote paski"""
    from PIL import Image, ImageDraw, ImageFilter
    s = 2; im = Image.new("RGB", (W*s,H*s), (236,229,212)); d = ImageDraw.Draw(im); r = np.random.default_rng(5); nieb = [(62,86,122),(88,112,144),(46,66,100)]; ziel = (92,106,84)
    def lisc(x, y, a, L, c): 
        t = np.linspace(0,1,14); w = np.sin(t*np.pi)*L*.22; q = [(x+math.cos(a)*L*u-math.sin(a)*v, y+math.sin(a)*L*u+math.cos(a)*v) for u, v in list(zip(t,w))+list(zip(t[::-1],-w[::-1]))]; d.polygon(q, fill=c)
    def kwiat(x, y, R):
        for i in range(6): a = i*1.047+.3; d.ellipse([x+math.cos(a)*R*.62-R*.42, y+math.sin(a)*R*.62-R*.42, x+math.cos(a)*R*.62+R*.42, y+math.sin(a)*R*.62+R*.42], fill=nieb[i%2])
        d.ellipse([x-R*.28,y-R*.28,x+R*.28,y+R*.28], fill=(184,140,64))
    n_ = 7 if typ == "cup" else 11; y0, am = (H*s*.50, H*s*.10) if typ == "cup" else (H*s*.70, H*s*.045); sk = H*s*(.085 if typ == "cup" else .045); X = np.arange(0, W*s, 4); Y = y0+am*np.sin(X/(W*s)*2*np.pi*n_); d.line(list(zip(X,Y)), fill=ziel, width=int(sk*.12))
    for i in range(n_*2):
        x = (i+.5)*W*s/(n_*2); y = y0+am*math.sin(x/(W*s)*2*np.pi*n_)
        for k in range(6): xx = x+(k-2.5)*W*s/(n_*14); yy = y0+am*math.sin(xx/(W*s)*2*np.pi*n_); lisc(xx, yy, (1 if k%2 else -1)*.9, sk*1.05, ziel if k%3 else nieb[1])
        kwiat(x, y, sk*(.95 if i%2 else .7))
    for a, b in (((.055,.075),(.86,.875),(.90,.905)) if typ == "cup" else ((.93,.955),(.50,.508))): d.rectangle([0,H*s*(1-b),W*s,H*s*(1-a)], fill=(176,134,66))
    im = im.filter(ImageFilter.GaussianBlur(1.6)).resize((W,H)); a = np.asarray(im, np.float32)[::-1]/255; g = bpy.data.images.new(n, W, H); g.pixels.foreach_set(np.concatenate([a, np.ones((H,W,1),np.float32)], 2).ravel()); g.pack(); return g
def porc(n, img=None, os_brud=.5):
    m = Mt(n)
    if img: t = m.w("TexImage"); t.image = img; c = t.outputs[0]
    else: c = "E9E2D0"
    c = m.mix(m.voro(3.2, .55, 0, 0, .012), c, "6E5C44"); c = m.mix(m.szum(2.2, 0, os_brud, 8, lo=.50, hi=.72), c, "9A8662"); m.set(Base_Color=c, Roughness=m.szum(7, .16, .42), Coat_Weight=.5, Coat_Roughness=.1, Subsurface_Weight=.1, Subsurface_Radius=(.05,.04,.03)); m.bump(m.voro(3.2, 1, 0, 0, .012), .15, .004); return m.m
def buduj():
    nowa("filizanka"); s = lambda p: np.asarray(p, float); fa = lambda a, t: 1+.028*t**1.5*np.cos(a*12); fs = lambda a, t: 1+.020*np.clip((t-.5)*2,0,1)*np.cos(a*14)
    sp = [(1e-4,.05),(.34,.05),(.36,.0),(.40,.0),(.42,.055),(.62,.10),(.80,.175),(.865,.215)]; g = lambda P, n=60: [tuple(q) for q in krzywa(P, n)]
    z = g(sp, 60); obrot("spodek_spod", z, porc("porcelana_spod"), 168, fs); obrot("spodek", g([(1e-4,.085),(.30,.085),(.40,.095),(.62,.135),(.80,.205),(.865,.215)], 60), porc("porcelana_spodek", wzor("wzor_spodka", 2048, 512, "s")), 168, fs)
    prof = [(.235,.10),(.25,.13),(.235,.17),(.30,.205),(.42,.29),(.50,.44),(.535,.60),(.575,.76),(.605,.82)]; POZA.append(s)
    obrot("czarka", g(prof, 70), porc("porcelana", wzor("wzor_filizanki", 2048, 512, "cup")), 168, fa); obrot("wnetrze", g([(.605,.82),(.590,.822),(.560,.76),(.518,.60),(.480,.44),(.40,.31),(.25,.235),(1e-4,.225)], 60), porc("porcelana_wn", None, .9), 168, lambda a, t: fa(a, 1-t))
    # ucho
    k = krzywa([(.515,0,.70),(.66,0,.745),(.775,0,.66),(.755,0,.52),(.63,0,.41),(.475,0,.37)], 40); r = np.interp(np.linspace(0,1,40), [0,.12,.5,.88,1], [.055,.034,.036,.034,.055]); rura("ucho", k, r, porc("porcelana_ucho"), 14, .8); rura("ozdoba", krzywa([(.70,0,.755),(.76,0,.79),(.80,0,.775)], 12), np.linspace(.026,.012,12), bpy.data.materials["porcelana_ucho"], 10)
    zl = m_metal("zloto", "B88C46", "8A6430", .28); a = np.linspace(0, 2*np.pi, 169); R = .600*(1+.028*np.cos(a*12)); rura("rant", np.c_[R*np.cos(a), R*np.sin(a), np.full(169,.822)], .0095, zl, 8); R = .866*(1+.020*np.cos(a*14)); rura("rant", np.c_[R*np.cos(a), R*np.sin(a), np.full(169,.216)], .008, zl, 8)
    w = Mt("deszczowka"); w.set(Base_Color="6E6A4E", Roughness=.03, Transmission_Weight=.85, IOR=1.33); w.bump(w.szum(3,0,1), .08, .01); obrot("woda", [(1e-4,.60),(.3,.60),(.519,.60)], w.m, 96)
    POZA.pop(); return KOL[-1]
