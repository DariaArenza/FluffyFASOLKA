"""python sprawdz.py moduł:postać – czy tkaniny nie przechodzą przez ciało ani przez siebie (wszystko ma być OK)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy, importlib; bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *; from mathutils.bvhtree import BVHTree
m, t = sys.argv[1].split(":"); M = importlib.import_module(m); k = M.buduj(t); G = {}
TK = ("ubranie","tunika","pelerynka","kolnierz","kamizelka","naramiennik","szata","plaszcz","rekaw","szal","fartuch","komin","szelki"); zle = 0
for o in k.objects:
    if o.type != "MESH": continue
    V = np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get("co", V); V = V.reshape(-1,3); n = o.name.split(".")[0]
    if n in TK:
        q = odb(V); P = (M.RP if m == "kosmici" else M.RECE)[t]; r = dict(b=(.075,.062), c=(.120,.095), d=(.080,.068))[t]
        d = M.tul(V, t) if m == "kosmici" else M.bryl(V, t)        # tułów; przedramię i dłoń tylko dla tkanin bez rękawów
        if n not in ("tunika","rekaw","plaszcz","szal","komin"): d = np.minimum(d, con(q, tuple(A(*P[1])), P[2], *r))
        z = d < -.006; zle += z.sum() > 25; print(("ZLE " if z.sum() > 25 else "OK  ")+f"{n} w ciele: {z.sum()} pkt, najgłębiej {d.min():.3f}", V[z].mean(0).round(2) if z.any() else "")
        G.setdefault(n, []).append(BVHTree.FromPolygons([tuple(v) for v in V], [tuple(p.vertices) for p in o.data.polygons])); G[n][-1] = (G[n][-1], V, o)
N = list(G)
for i, a in enumerate(N):
    for b in N[i+1:]:
        for A_, Va, oa in G[a]:
            for B_, Vb, ob in G[b]:
                c = A_.overlap(B_)
                if c: s = np.array([Va[oa.data.polygons[x].vertices[0]] for x, _ in c]); print(f"styk {a} / {b}: {len(c)}, środek {s.mean(0).round(2)}, z od {s[:,2].min():.2f} do {s[:,2].max():.2f}")
print("RAZEM ZLE:", zle)
