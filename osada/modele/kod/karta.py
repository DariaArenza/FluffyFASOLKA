"""python karta.py wynik.png szerokość próbki [obrót] – trójka flagowa na jasnoszarym tle, wspólna podłoga i skala"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *; import kosmici, wasacze, swiatlo
out, W, S = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); ob = float(sys.argv[4]) if len(sys.argv) > 4 else 0
for c, x, k in ((kosmici.buduj("b"), -2.15, 8), (wasacze.buduj("d"), 0, -28), (kosmici.buduj("c"), 2.2, -10)):
    e = bpy.data.objects.new("e", None); bpy.context.scene.collection.objects.link(e)
    for o in list(c.objects): o.parent = e
    e.location = (x, 0, 0); e.rotation_euler = (0, 0, math.radians(k+ob))
nowa("tlo"); m = Mt("szare"); m.set(Base_Color="CFCFCE", Roughness=.95, Specular_IOR_Level=.1)
pr = [(-14,0),(4,0)]+[(4+4*math.sin(a), 4-4*math.cos(a)) for a in np.linspace(0,math.pi/2,24)[1:]]+[(8,30)]; V = np.array([(x*40,y,z) for y, z in pr for x in (-1,1)]); obiekt("tlo", V, [(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)], m.m)
swiatlo.swiat("E6E8EA", .62); e = bpy.data.objects.new("sw", None); bpy.context.scene.collection.objects.link(e)
swiatlo.lampa("gl", "AREA", (-6,-9,9), (0,0,1.2), 1150, "FFF1E0", 5, e); swiatlo.lampa("wyp", "AREA", (8,-8,4), (0,0,1.2), 420, "E4ECF4", 7, e); swiatlo.lampa("kontra", "AREA", (4,5,7), (0,0,1.6), 520, "FFE3C4", 4, e)
k = bpy.data.objects.new("k", bpy.data.cameras.new("k")); bpy.context.scene.collection.objects.link(k); bpy.context.scene.camera = k; k.data.lens = 85; p = Vector((0,-19.2,3.5)); k.location = p; k.rotation_euler = (Vector((0,0,1.5))-p).to_track_quat("-Z","Y").to_euler()
swiatlo.render(out, W, int(W*.58), S, .35)
