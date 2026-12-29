"""
Bakes one bay of each kind of LA facade in Blender to a tile the city repeats, and cuts the rooms behind the windows out of panoramas.

    pip install bpy OpenEXR numpy pillow
    KIT=models ROOMS=panoramas python scripts/build-facades.py public/textures [tile numbers]

KIT holds these CC0 downloads: from Poly Haven (glTF, 1K) modular_urban_apartments_facade, modular_factory_facade,
rollershutter_door and rollershutter_window_01, each in its own folder, and from ambientCG (1K-JPG, all in one folder
called ambientcg) Facade001, 006, 019A, 021A, 024A and 025A.
ROOMS holds the panoramas named in PLACES, from Poly Haven too (HDR, 2K).

facade-color.webp  rgb = surface color with its own soft shadows (behind glass: the blind or curtain), a = glass
facade-shape.webp  rg = normal, b = roughness, a = how much of the building's paint color to take
       0.5 = all of it, 1 = a window frame, which takes the building's trim color
Both hold 6 x 6 tiles. How much wall a tile covers is in SIZE, shop fronts are 5 m x 4.2 m. The last two rows of the
color sheet are rooms, seen straight on. The same places in the shape sheet are empty.
The first eight tiles also leave their shape in FACADE_CACHE/facades/relief-N.bin for build-relief.mjs.
"""
import math, os, random, sys, tempfile
import bpy, numpy as np, OpenEXR
from PIL import Image

OUT, ONLY = sys.argv[1], [int(v) for v in sys.argv[2:]]
KIT, ROOMS = os.environ.get('KIT', 'models'), os.environ.get('ROOMS', 'panoramas')
TILE_COUNT = 36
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
CLOTH = 'blind'
def room(x0, x1, z0, z1, depth, rnd):
    """What can hang behind an upstairs window. The city decides how far down it is, and shows a room below it."""
    d = depth + .05; tone = rnd.uniform(.5, .72); cloth = mat('cloth%.2f' % tone, (tone, tone * .95, tone * .86), ROOM, .12, 3)
    if CLOTH == 'blind':
        z = z1
        while z > z0 - .05:
            o = box(x0, x1, z - .052, z - .006, -d, -d - .012, cloth, 0); z -= .058
        for x in (x0 + (x1 - x0) * .2, x0 + (x1 - x0) * .8): box(x - .008, x + .008, z0, z1, -d + .012, -d, cloth, 0)
        box(x0, x1, z0 - .1, z1, -d - .05, -d - .06, mat('gap', (.12, .11, .1), ROOM), 0)
    else:
        n = int((x1 - x0) / .075)
        for i in range(n + 1): cyl(x0 + (x1 - x0) * i / n + rnd.uniform(-.015, .015), (z0 + z1) / 2, -d - .06 - .03 * (i % 2), rnd.uniform(.035, .055), z1 - z0 + .2, cloth)
def window(x0, x1, z0, z1, rnd, depth=.16, dark=False, bars=(1, 1), sill=True, frame=.055):
    f = FRAME(dark)
    box(x0, x0 + frame, z0, z1, -depth + .05, -depth - .04, f, .006); box(x1 - frame, x1, z0, z1, -depth + .05, -depth - .04, f, .006)
    box(x0, x1, z0, z0 + frame, -depth + .05, -depth - .04, f, .006); box(x0, x1, z1 - frame, z1, -depth + .05, -depth - .04, f, .006)
    for i in range(1, bars[0] + 1): x = x0 + (x1 - x0) * i / (bars[0] + 1); box(x - .02, x + .02, z0, z1, -depth + .03, -depth - .02, f, .004)
    for i in range(1, bars[1] + 1): z = z0 + (z1 - z0) * i / (bars[1] + 1); box(x0, x1, z - .025, z + .025, -depth + .04, -depth - .02, f, .004)
    if sill: box(x0 - .08, x1 + .08, z0 - .09, z0, .07, -.1, mat('stone', (.62, .6, .56), TRIM, .25, 5))
    glass(x0 + .01, x1 - .01, z0 + .01, z1 - .01, depth)
    room(x0, x1, z0, z1, depth, rnd)


def picture(path, grey=0):
    """A texture of a kit. `grey` takes its color out and sets how bright it is on average, so a building can add its own."""
    if not grey: return path
    out = os.path.join(TMP, os.path.basename(path) + '.png')
    if not os.path.exists(out):
        im = np.asarray(Image.open(path).convert('RGB')).astype(float) + 1; a = im.mean(-1, keepdims=True); flat = .62 if 'brick' in path else 1
        a = (a / a.mean()) ** flat
        # Mortar gets as dark as the bricks after a few decades in traffic
        if 'brick' in path: a = np.where(a > 1.02, 1.02 + (a - 1.02) * .3, a)
        c = im / im.mean((0, 1)); c = c / c.mean(-1, keepdims=True); a = a * (1 + (c - 1) * .55) if 'brick' in path else np.repeat(a, 3, -1)
        Image.fromarray(np.clip(a * grey / a.mean(), 0, 255).astype(np.uint8)).save(out)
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
brickwall = lambda: kitwall(FACTORY, FACTORY + '_brick', 178)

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
            grey = 222 if 'plaster' in n else 178 if n.split('.')[0].endswith('brick') else 188 if 'objects' in n or 'apartments_facade_trim' in n else 0
            m.pass_index = WALL if 'plaster' in n or n.split('.')[0].endswith('brick') else FRAMES if 'apartments' in n else METAL if 'shutter' in n or 'garage' in n or 'windows' in n else TRIM
            # Bare metal has no color of its own in this kind of picture
            for link in [l for l in m.node_tree.links if l.to_socket.name == 'Metallic']: m.node_tree.links.remove(link)
            for t in m.node_tree.nodes:
                if t.type == 'BSDF_PRINCIPLED': t.inputs['Metallic'].default_value = 0
                if grey and t.type == 'TEX_IMAGE' and '_diff_' in t.image.filepath: t.image = bpy.data.images.load(picture(bpy.path.abspath(t.image.filepath), grey))
    for o in [o for o in s.objects if o not in had]:
        if any(m and m.pass_index == GLASS for m in o.data.materials):
            # Glass has to go away on its own, to look into the room
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
    for o in s.objects:
        if o not in had and o.data.materials[0].pass_index == GLASS: o['glass'] = 1
def bay(name, part, rooms, r, cloth='blind'):
    global CLOTH; CLOTH = cloth
    kit(name, ('wall_' + part, part), dx=3)
    for a in rooms: room(*a, .3, r)
def t_wide(r): bay(APART, 'window_centered_large_02', [(.6, 2.4, .4, 2.15)], r)
def t_pair(r): bay(APART, 'window_centered_double_02', [(.35, 1.15, .4, 2.15), (1.85, 2.65, .4, 2.15)], r, 'curtain')
def t_long(r): bay(APART, 'window_centered_double_01', [(.35, 1.15, .4, 2.15), (1.85, 2.65, .4, 2.15)], r)
def t_arch(r): bay(FACTORY, 'window_centered_large_02', [(.45, 2.55, .5, 2.1)], r)
def t_loft(r): bay(FACTORY, 'window_tall_large_03', [(.5, 2.5, .75, 3)], r)
def t_slim(r): bay(FACTORY, 'window_centered_double_01', [(.35, 1.2, .6, 2.3), (1.8, 2.65, .6, 2.3)], r, 'curtain')
def leftovers(r, wall, other):
    """What people leave on the side of a building over a hundred years: pipes, vents, windows walled up long ago."""
    pipe = mat('pipe', (.34, .33, .31), TRIM, .3, 4); iron = mat('iron', (.2, .2, .2), TRIM, .3, 6)
    for x, a, b in ((4.05, 0, 9.9), (7.9, 3.4, 9.9)):
        cyl(x, (a + b) / 2, .07, .06, b - a, pipe)
        for z in (1.2, 4.4, 7.7): box(x - .1, x + .1, z, z + .05, .09, 0, iron, 0)
    cyl(1, 3.62, .04, .025, 2, iron, 'X'); cyl(2, 5.6, .04, .025, 4, iron)
    for x, z, w, h in ((1.1, 1.1, 1, 1.5), (6.2, 4.5, 1, 1.5), (5.7, 7.8, 1, 1.4)):
        box(x, x + w, z, z + h, -.05, -.2, other, 0); box(x - .06, x + w + .06, z - .1, z, .05, -.1, mat('stone', (.5, .48, .44), TRIM, .3, 5)); box(x - .06, x + w + .06, z + h, z + h + .16, .015, -.1, mat('stone', (0, 0, 0), TRIM))
    for x, z in ((6.9, 1.5), (2.7, 7.9)):
        box(x, x + .5, z, z + .4, .03, -.1, iron)
        for i in range(6): box(x + .04, x + .46, z + .05 + i * .055, z + .08 + i * .055, .045, .02, pipe, 0)
    box(2.95, 3.3, 1.2, 1.75, .16, 0, pipe)
HOLES = [(1.1, 2.1, 1.1, 2.6), (6.2, 7.2, 4.5, 6), (5.7, 6.7, 7.8, 9.2)]
def t_blank(r):
    s = stucco(); hole_wall(9, 9.9, HOLES, s); leftovers(r, s, mat('patch', (.6, .59, .56), WALL, .25, 3))
    for z in (3.3, 6.6, 9.88): box(0, 9, z - .012, z + .012, .004, -.02, mat('joint', (.3, .29, .28), TRIM), 0)
    for a, b, c, d in ((3, 5.2, 4.2, 5.5), (7.6, 8.7, 1, 2.9), (.4, 1.9, 7.4, 9.1)): box(a, b, c, d, .004, -.02, mat('repair%d' % a, [(.76, .75, .73), (.69, .68, .66), (.73, .72, .69)][int(a) % 3], WALL, .12, 4), 0)
def t_blankbrick(r):
    # A concrete skeleton, filled with brick
    w = brickwall(); hole_wall(9, 9.9, HOLES, w); leftovers(r, w, mat('block', (.5, .45, .4), WALL, .2, 5, 0, (.35, .33, .31)))
    beam = mat('beam', (.46, .44, .4), TRIM, .3, 2, .2)
    for z in (0, 3.3, 6.6): box(0, 9, z - .02, z + .38, .02, -.1, beam, 0)
    for x in (.0, 4.5): box(x + .02, x + .48, 0, 9.9, .025, -.1, beam, 0)
    box(0, .02, 0, 9.9, .025, -.1, beam, 0); box(4.98, 6.2, 7, 9, .004, -.02, mat('ghost', (.36, .33, .3), WALL, .4, 9), 0)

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
STONE = lambda: mat('stone', (.42, .4, .37), TRIM, .25, 5)
def paper(x0, x1, z0, z1, d, r):
    """A poster inside the glass, bleached by the sun."""
    c = r.choice([(.62, .58, .5), (.5, .2, .15), (.18, .3, .38), (.65, .55, .28), (.2, .2, .2)]); m = mat('paper%.2f' % c[0], c, TRIM, .2, 9); box(x0, x1, z0, z1, -d + .012, -d + .008, m, 0)
    ink = mat('ink', (.09, .085, .08) if c[0] > .3 else (.7, .68, .62), TRIM); w = x1 - x0; h = z1 - z0
    box(x0 + w * .12, x1 - w * .12, z1 - h * .34, z1 - h * .14, -d + .014, -d + .012, ink, 0)
    for i in range(3): box(x0 + w * .15, x1 - w * (.15 + .2 * r.random()), z0 + h * (.14 + .12 * i), z0 + h * (.19 + .12 * i), -d + .014, -d + .012, ink, 0)
def front(wall, frame, x0, x1, top, base, panes, doors, transom=2.35, depth=.28, bar=.05, foot=None):
    """Glass from the bulkhead to the lintel. `panes` are the posts between, `doors` are (left, right) and reach the ground."""
    hole_wall(SW, SH, [(x0, x1, 0, top)], wall); f = mat('shopframe%.3f' % frame[0], frame, METAL, .12, 12); D = depth
    ends = [x0, *panes, x1]
    glass(x0, x1, .1, top, D); 
    for x in ends: box(x - bar / 2, x + bar / 2, 0, top, -D + .05, -D - .04, f, .006)
    for z in (transom, top - bar / 2): box(x0, x1, z - bar / 2, z + bar / 2, -D + .05, -D - .04, f, .006)
    for a, b in zip(ends, ends[1:]):
        if (a, b) in doors:
            box(a, b, 0, .22, -D + .03, -D - .04, f, .006); box(a, b, transom - .13, transom - .03, -D + .03, -D - .04, f, .006)
            for x in (a + .07, b - .07): box(x - .045, x + .045, 0, transom, -D + .03, -D - .04, f, .006)
            box(b - .17, b - .14, .85, 1.35, -D + .1, -D + .06, mat('handle', (.55, .55, .53), METAL), 0); box(a - .02, b + .02, 0, .04, -.02, -D, STONE(), 0)
        elif base:
            box(a, b, 0, base, -D + .06, -D - .05, foot or STONE(), .01); box(a, b, base, base + bar, -D + .07, -D - .04, f, .006)
def ledge(m, dark=(.05, .05, .052)):
    box(.12, SW - .12, 3.06, 3.78, .06, -.02, mat('band%.2f' % dark[0], dark, TRIM, .2, 5), .015); box(0, SW, 3.88, 4.02, .12, -.05, m, .02); box(0, SW, 4.02, 4.1, .18, -.05, m, .02)
def s_cafe(r):
    # Painted timber, small panes along the top
    m = stucco(); paint = (.035, .045, .042); front(m, paint, .35, 4.65, 2.9, .62, [1.42, 2.5, 3.6], [(3.6, 4.65)], bar=.08, foot=mat('panel', paint, TRIM, .2, 6))
    p = mat('panel', paint, TRIM, .2, 6)
    for a, b in ((.35, 1.42), (1.42, 2.5), (2.5, 3.6)): box(a + .12, b - .12, .12, .5, -.17, -.3, p, .015)
    for i in range(1, 12): box(.35 + i * .358 - .012, .35 + i * .358 + .012, 2.35, 2.9, -.24, -.3, p, 0)
    for x in (.22, 4.78): box(x - .13, x + .13, 0, 3.0, .05, -.1, p, .02); box(x - .16, x + .16, 0, .35, .08, -.1, p, .02)
    ledge(m, paint); paper(.6, .95, 1.55, 2.05, .28, r)
def s_clothes(r):
    # Glass down to the pavement
    m = stucco(); front(m, (.03, .03, .032), .2, 4.8, 2.95, .12, [1.75, 2.5, 3.25], [(1.75, 2.5), (2.5, 3.25)], transom=2.4, bar=.045)
    box(.2, 4.8, 2.95, 3.0, .02, -.3, mat('shopframe0.030', (0, 0, 0), METAL)); ledge(m, (.62, .6, .56))
    for x in (.1, 4.9): box(x - .1, x + .1, 0, 3, .025, -.1, mat('granite', (.13, .125, .12), TRIM, .25, 30), .006)
def s_market(r):
    # Aluminium, posters, and the box of a roller gate
    m = stucco(); alu = (.42, .42, .41); front(m, alu, .3, 4.7, 2.72, .55, [1.3, 2.35, 3.3], [(2.35, 3.3)], foot=mat('foot', (.22, .2, .18), TRIM, .3, 4, .2))
    g = mat('gatebox', (.36, .355, .34), METAL, .25, 5, .2); box(.25, 4.75, 2.7, 3.02, .1, -.1, g, .02)
    for x in (.27, 4.73): box(x - .04, x + .04, 0, 2.7, .05, -.1, g, .006)
    for i in range(9): box(.3, 4.7, 2.6 - i * .012, 2.606 - i * .012, .02, 0, g, 0)
    for a in ((.42, .82, .75, 1.3), (.86, 1.22, .7, 1.2), (1.45, 2.05, .72, 1.5), (3.42, 3.86, 1.2, 1.8), (3.95, 4.5, .72, 1.12), (.5, 1.1, 1.75, 2.15), (3.5, 4.3, 1.95, 2.2)): paper(*a, .28, r)
    ledge(m, (.3, .29, .27))
def s_diner(r):
    # Glazed tiles from the thirties
    tile = mat('tile', (.055, .14, .12), TRIM, .25, 6, 0, (.3, .29, .26)); front(tile, (.5, .49, .46), .7, 4.3, 2.8, .7, [1.9, 3.1], [(1.9, 3.1)], foot=tile, depth=.4)
    c = mat('cream', (.55, .51, .42), TRIM, .25, 6); box(.62, .7, 0, 2.88, .02, -.35, c, .01); box(4.3, 4.38, 0, 2.88, .02, -.35, c, .01); box(.62, 4.38, 2.8, 2.88, .02, -.35, c, .01)
    box(0, SW, 0, .18, .03, -.05, STONE()); ledge(tile, (.5, .47, .4)); paper(3.4, 3.75, 1.7, 2.15, .4, r)
def s_lobby(r):
    s = stucco(); global CLOTH; CLOTH = 'blind'; hole_wall(SW, SH, [(1.45, 3.55, 0, 2.95), (.3, 1.0, 1, 2.5), (4.0, 4.7, 1, 2.5)], s)
    f = mat('brass', (.3, .21, .09), METAL, .25, 9); glass(1.45, 3.55, .1, 2.95, .4)
    for x0, x1 in ((1.5, 2.48), (2.52, 3.5)):
        for x in (x0 + .04, x1 - .04): box(x - .05, x + .05, 0, 2.35, -.33, -.45, f, .008)
        box(x0, x1, 0, .24, -.33, -.45, f, .008); box(x0, x1, 2.25, 2.37, -.33, -.45, f, .008); x = x1 - .16 if x0 < 2 else x0 + .16; box(x - .015, x + .015, .7, 1.5, -.27, -.3, f, 0)
    for i in range(1, 7): x = 1.45 + i * .3; box(x - .012, x + .012, 2.37, 2.95, -.36, -.42, f, 0)
    st = STONE()
    for x in (1.3, 3.7): box(x - .15, x + .15, 0, 3.1, .08, -.4, st, .03); box(x - .19, x + .19, 0, .4, .12, -.1, st, .03); box(x - .2, x + .2, 3, 3.16, .14, -.1, st, .02)
    box(1.05, 3.95, 3.16, 3.5, .1, -.05, st, .02); box(1, 4, 3.5, 3.62, .2, -.05, st, .02); box(1.45, 3.55, 0, .12, -.02, -.4, st, 0)
    for a in ((.3, 1.0, 1, 2.5), (4.0, 4.7, 1, 2.5)): window(*a, r, dark=True)
    for x in (1.3, 3.7): box(x - .06, x + .06, 1.95, 2.35, .2, .06, mat('sconce', (.55, .42, .25), TRIM), .02)
    box(0, 1.1, 0, .5, .05, -.05, st); box(3.9, SW, 0, .5, .05, -.05, st); box(0, SW, 3.88, 4.08, .14, -.05, st, .02)
    for z in (.95, 1.4, 1.85, 2.3, 2.75, 3.2, 3.62):
        for a, b in ((0, 1.1), (3.9, SW)):
            if z < .97 or z > 2.6: box(a, b, z, z + .022, .003, -.02, mat('joint', (.25, .24, .22), TRIM), 0)
def s_shutter(r):
    hole_wall(SW, SH, [(.3, 2.9, .3, 2.6), (3.35, 4.7, 0, 2.6)], brickwall())
    dark = mat('behind', (.05, .05, .055), TRIM); box(.2, 4.8, 0, 2.7, -.28, -.3, dark, 0); box(.24, 2.96, .2, .32, .05, -.2, STONE())
    kit('rollershutter_window_01', ('rollershutter_window_01_graffiti',), dx=1.6, dz=.3, scale=1.24, out=-.2); kit('rollershutter_door', ('rollershutter_door',), dx=4.03, scale=1.25 * 2.55 / 3, out=-.2)
    box(4.78, 4.88, 1.3, 1.5, .06, 0, mat('bell', (.2, .2, .2), TRIM)); box(3.8, 4.25, 2.8, 2.92, .16, 0, mat('lampbox', (.4, .39, .36), TRIM)); box(0, SW, 3.9, 4.1, .1, -.05, STONE(), .02); cyl(3.12, 2.1, .06, .05, 4.2, mat('pipe', (.34, .33, .31), TRIM, .3, 4))
def s_garage(r):
    hole_wall(SW, SH, [(.62, 4.38, 0, 3.1)], brickwall()); kit(FACTORY, ('door_garage_centered_01',), dx=5.89, scale=1.13)
    st = STONE(); box(.4, 4.6, 3.1, 3.32, .06, -.1, st, .02); box(0, SW, 3.9, 4.1, .1, -.05, st, .02)
    for x in (.45, 4.55): cyl(x, .5, .12, .08, 1, mat('guard', (.5, .33, .05), TRIM, .5, 9))
    box(2.2, 2.8, 3.45, 3.56, .2, 0, mat('lampbox', (.4, .39, .36), TRIM))
def s_closed(r):
    # Shut for the day, or for good
    m = stucco(); hole_wall(SW, SH, [(.25, 3.42, 0, 2.85), (3.62, 4.78, 0, 2.85)], m); box(.2, 4.8, 0, 2.9, -.28, -.3, mat('behind', (.05, .05, .055), TRIM), 0)
    kit('rollershutter_window_01', ('rollershutter_window_01_graffiti',), dx=1.83, dz=.02, scale=1.51, out=-.2); kit('rollershutter_door', ('rollershutter_door_graffiti',), dx=4.2, scale=1.16, out=-.2)
    box(.18, 4.82, 2.85, 3.05, .1, -.05, mat('gatebox', (.36, .355, .34), METAL, .25, 5, .2), .02); ledge(m, (.32, .31, .28))

TILES = [t_wide, t_pair, t_long, t_arch, t_loft, t_slim, t_spanish, t_deco, t_blank, t_blankbrick, 'Facade001', 'Facade006', 'Facade019A', 'Facade021A', 'Facade025A', 'Facade024A',
         s_cafe, s_clothes, s_market, s_diner, s_lobby, s_shutter, s_garage, s_closed]
# The place, where to look in it, how wide, and how much brighter than usual
PLACES = [('comfy_cafe', 95, 88, 1), ('warm_bar', 232, 92, .9), ('decor_shop', 262, 90, 1.1), ('phone_shop', 5, 88, 1), ('witsand_woolshop', 272, 95, 1), ('bush_restaurant', 48, 85, 1.2),
          ('gym_01', 95, 88, .9), ('entrance_hall', 312, 92, 1.2), ('relax_inn_seaview_suite', 292, 92, 1), ('lythwood_room', 40, 92, 1), ('artist_workshop', 330, 92, 1.1), ('wooden_lounge', 75, 95, 1)]
SIZE = lambda i: (3, 3) if i < 6 else (9, 9.9) if i in (8, 9) else (4, 3.3) if i < 8 else (SW, SH)

def photo(i, name):
    """Towers are photographs of real ones. Their glass is where the picture calls the surface a metal."""
    def get(kind):
        im = Image.open(os.path.join(KIT, 'ambientcg', f'{name}_1K-JPG_{kind}.jpg')).convert('RGB').resize((PX, PX), Image.LANCZOS); return np.asarray(im).astype(float) / 255
    color, normal, rough, metal = get('Color'), get('NormalGL'), get('Roughness')[..., :1], get('Metalness')[..., :1]
    pane = np.clip((metal - .35) / .3, 0, 1)
    if name == 'Facade024A': color = np.where(pane > .5, color, color * 2.4)
    wall = (1 - pane) * (.5 if name in ('Facade024A', 'Facade006') else 0)
    A = np.concatenate([np.clip(color, 0, 1), pane], -1); B = np.concatenate([normal[..., :2], rough, wall], -1)
    for k, m in (('a', A), ('b', B)): Image.fromarray((np.clip(m, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(CACHE, f'{k}{i}.png'))
    print('tile', i, name, flush=True)

def panorama(path):
    d = open(path, 'rb').read(); i = d.index(b'\n\n') + 2; j = d.index(b'\n', i); dim = d[i:j].split(); h, w = int(dim[1]), int(dim[3]); a = np.frombuffer(d, np.uint8, offset=j + 1); out = np.empty((h, 4, w), np.uint8); k = 0
    for y in range(h):
        k += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(a[k])
                if n > 128: out[y, c, x:x + n - 128] = a[k + 1]; x += n - 128; k += 2
                else: out[y, c, x:x + n] = a[k + 1:k + 1 + n]; x += n; k += 1 + n
    o = out.transpose(0, 2, 1).astype(np.float32); return o[..., :3] * np.exp2(o[..., 3:] - 136)
def place(i):
    """A room as it looks from the middle of its window, with the eye at two fifths of the height."""
    name, yaw, fov, gain = PLACES[i - 24]; im = panorama(os.path.join(ROOMS, name + '_2k.hdr' if os.path.exists(os.path.join(ROOMS, name + '_2k.hdr')) else name + '.hdr')); H, W = im.shape[:2]; t = math.tan(math.radians(fov / 2))
    u, v = np.meshgrid((np.arange(PX) + .5) / PX, (np.arange(PX) + .5) / PX); x = (u * 2 - 1) * t; y = (.6 - v) * 2 * t / 1.15
    X = ((np.arctan2(x, 1) + math.radians(yaw)) / (2 * math.pi) % 1) * W - .5; Y = (.5 - np.arctan2(y, np.hypot(x, 1)) / math.pi) * H - .5
    x0, y0 = np.floor(X).astype(int), np.floor(Y).astype(int); fx, fy = (X - x0)[..., None], (Y - y0)[..., None]; at = lambda a, b: im[np.clip(b, 0, H - 1), a % W]
    c = (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy
    c = c / np.median(c.mean(-1)) * .2 * gain; c = np.clip(c * (1 + c / 9) / (1 + c), 1e-6, 1); c = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
    one = np.ones((PX, PX, 1)); A = np.concatenate([c, one], -1); B = np.concatenate([one * .5, one * .5, one, one * 0], -1)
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
    if i > 23: return place(i)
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
    if i < 10:
        # Rain takes the dirt of a hundred years down the wall from every sill and ledge
        rnd = np.random.default_rng(i); soil = np.convolve(np.tile(rnd.random(PX), 3), np.ones(5) / 5, 'same')[PX:2 * PX] ** 2 * 1.7; run = np.zeros(PX); dirt = np.zeros((PX, PX)); solid_ = (idx != WALL); step = math.exp(-1 / (PX * .3 / h))
        for _ in range(2):
            for y in range(PX): run = np.where(solid_[y], soil, run * step); dirt[y] = np.where(solid_[y], 0, run)
        rgb = rgb * (1 - (.5 if i < 8 else .4) * np.clip(dirt, 0, 1)[..., None] * np.array([.85, .95, 1.05]))
    a = np.where(g, 1.0, np.where(lit, .5, 0.0))
    srgb = np.where(rgb <= .0031308, rgb * 12.92, 1.055 * np.clip(rgb, 1e-6, None) ** (1 / 2.4) - .055)
    rough = np.vectorize(lambda v: ROUGH.get(v, .8))(idx); n = np.stack([nor[..., 0], nor[..., 2]], -1); n[g] = 0
    tint = np.where(idx == WALL, .5, np.where(idx == FRAMES, 1.0, 0.0))
    # Shops keep nothing behind the glass, so its color may not shine through along the frames
    if i > 15: srgb[g] = .16
    A = np.concatenate([np.clip(srgb, 0, 1), a[..., None]], -1); B = np.concatenate([n * .5 + .5, rough[..., None], tint[..., None]], -1)
    for k, m in (('a', A), ('b', np.clip(B, 0, 1))): Image.fromarray((m * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(CACHE, f'{k}{i}.png'))
    print('tile', i, TILES[i].__name__, flush=True)

CACHE = os.path.join(os.environ.get('FACADE_CACHE', tempfile.gettempdir()), 'facades'); os.makedirs(CACHE, exist_ok=True)
for i in ONLY or range(TILE_COUNT): bake(i)
if all(os.path.exists(os.path.join(CACHE, f'a{i}.png')) for i in range(TILE_COUNT)):
    os.makedirs(OUT, exist_ok=True)
    for k, name, q in (('a', 'color', 84), ('b', 'shape', 90)):
        sheet = Image.new('RGBA', (PX * 6, PX * 6))
        for i in range(TILE_COUNT): sheet.paste(Image.open(os.path.join(CACHE, f'{k}{i}.png')), ((i % 6) * PX, (i // 6) * PX))
        sheet.save(os.path.join(OUT, f'facade-{name}.webp'), quality=q, method=6, exact=True)
        # The small one is there first. Every tile shrinks on its own, and so does every channel, because a is not opacity
        cut = np.asarray(sheet.convert('RGBA')); small = np.zeros((1536, 1536, 4), np.uint8)
        for r in range(6):
            for c in range(6):
                for ch in range(4): small[r*256:r*256+256, c*256:c*256+256, ch] = np.asarray(Image.fromarray(cut[r*PX:r*PX+PX, c*PX:c*PX+PX, ch]).resize((256, 256), Image.BOX))
        Image.fromarray(small, 'RGBA').save(os.path.join(OUT, f'facade-{name}-small.webp'), quality=75, method=6, exact=True, alpha_quality=75)
        print(name, os.path.getsize(os.path.join(OUT, f'facade-{name}.webp')) // 1000, 'kB')
