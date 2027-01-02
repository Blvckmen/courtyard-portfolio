# Courtyard portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence.
"""Models the five round rooms of Courtyard, bakes their light and writes what rooms.js reads.
   python3 build.py tree|radio|water|plates|desk [size] [samples]     Needs: pip install bpy numpy pillow scipy"""
import bpy, bmesh, math, random, sys, json, gzip, struct, os, numpy as np
from mathutils import Vector, Matrix
from PIL import Image
K = sys.argv[1]; SIZE = int(sys.argv[2]) if len(sys.argv) > 2 else 1024; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 200
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'rooms'); random.seed(7); pi = math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); C, D = bpy.context, bpy.data; SC = C.scene
# Blender: x right, y into the room, z up. The door is at y 0. On the page that's x, y = z, z = -y
ALB = {0: (.4, .24, .14), 1: (.27, .2, .12), 2: (.18, .115, .07), 3: (.43, .28, .16), 10: None, 12: (.38, .15, .08), 13: (.35, .1, .05), 14: (.8, .77, .69), 15: (.5, .33, .1), 8: (.08, .13, .045), 17: (.015,) * 3, 18: (.5, .3, .2), 20: (.45, .29, .16), 22: (.5, .3, .2), 23: (.24, .15, .09), 24: None, 25: (.4, .25, .2), 26: (.2, .1, .05), 27: (.3, .28, .25), 99: (.5, .5, .5)}
WALL = {'tree': (.72, .46, .30), 'radio': (.10, .27, .25), 'water': (.035, .038, .075), 'plates': (.80, .50, .13), 'desk': (.62, .24, .15)}[K]
ALB[10] = WALL; ALB[24] = tuple(c * .6 for c in WALL); mats = {}; parts = []; img = None
def mat(k, t=0):
    n = k + 32 * t
    if n not in mats:
        m = D.materials.new(str(n)); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*ALB[k], 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; mats[n] = m
        if k == 99:  # the grey cards feel the light but don't block it
            t = m.node_tree; L = t.nodes.new('ShaderNodeLightPath'); A = t.nodes.new('ShaderNodeMath'); A.operation = 'MAXIMUM'; X = t.nodes.new('ShaderNodeMixShader'); T = t.nodes.new('ShaderNodeBsdfTransparent'); t.links.new(L.outputs['Is Shadow Ray'], A.inputs[0]); t.links.new(L.outputs['Is Diffuse Ray'], A.inputs[1]); t.links.new(A.outputs[0], X.inputs[0]); t.links.new(b.outputs[0], X.inputs[1]); t.links.new(T.outputs[0], X.inputs[2]); t.links.new(X.outputs[0], t.nodes['Material Output'].inputs[0])
    return mats[n]
def mesh(v, f, k, t=0, st=None, lm=None, smooth=True, M=None, occ=False):
    """st and lm: one (u, v) in metres for every corner of every face"""
    me = D.meshes.new('m'); me.from_pydata([tuple(q) for q in v], [], f); me.update(); o = D.objects.new('m', me); C.collection.objects.link(o); me.materials.append(mat(k, t))
    a = me.uv_layers.new(name='st'); b = me.uv_layers.new(name='lm'); o['lm'] = lm is not None
    if st: a.data.foreach_set('uv', np.array(st, 'f').ravel())
    if lm: b.data.foreach_set('uv', np.array(lm, 'f').ravel())
    me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
    if not st: project(o, k)
    if M is not None: o.matrix_world = M
    if not occ: parts.append(o)
    return o
def project(o, k):
    """Wood grain runs along the longest side"""
    me = o.data; co = np.array([v.co[:] for v in me.vertices]); size = np.ptp(co, axis=0); L = int(np.argmax(size)); a = me.uv_layers['st'].data
    for p in me.polygons:
        ax = max(range(3), key=lambda i: abs(p.normal[i])); r = [i for i in range(3) if i != ax]
        if L in r: r.remove(L); r = [L] + r
        for l in p.loop_indices: c = me.vertices[me.loops[l].vertex_index].co; a[l].uv = (c[r[0]] + .31, c[r[1]] + .17)
def grid(fn, nu, nv, k, t=0, closed=False, st=None, lm=None, flip=False, **q):
    """A surface from fn(i/nu, j/nv) with coordinates st(u, v) in metres"""
    V = [fn(i / nu, j / nv) for i in range(nu + 1) for j in range(nv + 1)]; F = []; S = []; L = []; st = st or (lambda u, v: (u, v)); lm = lm or st
    for i in range(nu):
        for j in range(nv):
            c = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; c = c[::-1] if flip else c
            F.append([a * (nv + 1) + b for a, b in c]); S += [st(a / nu, b / nv) for a, b in c]; L += [lm(a / nu, b / nv) for a, b in c]
    o = mesh(V, F, k, t, S, L, **q)
    if closed: weld(o)
    return o
def weld(o):
    b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4); b.to_mesh(o.data); b.free(); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
def flip(o): o.data.flip_normals()
def outward(o, up=False):
    me = o.data
    if up: bad = sum(p.normal.z * p.area for p in me.polygons) < 0
    else:
        vol = 0
        for p in me.polygons:
            c = [me.vertices[i].co for i in p.vertices]
            for i in range(1, len(c) - 1): vol += c[0].dot(c[i].cross(c[i + 1]))
        bad = vol < 0
    if bad: flip(o)
    return o
def lathe(prof, k, t=0, seg=40, M=None, up=False, **q):
    d = [0]
    for a, b in zip(prof, prof[1:]): d.append(d[-1] + math.dist(a, b))
    n = len(prof) - 1; rm = max(r for r, _ in prof)
    def at(u, v): r, z = prof[round(v * n)]; a = 2 * pi * u; return (r * math.cos(a), r * math.sin(a), z)
    return outward(grid(at, seg, n, k, t, True, lambda u, v: (u * 2 * pi * rm, d[round(v * n)]), M=M, **q), up)
def tube(pts, rad, k, t=0, seg=10, rings=None, **q):
    """A round limb through the points, smoothed"""
    P = [Vector(p) for p in pts]; n = rings or max(2, (len(P) - 1) * 3)
    def sp(x):
        x *= len(P) - 1; i = min(int(x), len(P) - 2); f = x - i; a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        return .5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3), rad[i] * (1 - f) + rad[i + 1] * f
    R = []; N = None
    for j in range(n + 1):
        p, r = sp(j / n); q1, _ = sp(min(1, j / n + .01)); q0, _ = sp(max(0, j / n - .01)); T = (q1 - q0).normalized(); N = T.orthogonal() if N is None else (N - T * N.dot(T)); N.normalize(); R.append((p, r, N.copy(), T.cross(N)))
    ln = sum((P[i + 1] - P[i]).length for i in range(len(P) - 1)); rm = max(rad)
    def at(u, v): p, r, a, b = R[round(v * n)]; w = 2 * pi * u; return p + (a * math.cos(w) + b * math.sin(w)) * r
    return outward(grid(at, seg, n, k, t, True, lambda u, v: (v * ln, u * 2 * pi * rm), **q))
def box(c, s, k, t=0, bev=.012, rot=0, seg=2, **q):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1); bmesh.ops.scale(b, vec=s, verts=b.verts)
    if bev: bmesh.ops.bevel(b, geom=b.edges[:], offset=bev, segments=seg, affect='EDGES', profile=.5)
    me = D.meshes.new('b'); b.to_mesh(me); b.free(); o = mesh([v.co[:] for v in me.vertices], [list(p.vertices) for p in me.polygons], k, t, smooth=bool(bev), M=Matrix.Translation(c) @ Matrix.Rotation(rot, 4, 'Z'), **q)
    if bev:
        m = o.modifiers.new('n', 'WEIGHTED_NORMAL'); m.keep_sharp = False
    return o
slots = []; lamps = []
def slot(kind, c, n, w, h, **q):
    """c, n in Blender's space. A small grey card there catches the light and is then thrown away"""
    c, n = Vector(c), Vector(n).normalized(); x = Vector((0, 0, 1)).cross(n); x = x.normalized() if x.length > .01 else Vector((1, 0, 0)); y = n.cross(x); a, b = x * w * .35, y * h * .35; p = c + n * .05
    o = mesh([p - a - b, p + a - b, p + a + b, p - a + b], [(0, 1, 2, 3)], 99, lm=[(0, 0), (w, 0), (w, h), (0, h)], st=[(0, 0)] * 4, smooth=False); o.data.materials.clear(); o.data.materials.append(mat(99, len(slots)))
    slots.append({'kind': kind, 'c': [round(v, 4) for v in (c.x, c.z, -c.y)], 'n': [round(v, 4) for v in (n.x, n.z, -n.y)], 'w': w, 'h': h, **q})

# ---- The round room every one of them starts from --------------------------------------------------------------------------------------------------
def room(R=4.5, H=3.3, hole=1.15, top=5.9, floor=3, band=True, roof=1, beams=22, dado=.62):
    cy = R; hw = .6; a0 = math.asin(hw / R); at = lambda a, r, z: (r * math.sin(a) * -1, cy - r * math.cos(a), z); edges = [0, dado, dado + .30, H + .15] if band else ([0, dado, H + .15] if dado else [0, H + .15]); ks = [24, 25, 10] if band else ([24, 10] if dado else [10])
    for z0, z1, k in zip(edges, edges[1:], ks):
        for q in range(4):
            A, B = a0 + (2 * pi - 2 * a0) * q / 4, a0 + (2 * pi - 2 * a0) * (q + 1) / 4
            # the upper wall is modelled finely enough that it reads as round
            grid(lambda u, v: at(A + (B - A) * u, R + .02 * math.sin(v * pi) * (k == 10), z0 + (z1 - z0) * v), 22, 5 if k == 10 else 1, k, st=lambda u, v: ((A + (B - A) * u) * R, z0 + (z1 - z0) * v if k != 25 else v), lm=lambda u, v: ((A + (B - A) * u) * R, z0 + (z1 - z0) * v))
    yw = cy - math.sqrt(R * R - hw * hw); DH = 2.14
    grid(lambda u, v: (hw - 2 * hw * u, cy - math.sqrt(R * R - (hw - 2 * hw * u) ** 2), DH + (H + .15 - DH) * v), 6, 1, 10, st=lambda u, v: (u * 1.2, v), flip=False)
    for s in (-1, 1): grid(lambda u, v: (s * hw, -.47 + (yw + .47) * u, DH * v), 3, 2, 10, st=lambda u, v: (u * .5, v * 2), smooth=False)
    grid(lambda u, v: (-hw + 2 * hw * u, -.47 + (yw + .47) * v, DH), 2, 2, 10, st=lambda u, v: (u, v * .5), smooth=False); grid(lambda u, v: (-hw + 2 * hw * u, -.47 + .52 * v, .0), 2, 2, 3 if floor is None else floor, st=lambda u, v: (u, v * .5), smooth=False)
    if floor is not None:
        b = 14; V = [(0, cy, 0)]; F = []; rs = [R * j / 6 for j in range(1, 7)]
        for r in rs: V += [(r * math.cos(2 * pi * i / 72), cy + r * math.sin(2 * pi * i / 72), 0) for i in range(72)]
        for i in range(72): F.append((0, 1 + i, 1 + (i + 1) % 72))
        for j in range(5):
            for i in range(72): a, c = 1 + j * 72 + i, 1 + j * 72 + (i + 1) % 72; F.append((a, a + 72, c + 72, c))
        st = [(V[i][0] + 9, V[i][1] + 9) for f in F for i in f]; mesh(V, F, floor, st=st, lm=st)
    sl = math.dist((R, H), (hole, top))
    for q in range(4):
        A, B = pi / 2 * q, pi / 2 * (q + 1); g = lambda u, v: at(A + (B - A) * u, (R + .06) * (1 - v) + hole * v, (H + .04) * (1 - v) + top * v)
        grid(g, 20, 4, roof, st=lambda u, v: ((A + (B - A) * u) * R, v * sl), lm=lambda u, v: (g(u, v)[0] * 1.15, g(u, v)[1] * 1.15), flip=True)
        if hole > .1: grid(lambda u, v: at(A + (B - A) * u, hole, top + .3 * v), 10, 1, 0, st=lambda u, v: (u, v), flip=True)
    for i in range(beams): a = (i + .5) * 2 * pi / beams; tube([at(a, R - .02, H - .03), at(a, hole, top - .09)], [.055, .045], 2, t=0, seg=8, rings=2)
    if beams and hole > .1: lathe([(hole + .09 * math.cos(w), top - .08 + .09 * math.sin(w)) for w in [2 * pi * i / 8 for i in range(9)]], 2, seg=48, M=Matrix.Translation((0, cy, 0)))
    lathe([(R - .005, H - .06), (R - .07, H - .05), (R - .07, H + .05), (R, H + .06)], 2, seg=72, M=Matrix.Translation((0, cy, 0))) if beams else None
    for o in parts:
        if o.data.materials[0].name.split('.')[0] in ('10', '24', '25', '3', '12', '20', '1') and not o.get('in'):
            o['in'] = 1; me = o.data; mid = Vector((0, cy, 1.6)); good = sum((mid - p.center).dot(p.normal) * p.area for p in me.polygons)
            if good < 0 and not all(abs(v.co.y) < .5 and abs(v.co.x) < .62 for v in me.vertices): flip(o)
            elif all(v.co.y < .1 and abs(v.co.x) < .62 for v in me.vertices) and sum((Vector((0, p.center.y, 1)) - p.center).dot(p.normal) for p in me.polygons) < 0: flip(o)
    return cy
def sun(d, e, a=.02): l = D.lights.new('s', 'SUN'); l.energy = e; l.angle = a; o = D.objects.new('s', l); C.collection.objects.link(o); o.rotation_euler = Vector(d).to_track_quat('-Z', 'Y').to_euler(); day.append(o)
def area(p, to, size, e, bag=None): l = D.lights.new('a', 'AREA'); l.size = size; l.energy = e; o = D.objects.new('a', l); C.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(to) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); (day if bag is None else bag).append(o)
def lamp(p, e=32, hang=None):
    l = D.lights.new('l', 'POINT'); l.energy = e; l.shadow_soft_size = .07; o = D.objects.new('l', l); C.collection.objects.link(o); o.location = p; night.append(o); lamps.append([round(p[0], 3), round(p[2] - .035, 3), round(-p[1], 3)])
    if hang: tube([(p[0], p[1], p[2] + .05), (p[0], p[1], hang)], [.006, .006], 17, seg=5, rings=1); lathe([(.02, .10), (.05, .09), (.17, -.03), (.165, -.03), (.045, .08)], 15, seg=28, M=Matrix.Translation(p))
day, night = [], []; extra = {}; DAYW = 1.6; EXPO = (1., 1.)

if K == 'tree':
    cy = room(R=4.7, H=3.2, hole=1.35, top=6.0, floor=3); X = Vector((0, 4.9, 0)); tips = []
    def br(p, d, l, r, n):
        pts = [p]; q = p.copy(); dd = d.copy()
        for i in range(4): dd = (dd + Vector((random.gauss(0, .14), random.gauss(0, .14), random.gauss(.03, .09)))).normalized(); q = q + dd * l / 4; pts.append(q.copy())
        tube(pts, [r * (1 - .5 * i / 4) for i in range(5)], 23, seg=10 if n else 6, rings=8 if n else 4)
        if n == 0: tips.extend(pts[1:]); return
        for k in range(3): a = random.random() * 2 * pi; e = (dd + Vector((math.cos(a) * .95, math.sin(a) * .95, random.uniform(-.3, .3)))).normalized(); br(pts[random.choice((2, 3, 4))], e, l * .66, r * .5, n - 1)
    tube([X + Vector(p) for p in ((0, 0, -.1), (.05, 0, .5), (-.09, -.05, 1.3), (.07, 0, 2.2), (0, 0, 3.0))], [.62, .40, .32, .30, .29], 23, seg=22, rings=16)
    for i in range(8): a = i * .8 + .2; c, s = math.cos(a), math.sin(a); tube([X + Vector(p) for p in ((c * .15, s * .15, .42), (.42 * c, .42 * s, .12), (.95 * math.cos(a + .2), .95 * math.sin(a + .2), -.05))], [.2, .15, .04], 23, seg=8, rings=6)
    for i in range(7): a = i * 2 * pi / 7 + .25; br(X + Vector((0, 0, 2.45 + .09 * i)), Vector((math.cos(a), math.sin(a), .40)).normalized(), 2.0, .16, 2)
    lv = []; occ = []; of = []
    for p in tips:
        for _ in range(7):
            c = p + Vector((random.gauss(0, .24), random.gauss(0, .24), random.gauss(0, .2))); r = math.hypot(c.x, c.y - cy)
            if r > 4.5 or c.z < 2.45 or c.z > 3.2 + (4.7 - r) * .8 - .1: continue
            z = random.uniform(.085, .15); e = (random.uniform(-1, 1), random.random() * 2 * pi); M = Matrix.Rotation(e[1], 3, 'Z') @ Matrix.Rotation(e[0], 3, 'X'); b = len(occ); occ += [c + M @ Vector(q) * z for q in ((-1.3, 0, 0), (0, .55, .1), (1.3, 0, 0), (0, -.55, .1))]; of.append((b, b + 1, b + 2, b + 3)); lv.append([c.x, c.z, -c.y, z, e[0], e[1]])
    random.shuffle(lv); mesh(occ, of, 23, lm=[(0, 0)] * len(of) * 4, st=[(0, 0)] * len(of) * 4, occ=True); extra['leaves'] = [[round(v, 3) for v in l] for l in lv]
    for sx, y, z, w, turn in ((-1.38, 3.55, 1.60, 1.2, .14), (1.42, 3.75, 1.70, 1.2, -.14), (-2.95, 4.7, 1.80, 1.05, .8), (2.98, 4.9, 1.66, 1.05, -.8), (-2.75, 6.9, 1.62, 1.1, .45), (2.75, 7.0, 1.74, 1.1, -.45), (-1.15, 8.05, 1.78, 1.05, .1), (1.2, 8.1, 1.60, 1.05, -.1)): slot('frame', (sx, y, z), (math.sin(turn), -math.cos(turn), 0), w, w * .78, hang=round(3.35 - z, 2))
    # a low curved bench to sit under it, and a few fallen leaves' worth of stones
    for i in range(9): a = -2.55 + i * .245; c, s = math.cos(a), math.sin(a); box(X + Vector((c * 1.5, s * 1.5, .40)), (.38, .345, .06), 2, rot=a, bev=.012); (box(X + Vector((c * 1.5, s * 1.5, .19)), (.26, .09, .38), 2, rot=a, bev=.01) if i % 2 == 0 else 0)
    for x, y, e in ((-2.3, 2.9, 2.55), (2.35, 5.4, 2.6), (-2.2, 6.2, 2.5), (.6, 2.0, 2.75)): lamp((x, y, e), 26, hang=3.5)
    sun((.30, .34, -1), 5); area((0, .6, 2.6), (0, 4, 1.4), 1.6, 45)

if K == 'radio':
    cy = room(R=4.5, H=3.3, hole=1.0, top=5.7, floor=20, band=False, dado=.5); Y = 6.6; W, HH = 4.3, 2.55; zc = .32 + HH / 2
    box((0, Y, zc), (W, 1.1, HH), 26, bev=.34, seg=10); box((0, Y - .53, zc), (W - .5, .08, HH - .5), 17, bev=.08, seg=4)
    box((-.98, Y - .575, zc + .18), (1.72, .05, 1.42), 13, 10, bev=.05)
    for i in range(8): box((-1.72 + i * .212, Y - .61, zc + .18), (.045, .06, 1.38), 26, bev=.015)
    lathe([(.0, 0), (.3, 0)], 17, seg=4) if False else None
    box((.98, Y - .575, zc + .40), (1.78, .05, .98), 15, bev=.03)
    for x in (-1.6, 1.6): box((x, Y, .17), (.34, .8, .34), 17, bev=.04)
    tube([(1.7, Y + .2, zc + HH / 2 - .1), (2.1, Y + .2, 3.4), (2.75, Y + .15, 4.1)], [.022, .016, .010], 15, seg=8)
    # a rug, a cushion to sit on, and a small table with a plant
    lathe([(0, .012), (1.25, .012), (1.28, 0)], 18, seg=64, up=True, M=Matrix.Translation((0, 3.6, 0))); lathe([(0, .40), (.30, .395), (.40, .35), (.43, .22), (.40, .08), (.3, .01), (0, .01)], 13, 0, seg=40, M=Matrix.Translation((-.75, 3.5, .01))); lathe([(0, .30), (.25, .295), (.33, .26), (.36, .16), (.33, .06), (.25, .01), (0, .01)], 13, 4, seg=40, M=Matrix.Translation((.7, 4.1, .01)))
    for s in (-1, 1):
        x = s * 3.15; y = 5.5; lathe([(0, .62), (.27, .62), (.28, .60), (.27, .58), (.03, .57), (.03, .04), (.18, .02), (.19, 0)], 2, seg=32, M=Matrix.Translation((x, y, 0))); lathe([(.0, .0), (.10, .0), (.15, .12), (.13, .26), (.14, .28), (.11, .27), (0, .25)], 22, 1 if s < 0 else 5, seg=32, M=Matrix.Translation((x, y, .62)))
        for i in range(13): a = i * 2.4; e = .25 + .2 * random.random(); tube([(x, y, .86), (x + .1 * math.cos(a), y + .1 * math.sin(a), 1.05 + e * .5), (x + .36 * math.cos(a), y + .36 * math.sin(a), 1.05 + e)], [.012, .02, .003], 8, seg=5, rings=5)
    n = 8; w = .42
    for i in range(n): x = -1.72 + (W - .86) * i / (n - 1); slot('preset', (x, Y - .575, .32 + .36), (0, -1, 0), w, .2)
    slots.append({'kind': 'dial', 'c': [.98, round(zc + .40, 3), round(-(Y - .603), 3)], 'n': [0, 0, 1], 'w': 1.68, 'h': .88, 'same': 0}); slots.append({'kind': 'knob', 'c': [.52, round(zc - .36, 3), round(-(Y - .57), 3)], 'n': [0, 0, 1], 'w': .42, 'h': .42, 'same': 0}); slots.append({'kind': 'knob', 'c': [1.44, round(zc - .36, 3), round(-(Y - .57), 3)], 'n': [0, 0, 1], 'w': .42, 'h': .42, 'same': 0})
    for x, y, z in ((-2.6, 3.4, 2.5), (2.6, 3.6, 2.45), (0, 5.0, 3.15)): lamp((x, y, z), 30, hang=4.2 if x == 0 else 3.9)
    sun((-.22, .36, -1), 4.5); area((0, .6, 2.7), (0, 6, 1.4), 1.8, 110)

if K == 'water':
    cy = room(R=4.8, H=3.9, hole=.02, top=5.6, floor=None, band=False, dado=0, roof=10, beams=0); SY = 8.5
    box((0, SY + .05, 2.05), (5.3, .08, 3.04), 17, bev=.02)
    box((0, .35, .03), (1.5, .95, .10), 27, bev=.03)
    def stone(x, y, r, h, c=None):
        k = random.random() * 9; prof = [(r * .96, -.02), (r * 1.03, h * .25), (r, h * .75), (r * .9, h * .97), (0, h)]
        o = lathe(prof, 27, seg=30, M=Matrix.Translation((x, y, 0)))
        for v in o.data.vertices:
            a = math.atan2(v.co.y, v.co.x); q = 1 + .05 * math.sin(3 * a + k) + .03 * math.sin(5 * a + 2 * k); v.co.x *= q; v.co.y *= q
        if c is not None: lathe([(0, .15), (r * .6, .14), (r * .80, .09), (r * .82, .04), (r * .7, 0)], 13, c, seg=34, M=Matrix.Translation((x, y, h)))
    for x, y, r in ((.18, 1.35, .33), (-.22, 2.15, .36), (.15, 2.95, .34)): stone(x, y, r, .07)
    for i, (x, y) in enumerate(((-1.65, 3.3), (1.68, 3.45), (-2.65, 4.5), (2.62, 4.7), (-3.0, 2.9), (3.05, 3.05))): stone(x, y, .40 if i < 5 else .36, .34, (0, 9 // 5 + 3, 4)[i % 3])
    slot('screen', (0, SY, 2.05), (0, -1, 0), 5.1, 2.87)
    for x, y in ((-3.75, 5.7), (3.75, 5.8), (-3.0, 7.0), (3.0, 7.1), (-1.25, 5.3), (1.3, 5.6)): lathe([(.10, -.01), (.16, .03), (.17, .07), (.12, .09), (.0, .05)], 14, seg=20, M=Matrix.Translation((x, y, 0))); lamp((x, y, .17), 7)
    area((0, 8.3, 2.05), (0, 0, .5), 3.4, 55); area((0, .5, 3.2), (0, 5, .4), 1.6, 26); DAYW = .02

if K == 'plates':
    cy = room(R=4.5, H=3.5, hole=1.1, top=5.9, floor=12, band=False, dado=0); Rr = 4.47
    big = [(-1.62, 2.52), (0, 2.62), (1.62, 2.52), (-1.60, 1.20), (.02, 1.25), (1.62, 1.20)]; pl = [(x, z, .67, i) for i, (x, z) in enumerate(big)]; tr = 0
    while tr < 9000:
        tr += 1; x = random.uniform(-9.2, 9.2); z = random.uniform(.3, 3.2); r = random.choice((.42, .36, .29, .22, .16, .115))
        if abs(x) > 6.8: r = min(r, .29)
        if z + r > 3.38 or z - r < .18: continue
        if all((x - a) ** 2 + (z - b) ** 2 > (r + c + .04) ** 2 for a, b, c, _ in pl): pl.append((x, z, r, None))
    for x, z, r, i in pl:
        a = x / Rr; M = Matrix.Translation((Rr * math.sin(a), cy + Rr * math.cos(a), z)) @ Matrix.Rotation(-a, 4, 'Z') @ Matrix.Rotation(pi / 2, 4, 'X'); nrm = (-math.sin(a), -math.cos(a), 0)
        if i is not None: slot('enamel', M @ Vector((0, 0, .02)), nrm, 1.34, 1.34); continue
        c = random.randrange(8); kk = random.random(); A, B = (c, 8) if kk < .55 else (8, c); sg = 40 if r > .25 else 26
        lathe([(0, .045), (.62 * r, .045), (.70 * r, .065)], 22, A, seg=sg, M=M, up=True); lathe([(.70 * r, .065), (.95 * r, .115)], 22, B, seg=sg, M=M, up=True); lathe([(.95 * r, .115), (r, .112), (.97 * r, .085), (.62 * r, .0)], 22, 9, seg=sg, M=M)
        if r > .2:
            for j in range(2 if kk < .8 else 0): lathe([((.20 + .2 * j) * r, .048), ((.28 + .2 * j) * r, .048)], 22, B if kk < .55 else c, seg=sg, M=M, up=True)
            if kk >= .8:
                for j in range(8): w = j * pi / 4; lathe([(0, .049), (.07 * r, .048)], 22, c, seg=8, up=True, M=M @ Matrix.Translation((.44 * r * math.cos(w), .44 * r * math.sin(w), 0)))
    box((0, 6.3, .44), (2.5, .5, .08), 2, bev=.02); [box((x, 6.3, .2), (.1, .4, .4), 2) for x in (-1.0, 1.0)]
    for i, (x, r, h) in enumerate(((-1.0, .15, .30), (-.66, .11, .2), (-1.75, .24, .52))): lathe([(0, 0), (r * .7, 0), (r, h * .35), (r * .9, h * .7), (r * .5, h * .88), (r * .55, h), (r * .48, h), (0, h * .8)], 22, (1, 0, 5)[i], seg=32, M=Matrix.Translation((x, 6.3, .48 if i < 2 else 0)))
    for x, y, z in ((-1.9, 5.2, 3.05), (1.9, 5.2, 3.05), (0, 2.2, 2.75)): lamp((x, y, z), 42, hang=4.6)
    sun((.26, .46, -1), 5); area((0, .6, 2.7), (0, 8, 1.8), 1.8, 150)

if K == 'desk':
    cy = room(R=4.5, H=3.3, hole=1.3, top=5.9, floor=3); Y = 4.2
    box((0, Y, .77), (2.3, .95, .06), 26, bev=.015); [box((x, y, .37), (.09, .09, .74), 26) for x in (-1.05, 1.05) for y in (Y - .38, Y + .38)]; [box((x, Y + .05, .62), (.62, .7, .24), 26) for x in (-.74, .74)]; [lathe([(0, .03), (.02, .02), (.016, 0)], 15, seg=14, M=Matrix.Translation((x, Y - .30, .62)) @ Matrix.Rotation(pi / 2, 4, 'X')) for x in (-.74, .74)]
    yb = Y + .38; box((0, yb + .13, 1.28), (2.3, .03, .96), 26); box((0, yb, 1.77), (2.36, .32, .04), 26); [box((x, yb, 1.28), (.035, .28, .96), 26) for x in (-1.13, -.54, .54, 1.13)]
    for z in (.985, 1.29, 1.60): box((0, yb, z), (1.06, .28, .022), 26, bev=.004)
    for x in (-.18, .18): box((x, yb, 1.29), (.018, .28, .61), 26, bev=.004)
    slot('paper', (0, Y - .22, .803), (0, -.02, 1), .36, .48); slot('phone', (.835, yb - .1, 1.25), (0, -1, 0), .4, .5, size=1.15); slot('clock', (0, yb - .06, 2.13), (0, -1, 0), .7, .7, size=.92); slot('frame', (-.835, yb - .02, 1.30), (0, -1, 0), .5, .62)
    for z in (1.445, 1.14):
        for x in (-.36, 0, .36): slot('pigeon', (x, yb - .1, z), (0, -1, 0), .31, .26)
    lathe([(0, .44), (.24, .44), (.26, .41), (.20, .34), (.16, .06), (.24, 0)], 26, seg=40, M=Matrix.Translation((0, Y - 1.0, 0))); lathe([(0, .07), (.2, .06), (.24, .02), (.22, 0)], 13, 0, seg=40, M=Matrix.Translation((0, Y - 1.0, .44)))
    lathe([(0, .0), (.06, .0), (.065, .05), (.03, .07), (.03, .09), (0, .085)], 22, 1, seg=24, M=Matrix.Translation((.40, Y - .05, .80))); tube([(.41, Y - .05, .86), (.47, Y, 1.0), (.58, Y + .03, 1.12)], [.006, .012, .002], 14, seg=6)
    for x, y in ((-2.9, 5.9), (2.9, 5.7), (-3.2, 2.6)): lathe([(0, .5), (.28, .5), (.30, .46), (.26, .05), (.22, 0)], 1, seg=32, M=Matrix.Translation((x, y, 0))); [box((x + random.uniform(-.12, .12), y + random.uniform(-.1, .1), .54 + .028 * i), (.30, .2, .012), 14, bev=0, rot=random.random() * 3) for i in range(7)]
    for x, y, z in ((-2.3, 3.0, 2.5), (2.3, 3.4, 2.45), (.0, 6.6, 2.6)): lamp((x, y, z), 30, hang=3.9)
    sun((.28, .26, -1), 5); area((0, .6, 2.6), (0, 4.4, 1.2), 1.7, 75)

# ---- Join, unwrap, bake ------------------------------------------------------------------------------------------------------------------------------
dg = C.evaluated_depsgraph_get(); C.view_layer.update()
for o in parts: o.select_set(True)
C.view_layer.objects.active = parts[0]; bpy.ops.object.convert(target='MESH')
for o in C.selected_objects: o.select_set(False)
raw = [o for o in parts if not o['lm']]
if raw:
    for o in raw: o.select_set(True); o.data.uv_layers.active = o.data.uv_layers['lm']
    C.view_layer.objects.active = raw[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.001); bpy.ops.object.mode_set(mode='OBJECT')
for o in parts: o.select_set(True); o.data.uv_layers.active = o.data.uv_layers['lm']
C.view_layer.objects.active = parts[0]; bpy.ops.object.join(); O = C.object; O.data.uv_layers.active = O.data.uv_layers['lm']; O.data.uv_layers['lm'].active_render = True
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin_method='FRACTION', margin=.0035, rotate=True, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); me = O.data; print(K, len(me.polygons), 'faces', flush=True)
img = D.images.new('bake', SIZE, SIZE, float_buffer=True, alpha=True); img.colorspace_settings.name = 'Non-Color'
for m in me.materials: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; m.node_tree.nodes.active = n
SC.render.engine = 'CYCLES'; SC.cycles.device = 'CPU'; SC.cycles.samples = SPP; SC.cycles.max_bounces = 7; SC.cycles.diffuse_bounces = 6; SC.cycles.sample_clamp_indirect = 6; SC.cycles.seed = 3
W = D.worlds.new('w'); SC.world = W; W.use_nodes = True; bg = W.node_tree.nodes['Background']; bg.inputs[0].default_value = (1, 1, 1, 1)
from scipy import ndimage as nd
def bake(on, off, sky):
    for o in on: o.hide_render = False
    for o in off: o.hide_render = True
    bg.inputs[1].default_value = sky; img.generated_color = (0, 0, 0, 0); img.pixels.foreach_set(np.zeros(SIZE * SIZE * 4, 'f'))
    bpy.ops.object.select_all(action='DESELECT'); O.select_set(True); C.view_layer.objects.active = O
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=6, margin_type='EXTEND', use_clear=True); a = np.empty(SIZE * SIZE * 4, 'f'); img.pixels.foreach_get(a); a = a.reshape(SIZE, SIZE, 4); ok = a[..., 3] > .01; rgb = a[..., :3].copy()
    # quiet the grain without letting light cross from one island to the next
    w = nd.gaussian_filter(ok.astype('f'), 1.3 * SIZE / 1024) + 1e-6; sm = np.stack([nd.gaussian_filter(np.where(ok, rgb[..., c], 0), 1.3 * SIZE / 1024) / w for c in range(3)], -1); idx = nd.distance_transform_edt(~ok, return_distances=False, return_indices=True); return sm[idx[0], idx[1]], ok
maps = {'day': bake(day, night, DAYW)[0], 'lamp': bake(night, day, 0)[0]}
# ---- Write -----------------------------------------------------------------------------------------------------------------------------------------------
me.calc_loop_triangles(); nl = len(me.loops); co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); vi = np.empty(nl, 'i'); me.loops.foreach_get('vertex_index', vi); cn = np.empty(nl * 3, 'f'); me.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3); lm = np.empty(nl * 2, 'f'); me.uv_layers['lm'].data.foreach_get('uv', lm); lm = lm.reshape(-1, 2); st = np.empty(nl * 2, 'f'); me.uv_layers['st'].data.foreach_get('uv', st); st = st.reshape(-1, 2)
pm = np.empty(len(me.polygons), 'i'); me.polygons.foreach_get('material_index', pm); ids = np.array([int(m.name.split('.')[0]) for m in me.materials]); tv = np.empty(len(me.loop_triangles) * 3, 'i'); me.loop_triangles.foreach_get('loops', tv); tp = np.empty(len(me.loop_triangles), 'i'); me.loop_triangles.foreach_get('polygon_index', tp); tv = tv.reshape(-1, 3); tk = ids[pm[tp]]
probe = tk % 32 == 3 ; probe = np.array([(k - 99) % 32 == 0 and k >= 99 for k in tk]); lk = np.zeros(nl, 'i'); lk[tv.ravel()] = np.repeat(tk, 3)
def sample(a, uv): x = np.clip((uv[:, 0] * SIZE).astype(int), 0, SIZE - 1); y = np.clip((uv[:, 1] * SIZE).astype(int), 0, SIZE - 1); return a[y, x]
scale = {}
for n, a in maps.items():
    L = lm[np.unique(tv[np.isin(tk, [10, 24, 25] if K != 'water' else [10, 27])])]; v = sample(a, L).mean(1); scale[n] = {'day': .62, 'lamp': .5}[n] / max(np.percentile(v, 75), 1e-5); print(n, 'p50', np.percentile(v, 50), 'p75', np.percentile(v, 75), 'x', scale[n])
    if K == 'water': scale[n] = {'day': .34, 'lamp': .30}[n] / max(np.percentile(v, 75), 1e-5)
    b = np.clip(a * scale[n] / 3, 0, 1) ** (1 / 2.2); rng = np.random.default_rng(1); Image.fromarray((np.clip(b[::-1] * 255 + rng.random(b.shape) - .5 + .5, 0, 255)).astype('u1')).save(f'{OUT}/{K}-{n}.webp', quality=86, method=6)
for i, s in enumerate([s for s in slots if 'same' not in s]):
    q = np.unique(tv[tk == 99 + 32 * i]); U = lm[q]; c = U.mean(0); pts = np.array([c + (p - c) * f for p in U for f in (0, .25, .5, .75)])
    for n in maps: s[n] = [round(min(1.5, float(x)), 4) for x in (sample(maps[n], pts).mean(0) * scale[n])]
for s in slots:
    if 'same' in s: j = s.pop('same'); s['day'], s['lamp'] = slots[j]['day'], slots[j]['lamp']
tv = tv[~probe]; use = np.unique(tv); P = co[vi][:, [0, 2, 1]] * [1, 1, -1]; N = cn[:, [0, 2, 1]] * [1, 1, -1]; key = np.concatenate([np.round(P * 4000), np.round(N * 60), np.round(lm * 8191), np.round(st * 200), lk[:, None]], 1)[use]; _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); v = use[first]; mp = np.zeros(nl, 'u4'); mp[use] = inv.ravel(); I = mp[tv]
# in the order the triangles use them, which squashes better
order = np.full(len(v), -1, 'i8'); seen = I.ravel(); _, f0 = np.unique(seen, return_index=True); o2 = seen[np.sort(f0)]; order[o2] = np.arange(len(o2)); I = order[I].astype('u4'); v = v[o2]
P, N, L, S, KK = P[v], N[v], lm[v], st[v], lk[v]; mn, mx = P.min(0), P.max(0); nv = len(v); pad = lambda b: b + b' ' * (-len(b) % 4); STEPS = 8191
zig = lambda a: np.where(a >= 0, a * 2, -a * 2 - 1)
def two(a): a = a.astype('i8') & 65535; d = np.diff(a, prepend=0); d = (d + 32768) % 65536 - 32768; z = (zig(d) & 65535).astype('u2'); return (z & 255).astype('u1').tobytes() + (z >> 8).astype('u1').tobytes()
q = np.round((P - mn) / (mx - mn) * STEPS).astype('i8'); hd = {'v': nv, 'i': int(I.size), 'min': [float(x) for x in mn], 'size': [float(x) for x in mx - mn], 'steps': [STEPS] * 3, 'packed': 1}; h = pad(json.dumps(hd).encode()); b = struct.pack('<I', len(h)) + h
for a in (q[:, 0], q[:, 1], q[:, 2], KK, np.round(np.clip(L[:, 0], 0, 1) * 8191), np.round(np.clip(L[:, 1], 0, 1) * 8191), np.round(S[:, 0] * 64), np.round(S[:, 1] * 64)): b += two(a)
for j in range(3): a = np.round(N[:, j] * 127).astype('i8') & 255; b += (np.diff(a, prepend=0) % 256).astype('u1').tobytes()
d = zig(np.diff(I.ravel().astype('i8'), prepend=0)).astype('u4'); b += (d & 255).astype('u1').tobytes() + (d >> 8 & 255).astype('u1').tobytes() + (d >> 16 & 255).astype('u1').tobytes()
open(f'{OUT}/{K}.bin', 'wb').write(gzip.compress(b, 9, mtime=0)); json.dump({'slots': slots, 'lamps': lamps, **extra}, open(f'{OUT}/{K}.json', 'w'), separators=(',', ':')); print('verts', nv, 'tris', len(I), 'kB', os.path.getsize(f'{OUT}/{K}.bin') // 1024)
