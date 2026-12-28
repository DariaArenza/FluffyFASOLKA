"""python scena.py wynik.png szerokość próbki – trzy ludy z butem i filiżanką w trawie (skala)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *; import kosmici, wasacze, but, filizanka, swiatlo
out, W, S = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); r = np.random.default_rng(4); MJ = []
def staw(c, x, y, kat, z=0, promien=.6):
    e = bpy.data.objects.new("e_"+c.name, None); bpy.context.scene.collection.objects.link(e)
    for o in list(c.objects): o.parent = e
    e.location = (x, y, z); e.rotation_euler = (0, 0, math.radians(kat)); MJ.append((x, y, promien))
staw(kosmici.buduj("b"), -2.0, .05, 10, promien=.75); staw(wasacze.buduj("d"), .0, .0, -30, promien=.75); staw(kosmici.buduj("c"), 2.1, .0, -10, promien=.9)
staw(but.buduj(), 4.25, 1.35, -58, promien=1.1); staw(filizanka.buduj(), -3.65, -.35, 200, promien=.95)
nowa("ziemia"); hz = lambda x, y: .05*szum(np.c_[x,y,0*x]*A(1,1,1), .5, 3)*gl(.6,1.6,np.min([np.hypot(x-a,y-b)/c for a,b,c in MJ], axis=0))+6.5*gl(3.,17,y)**1.3
n = 260; X, Y = np.meshgrid(np.linspace(-13,13,n), np.linspace(-7,16,n)); V = np.c_[X.ravel(), Y.ravel(), hz(X.ravel(), Y.ravel())-.004]; F = np.array([(i*n+k, i*n+k+1, (i+1)*n+k+1, (i+1)*n+k) for i in range(n-1) for k in range(n-1)])
g = Mt("ziemia"); c = g.mix(g.szum(1.1,0,1), "5E4932", "86694A"); c = g.mix(g.szum(9,0,.5), c, "3A2C1E"); g.set(Base_Color=c, Roughness=.95); g.bump(g.szum(5,0,1,10), .7, .06).bump(g.szum(40,0,1), .5, .012); obiekt("ziemia", V, F, g.m)
def trawa(N, xl, yl, h, gr, gest, ziarno):
    q = np.random.default_rng(ziarno); x, y = q.uniform(*xl, N), q.uniform(*yl, N); ok = (q.random(N) < gest(x, y))&(np.min([np.hypot(x-a,y-b)/c for a,b,c in MJ], axis=0) > 1); x, y = x[ok], y[ok]; N = len(x); s = np.linspace(0,1,7); a = q.uniform(0,6.283,N); H = h*q.uniform(.55,1.2,N); wy = H*q.uniform(.15,.75,N)
    P = np.stack([x[:,None]+np.cos(a)[:,None]*wy[:,None]*s**2.2, y[:,None]+np.sin(a)[:,None]*wy[:,None]*s**2.2, hz(x,y)[:,None]+H[:,None]*(s-.22*s**3)], -1); k = A(*hx("5F7032"))+(A(*hx("A79B4E"))-A(*hx("5F7032")))*q.random((N,1))**2; C = k[:,None]*(.35+.85*s[None,:,None]); wlosy("trawa", P, gr*(1-s**2*.93)[None]*q.uniform(.7,1.3,(N,1)), C, TR)
t = Mt("trawa"); t.set(Base_Color=t.at(), Roughness=.5, Subsurface_Weight=.15, Subsurface_Radius=(.03,.05,.01)); TR = t.m
kep = lambda x, y: gl(.0,.35,szum(np.c_[x,y,0*x], .55, 2))
trawa(130000, (-12,12), (2.3,15), 1.75, .020, lambda x, y: .30+.70*kep(x,y), 1); trawa(26000, (-6.5,6.5), (-2.6,2.6), .34, .010, lambda x, y: .9*kep(x,y)*gl(.2,1.2,np.abs(y+.3)+.25*np.abs(x)), 2)
trawa(700, (-6.2,-4.7), (-2.2,.6), 1.25, .018, lambda x, y: .7+0*x, 3); trawa(500, (4.1,6.2), (-2.4,-.9), 1.1, .018, lambda x, y: .7+0*x, 5)
v = r.uniform((-5,-2.6),(5,2.2),(150,2)); kam = m_mat("kamyk", "8C8272", .85, 0, .3)
for x, y in v:
    if min(math.hypot(x-a,y-b)/c for a,b,c in MJ) > 1.05: R = r.uniform(.02,.075); kulka("kamyk", (x,y,float(hz(np.array([x]),np.array([y]))[0])+R*.25), (R*r.uniform(.8,1.4),R,R*.6), kam)
swiatlo.swiat("A9B8C4", .55); e = bpy.data.objects.new("sw", None); bpy.context.scene.collection.objects.link(e)
swiatlo.lampa("slonce", "SUN", (-7,-6,7.5), (0,0,1), 3.6, "FFD9A8", 3, e); swiatlo.lampa("kontra", "AREA", (6,7,6), (0,0,1), 900, "FFC48A", 4, e); swiatlo.lampa("wyp", "AREA", (5,-9,4), (0,0,1), 260, "D8E0E6", 6, e)
k = bpy.data.objects.new("k", bpy.data.cameras.new("k")); bpy.context.scene.collection.objects.link(k); bpy.context.scene.camera = k; k.data.lens = 60; p = Vector((.35,-15.2,5.6)); cel = Vector((.35,.3,1.98)); k.location = p; k.rotation_euler = (cel-p).to_track_quat("-Z","Y").to_euler(); k.data.dof.use_dof = True; k.data.dof.focus_distance = 15.9; k.data.dof.aperture_fstop = .28
swiatlo.render(out, W, int(W*.625), S, .35)
