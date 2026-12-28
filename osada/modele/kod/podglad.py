"""python podglad.py jez|kret|pojdzka|but|filizanka wynik.png kąt szerokość próbki [cel_z wysokość_kadru [wys_kamery]]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *; import importlib, time
kto, out, W, S = sys.argv[1], sys.argv[2], int(sys.argv[4]), int(sys.argv[5]); katy = [float(a) for a in sys.argv[3].split(",")]; cz = float(sys.argv[6]) if len(sys.argv) > 6 else 1.25; kad = float(sys.argv[7]) if len(sys.argv) > 7 else 2.9; wk = float(sys.argv[8]) if len(sys.argv) > 8 else 9
t0 = time.time(); importlib.import_module(kto.split(':')[0]).buduj(*kto.split(':')[1:]); print("budowa", time.time()-t0)
import swiatlo; swiatlo.studio(); nowa("tlo")
c = bpy.data.objects.new("k", bpy.data.cameras.new("k")); bpy.context.scene.collection.objects.link(c); sc = bpy.context.scene; sc.camera = c; c.data.lens = 85; c.data.sensor_fit = "VERTICAL"; c.data.sensor_height = 24; D = kad/24*85
for a in katy:
    r = math.radians(a); e = math.radians(wk); p = Vector((math.sin(r)*D*math.cos(e), -math.cos(r)*D*math.cos(e), cz+D*math.sin(e))); c.location = p; c.rotation_euler = (Vector((0,0,cz))-p).to_track_quat("-Z","Y").to_euler()
    swiatlo.obroc(r); swiatlo.render(out.replace(".png", f"_{int(a)}.png"), W, int(W*1.15), S)
print("czas", time.time()-t0)
