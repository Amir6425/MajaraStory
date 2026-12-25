# Blender test scene: boot on a cutaway pressure mine, soil, pebbles. One still frame, Cycles CPU.
# Run:  /root/bpy-venv/bin/python tools/blender/mine_test.py out/blender/mine_test.png [samples] [scale%]
import math
import random
import sys
import time

import bpy

out = sys.argv[1] if len(sys.argv) > 1 else "out/blender/mine_test.png"
samples = int(sys.argv[2]) if len(sys.argv) > 2 else 64
scale = int(sys.argv[3]) if len(sys.argv) > 3 else 100
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
col = sc.collection


# ── materials ────────────────────────────────────────────────────────────────
def mat(name, color, metal=0.0, rough=0.5, bump=0.0, bump_scale=40.0, emission=None, emit_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rough
    if emission:
        p.inputs["Emission Color"].default_value = (*emission, 1)
        p.inputs["Emission Strength"].default_value = emit_strength
    if bump > 0:
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = bump_scale
        n.inputs["Detail"].default_value = 8
        b = nt.nodes.new("ShaderNodeBump")
        b.inputs["Strength"].default_value = bump
        nt.links.new(n.outputs["Fac"], b.inputs["Height"])
        nt.links.new(b.outputs["Normal"], p.inputs["Normal"])
    return m


def soil_mat():
    m = bpy.data.materials.new("soil")
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Roughness"].default_value = 1.0
    tc = nt.nodes.new("ShaderNodeTexCoord")
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.inputs["Scale"].default_value = 28
    noi = nt.nodes.new("ShaderNodeTexNoise")
    noi.inputs["Scale"].default_value = 3
    noi.inputs["Detail"].default_value = 10
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.09, 0.065, 0.045, 1)
    ramp.color_ramp.elements[1].color = (0.30, 0.24, 0.17, 1)
    mix = nt.nodes.new("ShaderNodeMath")
    mix.operation = "MULTIPLY_ADD"
    mix.inputs[1].default_value = 0.6
    nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
    nt.links.new(tc.outputs["Object"], noi.inputs["Vector"])
    nt.links.new(vor.outputs["Distance"], mix.inputs[0])
    nt.links.new(noi.outputs["Fac"], mix.inputs[2])
    nt.links.new(mix.outputs[0], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], p.inputs["Base Color"])
    b = nt.nodes.new("ShaderNodeBump")
    b.inputs["Strength"].default_value = 0.9
    b.inputs["Distance"].default_value = 0.05
    nt.links.new(mix.outputs[0], b.inputs["Height"])
    nt.links.new(b.outputs["Normal"], p.inputs["Normal"])
    return m


M_SOIL = soil_mat()
M_CASE = mat("case", (0.10, 0.20, 0.08), metal=0.6, rough=0.45, bump=0.08, bump_scale=60)
M_CASE_CUT = mat("case_cut", (0.55, 0.56, 0.55), metal=1.0, rough=0.35)
M_TNT = mat("tnt", (0.75, 0.30, 0.06), rough=0.85, bump=0.25, bump_scale=90)
M_GOLD = mat("gold", (1.0, 0.72, 0.28), metal=1.0, rough=0.18)
M_STEEL = mat("steel", (0.8, 0.82, 0.85), metal=1.0, rough=0.25)
M_ROCK = mat("rock", (0.32, 0.29, 0.25), rough=0.9, bump=0.5, bump_scale=12)
M_RUBBER = mat("rubber", (0.02, 0.02, 0.02), rough=0.85, bump=0.2, bump_scale=30)
M_LEATHER = mat("leather", (0.06, 0.065, 0.055), rough=0.5, bump=0.35, bump_scale=55)
M_STRAP = mat("strap", (0.03, 0.035, 0.03), rough=0.45)
M_CLOTH = mat("cloth", (0.12, 0.13, 0.08), rough=0.95, bump=0.3, bump_scale=200)


def put(obj, m, smooth=True):
    obj.data.materials.append(m)
    if smooth:
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return obj


def cyl(r, h, z, m, verts=96, name="cyl"):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=(0, 0, z))
    o = bpy.context.object
    o.name = name
    return put(o, m)


def boolean(target, cutter, op="DIFFERENCE"):
    md = target.modifiers.new("b", "BOOLEAN")
    md.operation = op
    md.object = cutter
    md.solver = "EXACT"
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier=md.name)


# wedge cutter: a 90° slice facing the camera (camera looks from -Y)
bpy.ops.mesh.primitive_cube_add(size=1)
wedge = bpy.context.object
wedge.scale = (6, 6, 6)
wedge.location = (3 * math.cos(math.radians(-45)) - 3 * math.sin(math.radians(-45)) * 0, 0, 0)
# place cube so one corner sits on the Z axis and it spans the -Y quadrant rotated by 45°
wedge.location = (0, 0, 0)
wedge.rotation_euler = (0, 0, math.radians(45))
wedge.location = (0, -3 * math.sqrt(2), 0)
wedge.hide_render = True
wedge.hide_viewport = True


def cut_open(o):
    boolean(o, wedge)
    # metal cut faces read brighter: second slot for the faces created by the cut
    return o


# ── mine ─────────────────────────────────────────────────────────────────────
Z0 = 0.0  # ground
case = cyl(1.1, 1.36, Z0 + 0.68 - 0.55, M_CASE, name="case")
cavity = cyl(0.95, 1.4, Z0 + 0.68 - 0.55 + 0.1, M_CASE, name="cavity")
boolean(case, cavity)
bpy.data.objects.remove(cavity)
cut_open(case)

tnt = cyl(0.95, 0.45, Z0 - 0.55 + 0.1 + 0.225, M_TNT, name="tnt")
hole = cyl(0.12, 1.0, Z0 - 0.2, M_TNT, name="hole")
boolean(tnt, hole)
bpy.data.objects.remove(hole)
cut_open(tnt)

det = cyl(0.11, 0.3, Z0 - 0.3, M_STEEL, verts=48, name="detonator")

plate = cyl(0.92, 0.12, Z0 + 0.66 - 0.06, M_CASE, name="plate")
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 0, Z0 + 0.66))
dome = bpy.context.object
dome.scale = (0.9, 0.9, 0.12)
put(dome, M_CASE)
boolean(plate, dome, "UNION")
bpy.data.objects.remove(dome)
cut_open(plate)

# spring (helix curve with round bevel)
cu = bpy.data.curves.new("spring", "CURVE")
cu.dimensions = "3D"
cu.bevel_depth = 0.03
cu.bevel_resolution = 6
sp = cu.splines.new("POLY")
N, turns, r, z0, z1 = 300, 5, 0.2, Z0 + 0.06, Z0 + 0.54
sp.points.add(N)
for i in range(N + 1):
    t = i / N
    a = t * turns * 2 * math.pi
    sp.points[i].co = (math.cos(a) * r, math.sin(a) * r, z0 + t * (z1 - z0), 1)
spring = bpy.data.objects.new("spring", cu)
col.objects.link(spring)
spring.data.materials.append(M_GOLD)

pin = cyl(0.05, 0.24, Z0 + 0.12 - 0.1, M_GOLD, verts=32, name="pin")
bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.07, depth=0.14, location=(0, 0, Z0 - 0.1 - 0.07), rotation=(math.pi, 0, 0))
put(bpy.context.object, M_GOLD)
cyl(0.22, 0.05, Z0 + 0.04, M_STEEL, verts=48, name="pinhead")

# ── ground ───────────────────────────────────────────────────────────────────
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, Z0 - 0.55))
ground = put(bpy.context.object, M_SOIL, smooth=False)
bpy.ops.mesh.primitive_torus_add(major_radius=1.35, minor_radius=0.3, location=(0, 0, Z0 - 0.55), major_segments=96, minor_segments=24)
rim = put(bpy.context.object, M_SOIL)
rim.scale = (1, 1, 0.4)
disp_tex = bpy.data.textures.new("rimnoise", "CLOUDS")
disp_tex.noise_scale = 0.25
md = rim.modifiers.new("d", "DISPLACE")
md.texture = disp_tex
md.strength = 0.12
for i in range(140):
    a = random.uniform(0, 2 * math.pi)
    d = 1.5 + random.random() ** 0.6 * 7
    s = 0.03 + random.random() ** 2.5 * 0.16
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=s, location=(math.cos(a) * d, math.sin(a) * d, Z0 - 0.55 + s * 0.3))
    o = bpy.context.object
    o.scale = (1, random.uniform(0.6, 1.2), random.uniform(0.45, 0.8))
    o.rotation_euler = (random.random() * 3, random.random() * 3, random.random() * 3)
    put(o, M_ROCK)

# ── boot (resting on the plate, set back so the cut stays visible) ───────────
BOOT = bpy.data.objects.new("boot", None)
col.objects.link(BOOT)


def part(o, m):
    put(o, m)
    o.parent = BOOT
    return o


bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.08))
sole = part(bpy.context.object, M_RUBBER)
sole.scale = (0.92, 2.0, 0.16)
sole.modifiers.new("bv", "BEVEL").width = 0.04
for i in range(7):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -0.75 + i * 0.27, -0.01))
    t = part(bpy.context.object, M_RUBBER)
    t.scale = (0.86, 0.11, 0.05)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, -0.42, 0.38))
foot = part(bpy.context.object, M_LEATHER)
foot.scale = (0.46, 0.8, 0.3)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, -0.86, 0.32))
toe = part(bpy.context.object, M_STRAP)
toe.scale = (0.44, 0.33, 0.24)
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.45, depth=1.75, location=(0, 0.32, 1.15))
shaft = part(bpy.context.object, M_LEATHER)
for h in (0.75, 1.25, 1.7):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.455, minor_radius=0.035, location=(0, 0.32, h))
    part(bpy.context.object, M_STRAP)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0.3, -0.02, h))
    b = part(bpy.context.object, M_STEEL)
    b.scale = (0.14, 0.04, 0.1)
    b.rotation_euler = (0, 0, -0.7)
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.55, depth=2.4, location=(0, 0.32, 3.0))
part(bpy.context.object, M_CLOTH)
BOOT.location = (0.05, 0.35, Z0 + 0.7)
BOOT.rotation_euler = (0, 0, math.radians(-8))

# ── lights, world, camera ───────────────────────────────────────────────────
world = bpy.data.worlds.new("w")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.02, 0.035, 0.07, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6


def light(kind, loc, energy, color=(1, 1, 1), size=1.0, rot=(0, 0, 0)):
    ld = bpy.data.lights.new(kind, kind)
    ld.energy = energy
    ld.color = color
    if kind == "AREA":
        ld.size = size
    if kind == "SUN":
        ld.angle = math.radians(size)
    o = bpy.data.objects.new(kind, ld)
    o.location = loc
    o.rotation_euler = rot
    col.objects.link(o)
    return o


light("SUN", (0, 0, 10), 3.5, (1.0, 0.92, 0.82), size=3, rot=(math.radians(50), 0, math.radians(35)))
light("AREA", (-4, -3, 3), 400, (0.45, 0.65, 1.0), size=4, rot=(math.radians(60), 0, math.radians(-50)))
light("AREA", (3, 4, 2.5), 300, (1.0, 0.85, 0.7), size=3, rot=(math.radians(-60), 0, math.radians(140)))
light("POINT", (0, -0.6, 0.2), 30, (1.0, 0.75, 0.45), size=0.1)  # fill inside the cut

cam_d = bpy.data.cameras.new("cam")
cam_d.lens = 45
cam_d.dof.use_dof = True
cam_d.dof.aperture_fstop = 2.2
cam = bpy.data.objects.new("cam", cam_d)
col.objects.link(cam)
cam.location = (2.0, -6.8, 1.9)
target = bpy.data.objects.new("target", None)
col.objects.link(target)
target.location = (0, 0, 0.35)
tc = cam.constraints.new("TRACK_TO")
tc.target = target
tc.track_axis = "TRACK_NEGATIVE_Z"
tc.up_axis = "UP_Y"
cam_d.dof.focus_object = target
sc.camera = cam

# ── render ───────────────────────────────────────────────────────────────────
r = sc.render
r.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = samples
sc.cycles.use_adaptive_sampling = True
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 6
r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, scale
r.filepath = out
r.image_settings.file_format = "PNG"
t0 = time.time()
bpy.ops.render.render(write_still=True)
print(f"RENDER_SECONDS {time.time() - t0:.1f}")
