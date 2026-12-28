from lib import *
EM = [None]
def lampa(n, typ, loc, cel, sila, kol, roz, rodz):
    d = bpy.data.lights.new(n, typ); d.energy = sila; d.color = hx(kol); o = bpy.data.objects.new(n, d); bpy.context.scene.collection.objects.link(o); o.parent = rodz; o.location = loc; o.rotation_euler = (Vector(cel)-Vector(loc)).to_track_quat("-Z","Y").to_euler()
    if typ == "AREA": d.size = roz
    elif typ == "SUN": d.angle = math.radians(roz)
    return o
def swiat(kol, s):
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes["Background"]; b.inputs[0].default_value = hx(kol)+(1,); b.inputs[1].default_value = s
def studio():
    swiat("8C9AA6", .35); e = EM[0] = bpy.data.objects.new("e", None); bpy.context.scene.collection.objects.link(e)
    lampa("gl", "AREA", (-5,-6,6.5), (0,0,1.2), 620, "FFD9AC", 2.2, e); lampa("wyp", "AREA", (6,-5,2.5), (0,0,1.2), 130, "BFD2E6", 5, e); lampa("kontra", "AREA", (4,6,5), (0,0,1.5), 620, "FFC48A", 2.5, e)
    m = Mt("tlo"); m.set(Base_Color=m.mix(m.szum(1.2,0,1), "6A6253", "7C7362"), Roughness=.95); v = np.array([(x*30, y, z) for y, z in ((-30,0),(4,0),(6,.6),(7,2.5),(7,30)) for x in (-1,1)], float); nowa("podloga"); o = obiekt("tlo", v, [(2*i,2*i+1,2*i+3,2*i+2) for i in range(4)], m.m); o.parent = e
def obroc(r): EM[0].rotation_euler = (0,0,r)
def render(out, w, h, s, eks=.7):
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; q = sc.render; q.resolution_x, q.resolution_y = w, h; q.filepath = out; q.image_settings.file_format = "PNG"; c = sc.cycles; c.samples = s; c.use_denoising = True; c.max_bounces = 6; c.use_adaptive_sampling = True; c.adaptive_threshold = .02
    sc.cycles_curves.shape = "RIBBONS"; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = eks; bpy.ops.render.render(write_still=True)
