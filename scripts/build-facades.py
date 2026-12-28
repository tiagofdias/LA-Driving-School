"""
Bakes one bay of each kind of LA facade in Blender to a tile the city repeats.

    pip install bpy OpenEXR numpy pillow
    KIT=models python scripts/build-facades.py public/textures [tile numbers]

KIT holds these CC0 downloads: from Poly Haven (glTF, 1K) modular_urban_apartments_facade, modular_factory_facade,
rollershutter_door and rollershutter_window_01, each in its own folder, and from ambientCG (1K-JPG, all in one folder
called ambientcg) Facade001, 006, 019A, 021A, 024A and 025A.

facade-color.webp  rgb = surface color with its own soft shadows (behind glass: the lit room), a = glass
facade-shape.webp  rg = normal, b = roughness, a = how much of the building's paint color to take
       a = 0.5 marks window frames that take the building's trim color
Both hold 6 x 4 tiles. How much wall a tile covers is in SIZE, shop fronts are 5 m x 4.2 m.
The first eight tiles also leave their shape in FACADE_CACHE/facades/relief-N.bin for build-relief.mjs.
"""
import math, os, random, sys, tempfile
import bpy, numpy as np, OpenEXR
from PIL import Image

OUT, ONLY = sys.argv[1], [int(v) for v in sys.argv[2:]]
KIT = os.environ.get('KIT', 'models')
PX, TMP = 512, tempfile.mkdtemp()
WALL, TRIM, GLASS, ROOM, METAL, FRAMES = 1, 2, 3, 4, 5, 6
ROUGH = {0: .9, WALL: .88, TRIM: .7, GLASS: .06, ROOM: .06, METAL: .45, FRAMES: .5}

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = 32; s.cycles.use_denoising = True; s.cycles.max_bounces = 5
    s.render.resolution_x = s.render.resolution_y = PX; s.render.film_transparent = False
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.media_type = 'MULTI_LAYER_IMAGE'; s.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; s.render.image_settings.color_depth = '32'
    v = s.view_layers[0]
    v.use_pass_diffuse_color = v.use_pass_normal = v.use_pass_material_index = v.use_pass_ambient_occlusion = True
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.75, .82, .95, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .9
    w.light_settings.distance = .9
    return s

mats = {}
def mat(name, color, index, noise=0.0, scale=3.0, streak=0.0, brick=None, glow=0.0):
    if name in mats: return mats[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; m.pass_index = index
    nt = m.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .85; b.inputs['Specular IOR Level'].default_value = .1
    color = tuple(color) + (1,)
    if glow:
        b.inputs['Emission Color'].default_value = color; b.inputs['Emission Strength'].default_value = glow
    if brick or noise or streak:
        co = nt.nodes.new('ShaderNodeNewGeometry')
        base = None
        if brick:
            sep = nt.nodes.new('ShaderNodeSeparateXYZ'); com = nt.nodes.new('ShaderNodeCombineXYZ')
            nt.links.new(co.outputs['Position'], sep.inputs[0]); nt.links.new(sep.outputs['X'], com.inputs['X']); nt.links.new(sep.outputs['Z'], com.inputs['Y'])
            t = nt.nodes.new('ShaderNodeTexBrick'); nt.links.new(com.outputs[0], t.inputs['Vector'])
            t.inputs['Color1'].default_value = color; t.inputs['Color2'].default_value = tuple(c * .72 for c in color[:3]) + (1,); t.inputs['Mortar'].default_value = brick + (1,)
            t.inputs['Scale'].default_value = 1; t.inputs['Brick Width'].default_value = .25; t.inputs['Row Height'].default_value = 3.3 / 44; t.inputs['Mortar Size'].default_value = .007
            base = t.outputs['Color']
            bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Distance'].default_value = .012; bump.inputs['Strength'].default_value = 1; bump.invert = True
            nt.links.new(t.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs[0], b.inputs['Normal'])
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8; n.inputs['Roughness'].default_value = .65
        mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .16 if streak else 1)
        nt.links.new(co.outputs['Position'], mp.inputs[0]); nt.links.new(mp.outputs[0], n.inputs['Vector'])
        r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = .3; r.inputs[2].default_value = .72; k = noise + streak
        r.inputs[3].default_value = 1 - k; r.inputs[4].default_value = 1 + k * .25
        nt.links.new(n.outputs[0], r.inputs[0])
        mul = nt.nodes.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
        if base: nt.links.new(base, mul.inputs[6])
        else: mul.inputs[6].default_value = color
        nt.links.new(r.outputs[0], mul.inputs[7]); nt.links.new(mul.outputs[2], b.inputs['Base Color'])
        if not brick:
            f = nt.nodes.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 55; f.inputs['Detail'].default_value = 3
            nt.links.new(co.outputs['Position'], f.inputs['Vector'])
            bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Distance'].default_value = .006; bump.inputs['Strength'].default_value = .5
            nt.links.new(f.outputs[0], bump.inputs['Height']); nt.links.new(bump.outputs[0], b.inputs['Normal'])
    else: b.inputs['Base Color'].default_value = color
    mats[name] = m; return m

copies = []
def box(x0, x1, z0, z1, front, back, m, bevel=.012):
    """x and z across the wall, `front`/`back` are distances out of the wall (positive = towards the street)."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, -(front + back) / 2, (z0 + z1) / 2))
    o = bpy.context.object; o.scale = (abs(x1 - x0), abs(front - back), abs(z1 - z0)); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(m)
    if bevel and min(abs(x1 - x0), abs(z1 - z0)) > bevel * 3:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2
    return o
def hole_wall(W, H, holes, m, depth=.35):
    """A wall with openings, built from the strips around them."""
    xs = sorted({0, W, *[v for h in holes for v in h[:2]]}); zs = sorted({0, H, *[v for h in holes for v in h[2:]]})
    for a, b in zip(xs, xs[1:]):
        for c, d in zip(zs, zs[1:]):
            if not any(h[0] <= a and b <= h[1] and h[2] <= c and d <= h[3] for h in holes): box(a, b, c, d, 0, -depth, m, 0)
def cyl(x, z, y, r, h, m, axis='Z'):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(x, -y, z), rotation=(0, math.pi / 2, 0) if axis == 'X' else (math.pi / 2, 0, 0) if axis == 'Y' else (0, 0, 0), vertices=20)
    bpy.context.object.data.materials.append(m)
    if axis != 'X': bpy.ops.object.shade_smooth()
def ball(x, z, y, r, m, sz=1):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, -y, z), segments=16, ring_count=10); o = bpy.context.object; o.scale.z = sz; o.data.materials.append(m); bpy.ops.object.shade_smooth()

FRAME = lambda dark=True: mat('frame' + str(dark), (.03, .032, .036) if dark else (.72, .72, .7), TRIM)
def glass(x0, x1, z0, z1, depth): 
    o = box(x0, x1, z0, z1, -depth, -depth - .01, mat('glass', (.02, .025, .03), GLASS), 0); o['glass'] = 1
def room(x0, x1, z0, z1, depth, rnd, deep=2.6, curtain=True):
    """What you see through an upstairs window."""
    d = depth + .06
    dark = mat('roomwall%d' % rnd.randint(0, 3), rnd.choice([(.3, .26, .2), (.2, .22, .25), (.33, .3, .27)]), ROOM)
    box(x0 - .6, x1 + .6, z0 - .8, z1 + .3, -d - deep, -d - deep - .05, dark, 0)
    box(x0 - .6, x1 + .6, z1 + .2, z1 + .3, -d, -d - deep, dark, 0); box(x0 - .6, x1 + .6, z0 - .8, z0 - .7, -d, -d - deep, mat('floor', (.12, .08, .05), ROOM), 0)
    for a, b in ((x0 - .6, x0 - .5), (x1 + .5, x1 + .6)): box(a, b, z0 - .8, z1 + .3, -d, -d - deep, dark, 0)
    box((x0 + x1) / 2 - .35, (x0 + x1) / 2 + .35, z1 + .12, z1 + .16, -d - .7, -d - 1.4, mat('ceiling', (1, .82, .6), ROOM, glow=9), 0)
    box(x0 + rnd.uniform(-.2, .4), x0 + rnd.uniform(.5, .9), z0 + .35, z0 + 1, -d - deep, -d - deep + .03, mat('art%d' % rnd.randint(0, 2), rnd.choice([(.5, .2, .12), (.12, .25, .35), (.6, .5, .3)]), ROOM), 0)
    if curtain:
        k = rnd.random(); cloth = mat('cloth%d' % rnd.randint(0, 2), rnd.choice([(.72, .68, .6), (.5, .47, .43), (.65, .62, .6)]), ROOM); w = x1 - x0
        if k < .45:
            for i in range(9):
                for s in (0, 1): cyl((x0 + .02 + i * w * .03) if s == 0 else (x1 - .02 - i * w * .03), (z0 + z1) / 2, -d - .1 - .02 * (i % 2), .035, z1 - z0 + .1, cloth)
        elif k < .85:
            drop = z1 - (z1 - z0) * rnd.uniform(.25, .75)
            z = z1
            while z > drop: box(x0, x1, z - .035, z - .004, -d - .05, -d - .08, cloth, 0); z -= .05
def window(x0, x1, z0, z1, rnd, depth=.16, dark=False, bars=(1, 1), sill=True, frame=.055, curtain=True):
    f = FRAME(dark)
    box(x0, x0 + frame, z0, z1, -depth + .05, -depth - .04, f, .006); box(x1 - frame, x1, z0, z1, -depth + .05, -depth - .04, f, .006)
    box(x0, x1, z0, z0 + frame, -depth + .05, -depth - .04, f, .006); box(x0, x1, z1 - frame, z1, -depth + .05, -depth - .04, f, .006)
    for i in range(1, bars[0] + 1): x = x0 + (x1 - x0) * i / (bars[0] + 1); box(x - .02, x + .02, z0, z1, -depth + .03, -depth - .02, f, .004)
    for i in range(1, bars[1] + 1): z = z0 + (z1 - z0) * i / (bars[1] + 1); box(x0, x1, z - .025, z + .025, -depth + .04, -depth - .02, f, .004)
    if sill: box(x0 - .08, x1 + .08, z0 - .09, z0, .07, -.1, mat('stone', (.62, .6, .56), TRIM, .25, 5))
    glass(x0 + .01, x1 - .01, z0 + .01, z1 - .01, depth)
    room(x0, x1, z0, z1, depth, rnd, curtain=curtain)


def picture(path, grey=0):
    """A texture of a kit. `grey` takes its color out and sets how bright it is on average, so a building can add its own."""
    if not grey: return path
    out = os.path.join(TMP, os.path.basename(path) + '.png')
    if not os.path.exists(out):
        a = np.asarray(Image.open(path).convert('L')).astype(float); Image.fromarray(np.clip(a * grey / a.mean(), 0, 255).astype(np.uint8)).convert('RGB').save(out)
    return out
def kitwall(kit, tex, grey=0):
    """A wall of a kit, 3 m to the texture, for shapes that are not in the kit."""
    if tex in mats: return mats[tex]
    m = bpy.data.materials.new(tex); m.use_nodes = True; m.pass_index = WALL; nt = m.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .85
    co, sep, com = nt.nodes.new('ShaderNodeNewGeometry'), nt.nodes.new('ShaderNodeSeparateXYZ'), nt.nodes.new('ShaderNodeCombineXYZ')
    nt.links.new(co.outputs['Position'], sep.inputs[0])
    for a, c in ((0, 0), (2, 1)):
        d = nt.nodes.new('ShaderNodeMath'); d.operation = 'DIVIDE'; d.inputs[1].default_value = 3; nt.links.new(sep.outputs[a], d.inputs[0]); nt.links.new(d.outputs[0], com.inputs[c])
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(picture(os.path.join(KIT, kit, 'textures', f'{tex}_diff_1k.jpg'), grey)); nt.links.new(com.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], b.inputs['Base Color'])
    n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.join(KIT, kit, 'textures', f'{tex}_nor_gl_1k.jpg')); n.image.colorspace_settings.name = 'Non-Color'; nt.links.new(com.outputs[0], n.inputs[0])
    # Not every wall has the direction of its texture, so the picture goes in as height
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Distance'].default_value = .02; bump.inputs['Strength'].default_value = .8; nt.links.new(t.outputs[0], bump.inputs['Height']); nt.links.new(bump.outputs[0], b.inputs['Normal'])
    mats[tex] = m; return m
APART, FACTORY = 'modular_urban_apartments_facade', 'modular_factory_facade'
stucco = lambda: kitwall(APART, APART + '_plaster', 222)
brickwall = lambda: kitwall(FACTORY, FACTORY + '_brick')

def kit(name, parts, dx=0, dz=0, scale=1, out=0):
    """Puts parts of a Poly Haven kit into the tile."""
    s = bpy.context.scene; had = set(s.objects); known = set(bpy.data.materials)
    bpy.ops.import_scene.gltf(filepath=os.path.join(KIT, name, name + '_1k.gltf'))
    for o in [o for o in s.objects if o not in had]:
        if o.name.split('.')[0] not in parts: bpy.data.objects.remove(o); continue
        o.location = (dx, -out, dz); o.rotation_mode = 'XYZ'; o.scale = (scale,) * 3
        bpy.context.view_layer.update()
    for m in [m for m in bpy.data.materials if m not in known]:
        n = m.name
        if 'glass' in n:
            m.pass_index = GLASS; m.node_tree.nodes.clear(); a, b = m.node_tree.nodes.new('ShaderNodeOutputMaterial'), m.node_tree.nodes.new('ShaderNodeBsdfDiffuse'); m.node_tree.links.new(b.outputs[0], a.inputs[0])
        else:
            grey = 222 if 'plaster' in n else 188 if 'objects' in n or 'apartments_facade_trim' in n else 0
            m.pass_index = WALL if 'plaster' in n or n.split('.')[0].endswith('brick') else FRAMES if 'apartments' in n else METAL if 'shutter' in n or 'garage' in n or 'windows' in n else TRIM
            for t in m.node_tree.nodes:
                if grey and t.type == 'TEX_IMAGE' and '_diff_' in t.image.filepath: t.image = bpy.data.images.load(picture(bpy.path.abspath(t.image.filepath), grey))
    for o in [o for o in s.objects if o not in had]:
        if any(m and m.pass_index == GLASS for m in o.data.materials):
            # Glass has to go away on its own, to look into the room
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
    for o in s.objects:
        if o not in had and o.data.materials[0].pass_index == GLASS: o['glass'] = 1
def bay(name, part, rooms, r):
    kit(name, ('wall_' + part, part), dx=3)
    for a in rooms: room(*a, .24, r)
def t_wide(r): bay(APART, 'window_centered_large_02', [(.6, 2.4, .4, 2.15)], r)
def t_pair(r): bay(APART, 'window_centered_double_02', [(.35, 1.15, .4, 2.15), (1.85, 2.65, .4, 2.15)], r)
def t_long(r): bay(APART, 'window_centered_double_01', [(.35, 1.15, .4, 2.15), (1.85, 2.65, .4, 2.15)], r)
def t_arch(r): bay(FACTORY, 'window_centered_large_02', [(.45, 2.55, .5, 2.1)], r)
def t_loft(r): bay(FACTORY, 'window_tall_large_03', [(.5, 2.5, .75, 3)], r)
def t_slim(r): bay(FACTORY, 'window_centered_double_01', [(.35, 1.2, .6, 2.3), (1.8, 2.65, .6, 2.3)], r)
def t_blank(r): kit(APART, ('wall_standard_standard_01',), dx=3)
def t_blankbrick(r): kit(FACTORY, ('wall_standard_standard_01',), dx=3)

W, H = 4.0, 3.3
def t_deco(r):
    s = stucco(); h = [(.75, 1.95, .8, 2.75), (2.05, 3.25, .8, 2.75)]; hole_wall(W, H, h, s, .4)
    for a in h: window(*a, r, depth=.24, dark=True, bars=(1, 2), sill=False)
    for x in (.12, .28, .44, W - .44, W - .28, W - .12): box(x - .06, x + .06, 0, H, .11 - abs(x - (.28 if x < 2 else W - .28)) * .25, -.05, s, .02)
    for i in range(12): z = .1 + i * .045; box(.75, 3.25, z, z + .022, .05, -.05, s, .006)
    for i in range(5): cyl(1 + i * .5, 2.98, .03, .12 , .05, s, 'Y')
def t_spanish(r):
    s = stucco(); h = [(.6, 1.55, .8, 2.4), (2.45, 3.4, .8, 2.4)]; hole_wall(W, H, [(a, b, c, d + (b - a) / 2) for a, b, c, d in h], s)
    for a, b, c, d in h:
        R = (b - a) / 2; mx = (a + b) / 2
        for i in range(24):
            t0, t1 = math.pi * i / 24, math.pi * (i + 1) / 24; x = mx + math.cos((t0 + t1) / 2) * R
            box(mx + math.cos(t1) * R, mx + math.cos(t0) * R, d + math.sin((t0 + t1) / 2) * R, d + R, 0, -.35, s, 0)
            k = bpy.data.objects.new
            box(x - .05, x + .05, d + math.sin((t0 + t1) / 2) * R - .0, d + math.sin((t0 + t1) / 2) * R + .1, .04, -.1, mat('terracotta', (.5, .2, .11), TRIM, .2, 6), .01)
        window(a, b, c, d + R, r, depth=.24, dark=True, bars=(1, 3), sill=False)
        box(a - .12, b + .12, c - .1, c, .1, -.1, mat('terracotta', (0, 0, 0), TRIM))
        for sgn, e in ((-1, a), (1, b)):
            x0, x1 = (e - .5, e - .04) if sgn < 0 else (e + .04, e + .5)
            sh = mat('shutter', (.07, .16, .15), TRIM, .2, 5); box(x0, x1, c, d + .2, .04, 0, sh)
            for i in range(22): z = c + .06 + i * .075; box(x0 + .05, x1 - .05, z, z + .045, .055, .03, sh, .004)

# Shop fronts
SW, SH = 5.0, 4.2
def shop(base, frame, bulk, door=True, head=2.9, body=None):
    m = body or stucco(); hole_wall(SW, SH, [(.3, SW - .3, 0, head)], m)
    f = mat('shopframe' + str(frame), frame, METAL); b = mat('bulk' + str(bulk), bulk, TRIM, .2, 6)
    D = 3.6 if door else SW - .3
    box(.3, D, 0, .5, -.06, -.3, b); 
    if door:
        glass(D + .07, SW - .37, .12, 2.25, .24); box(D, SW - .3, 2.27, 2.35, -.12, -.3, f, .008); box(D, SW - .3, 0, .12, -.18, -.3, f, .008); box(D + .02, D + .09, 0, 2.3, -.18, -.3, f, .008); box(SW - .39, SW - .3, 0, 2.3, -.18, -.3, f, .008)
        box(D + .14, D + .17, .85, 1.35, -.1, -.13, mat('handle', (.6, .6, .6), METAL), 0); glass(D + .02, SW - .32, 2.35, head, .14)
    n = 2 if door else 3
    for i in range(n + 1): x = .3 + (D - .3) * i / n; box(x - .035, x + .035, .5, head, -.06, -.2, f, .008)
    box(.3, D, .5, .56, -.06, -.2, f, .008); box(.3, SW - .3, head - .06, head, -.04, -.3, f, .008)
    glass(.33, D - .03, .55, head - .05, .14)
    # sign band and moulding
    box(.15, SW - .15, head + .12, 3.75, .06, -.02, mat('band' + str(base), base, TRIM, .12, 5), .015); box(0, SW, 3.88, 4.02, .12, -.05, m, .02); box(0, SW, 4.02, 4.1, .18, -.05, m, .02)
def inside(floor=(.35, .24, .15), wall=(.6, .56, .5), power=55, tint=(1, .84, .64), deep=5):
    w = mat('iw' + str(wall), wall, ROOM); box(0, SW, 0, 3.3, -deep, -deep - .05, w, 0); box(-.05, 0.02, 0, 3.3, -.3, -deep, w, 0); box(SW - .02, SW + .05, 0, 3.3, -.3, -deep, w, 0)
    box(0, SW, -.05, .02, -.3, -deep, mat('if' + str(floor), floor, ROOM, .15, 4), 0); box(0, SW, 3.25, 3.3, -.3, -deep, mat('ic', (.55, .54, .52), ROOM), 0)
    for x in (1.2, 2.6, 4): 
        for y in (1.2, 3): box(x - .3, x + .3, 3.2, 3.24, -y, -y - .12, mat('tube' + str(tint), tint, ROOM, glow=power * .22), 0)
def s_cafe(r):
    shop((.05, .13, .1), (.03, .03, .032), (.05, .13, .1)); inside()
    wood = mat('wood', (.28, .14, .06), ROOM, .3, 8); box(.5, 3.4, 0, 1.05, -3.2, -3.8, wood); box(.45, 3.45, 1.05, 1.1, -3.1, -3.85, mat('top', (.7, .68, .64), ROOM))
    for z in (1.7, 2.1, 2.5):
        box(.6, 4.4, z, z + .04, -4.6, -4.95, wood, 0)
        for i in range(24): x = .7 + i * .155; cyl(x, z + .13, -4.75, .04 + .015 * r.random(), .16 + .08 * r.random(), mat('jar%d' % (i % 5), [(.6, .2, .1), (.75, .65, .4), (.1, .3, .25), (.8, .8, .75), (.3, .15, .08)][i % 5], ROOM))
    for x in (.95, 2.3):
        cyl(x, .74, -1.2, .33, .04, wood); cyl(x, .37, -1.2, .03, .74, FRAME()); 
        for s in (-.5, .5): box(x + s - .18, x + s + .18, .43, .47, -1.05, -1.4, wood); box(x + s * 1.3 - .02, x + s * 1.3 + .02, .45, .9, -1.05, -1.4, wood); box(x + s - .15, x + s - .12, 0, .43, -1.1, -1.15, FRAME(), 0); box(x + s + .12, x + s + .15, 0, .43, -1.1, -1.15, FRAME(), 0)
        cyl(x + .1, .8, -1.15, .035, .08, mat('cup', (.85, .84, .8), ROOM))
        cyl(x, 2.75, -1.2, .015, 1, FRAME()); ball(x, 2.2, -1.2, .13, mat('bulb', (1, .7, .35), ROOM, glow=9))
def figure(x, y, top, legs):
    skin = mat('mannequin', (.78, .75, .7), ROOM); ball(x, 1.78, y, .1, skin, 1.25); cyl(x, 1.62, y, .045, .15, skin); ball(x, 1.32, y, .2, top, 1.5); ball(x, .98, y, .17, legs, 1.1)
    for s in (-1, 1): cyl(x + s * .09, .52, y, .075, .95, legs); cyl(x + s * .25, 1.2, y, .05, .62, top)
def s_clothes(r):
    shop((.03, .03, .035), (.55, .5, .4), (.03, .03, .035)); inside((.6, .58, .55), (.75, .72, .68), 60, (1, .93, .82))
    for i, x in enumerate((.85, 1.5, 2.5, 3.15)): figure(x, -.95 - .25 * (i % 2), mat('top%d' % i, [(.6, .08, .07), (.75, .7, .6), (.06, .13, .3), (.75, .5, .08)][i], ROOM), mat('leg%d' % i, [(.05, .06, .1), (.1, .2, .35), (.6, .55, .45), (.04, .04, .04)][i], ROOM))
    box(.35, 3.55, .5, .56, -.3, -1.7, mat('plinth', (.8, .78, .74), ROOM))
    for x0 in (.5, 2.4):
        cyl(x0 + .8, 1.75, -3.8, .02, 1.6, mat('rail', (.5, .5, .5), ROOM), 'X')
        for i in range(26): box(x0 + .05 + i * .06, x0 + .09 + i * .06, .95, 1.7, -3.6, -4.05, mat('c%d' % (i * 7 % 6), [(.5, .1, .1), (.1, .15, .35), (.7, .65, .55), (.08, .08, .08), (.2, .35, .25), (.6, .4, .15)][i * 7 % 6], ROOM), 0)
def s_market(r):
    shop((.62, .09, .06), (.6, .6, .6), (.35, .35, .34)); inside((.55, .55, .52), (.7, .7, .68), 75, (.92, .97, 1))
    for y in (1.6, 3.0, 4.6):
        for k in range(5):
            z = .55 + k * .42; box(.4, 4.6 if y > 4 else 3.4, z, z + .03, -y, -y - .35, mat('shelf', (.6, .6, .6), ROOM), 0)
            x = .45
            while x < (4.5 if y > 4 else 3.3): 
                w = r.uniform(.07, .16); h = r.uniform(.16, .33); c = r.choice([(.7, .08, .06), (.85, .6, .05), (.05, .3, .12), (.05, .15, .5), (.8, .78, .7), (.65, .25, .05), (.35, .05, .3)]); box(x, x + w * .9, z + .03, z + .03 + h, -y - .03, -y - .3, mat('p%.2f%.2f%.2f' % c, c, ROOM), 0); x += w
    for i in range(7): c = [(.8, .1, .1), (.95, .75, .1), (.1, .4, .7)][i % 3]; box(.5 + (i % 4) * .75, 1.1 + (i % 4) * .75, .75 + (i // 4) * 1.15, 1.35 + (i // 4) * 1.15, -.155, -.16, mat('poster%d' % (i % 3), c, ROOM), 0)
def s_shutter(r):
    hole_wall(SW, SH, [(.3, 2.9, 0, 2.55), (3.35, 4.7, 0, 2.55)], brickwall())
    dark = mat('behind', (.05, .05, .055), TRIM); box(.2, 4.8, 0, 2.7, -.25, -.3, dark, 0); box(.3, 2.9, 0, .32, -.02, -.2, mat('stone', (.42, .4, .37), TRIM, .25, 5))
    kit('rollershutter_window_01', ('rollershutter_window_01_graffiti',), dx=1.6, dz=.3, scale=1.24, out=-.22); kit('rollershutter_door', ('rollershutter_door',), dx=4.03, scale=1.25 * 2.55 / 3, out=-.2)
    box(4.6, 4.72, 1.3, 1.5, .06, 0, mat('bell', (.2, .2, .2), TRIM)); box(3.8, 4.25, 2.8, 2.95, .2, 0, mat('lampbox', (.9, .7, .4), ROOM, glow=2)); box(0, SW, 3.9, 4.1, .1, -.05, mat('stone', (0, 0, 0), TRIM), .02)
def s_garage(r):
    hole_wall(SW, SH, [(.62, 4.38, 0, 3.1)], brickwall()); kit(FACTORY, ('door_garage_centered_01',), dx=5.89, scale=1.13)
    st = mat('stone', (.42, .4, .37), TRIM, .25, 5); box(.4, 4.6, 3.1, 3.32, .06, -.1, st, .02); box(0, SW, 3.9, 4.1, .1, -.05, st, .02)
    for x in (.45, 4.55): cyl(x, .5, .12, .08, 1, mat('guard', (.75, .5, .03), TRIM, .3, 6))
    box(2.2, 2.8, 3.45, 3.58, .25, 0, mat('lampbox', (.9, .7, .4), ROOM, glow=2))
def s_lobby(r):
    s = stucco(); hole_wall(SW, SH, [(1.45, 3.55, 0, 2.9), (.25, 1.05, 1, 2.5), (3.95, 4.75, 1, 2.5)], s); inside((.6, .58, .55), (.55, .42, .3), 45)
    f = mat('brass', (.5, .36, .15), METAL)
    for x0, x1 in ((1.5, 2.48), (2.52, 3.5)):
        box(x0, x0 + .08, 0, 2.35, -.15, -.25, f, .008); box(x1 - .08, x1, 0, 2.35, -.15, -.25, f, .008); box(x0, x1, 0, .14, -.15, -.25, f, .008); box(x0, x1, 2.27, 2.37, -.15, -.25, f, .008); glass(x0 + .08, x1 - .08, .14, 2.27, .2)
    glass(1.5, 3.5, 2.37, 2.88, .2); box(1.2, 3.8, 2.9, 3.08, .9, -.05, mat('canopy', (.05, .06, .07), METAL)); 
    for a in ((.25, 1.05, 1, 2.5), (3.95, 4.75, 1, 2.5)): window(*a, r, dark=True)
    for x in (1.28, 3.72): box(x - .05, x + .05, 1.9, 2.2, .12, 0, mat('sconce', (1, .75, .45), ROOM, glow=3))
    box(0, SW, 0, .35, .04, -.05, mat('stone', (.62, .6, .56), TRIM, .25, 5)); box(0, SW, 3.8, 4.0, .1, -.05, s, .02)
    for z in (.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8, 3.15, 3.5): box(0, SW, z, z + .02, -.012, -.02, s, 0)
def s_diner(r):
    tile = mat('tile', (.07, .25, .28), TRIM, .1, 6, 0, (.6, .6, .58)); shop((.75, .72, .62), (.62, .62, .62), (.5, .07, .06), True, 2.8, tile); inside((.1, .1, .1), (.72, .32, .2), 60)
    red = mat('booth', (.55, .05, .05), ROOM); 
    for x in (.5, 1.65, 2.8): box(x, x + .22, 0, 1.15, -.7, -2, red, .04); box(x + .22, x + .5, .3, .5, -.7, -2, red, .04)
    for x in (1.05, 2.2): box(x, x + .5, .72, .77, -.7, -1.9, mat('top', (.7, .68, .64), ROOM)); cyl(x + .25, .85, -1, .03, .15, red)
    box(.4, 4.5, 0, 1.05, -3.9, -4.4, mat('steel', (.6, .6, .6), ROOM)); box(1, 4, 1.8, 2.5, -4.9, -4.95, mat('menu', (.9, .8, .5), ROOM, glow=1.6), 0)
    for i in range(6): cyl(.8 + i * .6, .7, -3.6, .16, .08, red); cyl(.8 + i * .6, .35, -3.6, .03, .7, mat('steel', (0, 0, 0), ROOM))

TILES = [t_wide, t_pair, t_long, t_arch, t_loft, t_slim, t_spanish, t_deco, t_blank, t_blankbrick, 'Facade001', 'Facade006', 'Facade019A', 'Facade021A', 'Facade025A', 'Facade024A',
         s_cafe, s_clothes, s_market, s_diner, s_lobby, s_shutter, s_garage, s_garage]
SIZE = lambda i: (3, 3) if i < 6 or i in (8, 9) else (4, 3.3) if i < 8 else (SW, SH)

def photo(i, name):
    """Towers are photographs of real ones. Their glass is where the picture calls the surface a metal."""
    def get(kind):
        im = Image.open(os.path.join(KIT, 'ambientcg', f'{name}_1K-JPG_{kind}.jpg')).convert('RGB').resize((PX, PX), Image.LANCZOS); return np.asarray(im).astype(float) / 255
    color, normal, rough, metal = get('Color'), get('NormalGL'), get('Roughness')[..., :1], get('Metalness')[..., :1]
    pane = np.clip((metal - .35) / .3, 0, 1)
    if name == 'Facade024A': color = np.where(pane > .5, color, color * 2.4)
    wall = (1 - pane) * (1 if name in ('Facade024A', 'Facade006') else 0)
    A = np.concatenate([np.clip(color, 0, 1), pane], -1); B = np.concatenate([normal[..., :2], rough, wall], -1)
    for k, m in (('a', A), ('b', B)): Image.fromarray((np.clip(m, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(CACHE, f'{k}{i}.png'))
    print('tile', i, name, flush=True)

def relief(i, objs):
    """The shape of the bay without its rooms, as loose triangles: x across, y up, z out of the wall."""
    out = []
    for o in objs:
        if o.type != 'MESH' or (o.data.materials[0] and o.data.materials[0].pass_index == ROOM): continue
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m = e.to_mesh(); m.calc_loop_triangles()
        v = np.empty(len(m.vertices) * 3, 'f'); m.vertices.foreach_get('co', v); v = v.reshape(-1, 3) @ np.array(o.matrix_world)[:3, :3].T + np.array(o.matrix_world)[:3, 3]
        t = np.empty(len(m.loop_triangles) * 3, 'i'); m.loop_triangles.foreach_get('vertices', t); v = v[t].reshape(-1, 3, 3)
        out.append(np.stack([v[..., 0], v[..., 2], -v[..., 1]], -1)); e.to_mesh_clear()
    np.concatenate(out).astype('<f4').tofile(os.path.join(CACHE, f'relief-{i}.bin'))

def passes(path):
    out = {}
    for part in OpenEXR.File(path).parts:
        for k, c in part.channels.items(): out[f'{part.name()}.{k}'] = c.pixels
    def get(*names):
        for k in out:
            if any(n in k for n in names): return out[k]
        raise KeyError(names, list(out))
    return get

def bake(i):
    global mats; mats = {}
    if isinstance(TILES[i], str): return photo(i, TILES[i])
    s = reset(); r = random.Random(40 + i); up = i < 10; w, h = SIZE(i)
    TILES[i](r)
    objs = [o for o in s.objects]
    if i < 8: relief(i, objs)
    c = bpy.data.collections.new('tile'); 
    for o in objs: c.objects.link(o); s.collection.objects.unlink(o)
    s.collection.children.link(c)
    for dx in (-1, 0, 1):
        for dz in ((-1, 0, 1) if up else (0,)):
            if dx or dz:
                e = bpy.data.objects.new('i', None); e.instance_type = 'COLLECTION'; e.instance_collection = c; e.location = (dx * w, 0, dz * h); s.collection.objects.link(e)
    if not up: bpy.ops.mesh.primitive_plane_add(size=40, location=(0, -20, 0)); bpy.context.object.data.materials.append(mat('street', (.3, .3, .3), 0))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(cam); s.camera = cam
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = w; cam.location = (w / 2, -20, h / 2); cam.rotation_euler = (math.pi / 2, 0, 0)
    s.render.pixel_aspect_x = w / h; s.render.pixel_aspect_y = 1; cam.data.sensor_fit = 'HORIZONTAL'
    def shot(name):
        s.render.filepath = os.path.join(TMP, name); bpy.ops.render.render(write_still=True); return passes(os.path.join(TMP, name + '.exr'))
    solid = shot(f't{i}')
    for o in objs:
        if o.get('glass'): o.hide_render = True
    s.cycles.samples = 64
    openp = shot(f'o{i}')
    idx = np.rint(np.asarray(solid('Material Index', 'IndexMA'))).reshape(PX, PX).astype(int)
    color = np.asarray(solid('Diffuse Color', 'DiffCol'))[..., :3]; ao = np.asarray(solid('Ambient Occlusion', '.AO'))[..., :1]
    nor = np.stack([np.asarray(solid(f'Normal.{k}')) for k in 'XYZ'], -1); beauty = np.asarray(openp('Combined'))[..., :3]
    g = (idx == GLASS); lit = idx == ROOM
    rgb = color * (.32 + .68 * np.clip(ao, 0, 1))
    rgb = np.where((g | lit)[..., None], beauty * (.8 if up else .75), rgb)
    a = np.where(g, 1.0, np.where(lit, .5, 0.0))
    srgb = np.where(rgb <= .0031308, rgb * 12.92, 1.055 * np.clip(rgb, 1e-6, None) ** (1 / 2.4) - .055)
    rough = np.vectorize(lambda v: ROUGH.get(v, .8))(idx); n = np.stack([nor[..., 0], nor[..., 2]], -1); n[g] = 0
    tint = np.where(idx == WALL, 1.0, np.where(idx == FRAMES, .5, 0.0))
    A = np.concatenate([np.clip(srgb, 0, 1), a[..., None]], -1); B = np.concatenate([n * .5 + .5, rough[..., None], tint[..., None]], -1)
    for k, m in (('a', A), ('b', np.clip(B, 0, 1))): Image.fromarray((m * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(CACHE, f'{k}{i}.png'))
    print('tile', i, TILES[i].__name__, flush=True)

CACHE = os.path.join(os.environ.get('FACADE_CACHE', tempfile.gettempdir()), 'facades'); os.makedirs(CACHE, exist_ok=True)
for i in ONLY or range(24): bake(i)
if all(os.path.exists(os.path.join(CACHE, f'a{i}.png')) for i in range(24)):
    os.makedirs(OUT, exist_ok=True)
    for k, name, q in (('a', 'color', 84), ('b', 'shape', 90)):
        sheet = Image.new('RGBA', (PX * 6, PX * 4))
        for i in range(24): sheet.paste(Image.open(os.path.join(CACHE, f'{k}{i}.png')), ((i % 6) * PX, (i // 6) * PX))
        sheet.save(os.path.join(OUT, f'facade-{name}.webp'), quality=q, method=6, exact=True)
        # The small one is there first. Every tile shrinks on its own, and so does every channel, because a is not opacity
        cut = np.asarray(sheet.convert('RGBA')); small = np.zeros((1024, 1536, 4), np.uint8)
        for r in range(4):
            for c in range(6):
                for ch in range(4): small[r*256:r*256+256, c*256:c*256+256, ch] = np.asarray(Image.fromarray(cut[r*PX:r*PX+PX, c*PX:c*PX+PX, ch]).resize((256, 256), Image.BOX))
        Image.fromarray(small, 'RGBA').save(os.path.join(OUT, f'facade-{name}-small.webp'), quality=75, method=6, exact=True, alpha_quality=75)
        print(name, os.path.getsize(os.path.join(OUT, f'facade-{name}.webp')) // 1000, 'kB')
