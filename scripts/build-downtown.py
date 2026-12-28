"""
Moves the real blocks of downtown Los Angeles onto the streets of our city.

    python scripts/build-downtown.py downtown_los_angeles.glb public/models/downtown.bin

The model is "Downtown Los Angeles" by ztrztr, CC BY 4.0. Sign in and download the glb here:
https://sketchfab.com/3d-models/downtown-los-angeles-4b1be5196c0d44e39cf86aebcaf099d8

It is measured in feet, with y to the north. Every building is a stack of upright walls and flat roofs.
Downtown is a grid turned by 37 degrees, with a street every 125 m and every 203 m. Ours has one every 160 m and
200 m, so each real block is turned, then stretched to fill one of ours: Hill Street, Broadway and Spring Street are
the avenues, 8th Street to 5th Street cross them. Where our own places stand, a hole is cut into the block.

The file holds 16 bit numbers, all lengths in steps of 5 cm. It starts with the number of buildings. Each building has:
1 if it stands along our streets, else 0; the number of walls; the number of roof triangles;
walls (ax, az, bx, bz, y0, y1, kind), where kind is 1 for a shop front, 2 for a wall that was cut; triangles (x, y, z three times).
"""
import json, struct, sys
from collections import defaultdict
import numpy as np

d=open(sys.argv[1],'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); B=d[28+n:]
def acc(i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t={5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride'); w=int(t[2])*k
    if s and s!=w: return np.stack([np.frombuffer(B,t,k,o+s*q) for q in range(a['count'])])
    return np.frombuffer(B,t,a['count']*k,o).reshape(-1,k)
P=[];I=[];b=0
for m in j['meshes']:
    for p in m['primitives']:
        v=acc(p['attributes']['POSITION']); P.append(v); I.append(acc(p['indices']).reshape(-1,3).astype(np.int64)+b); b+=len(v)
P=np.concatenate(P).astype(float); I=np.concatenate(I)
# weld and find pieces
key=np.round(P*20).astype(np.int64); _,w=np.unique(key,axis=0,return_inverse=True); w=w.reshape(-1); T=w[I]
par=np.arange(w.max()+1)
while True:
    m=par[T].min(1); q=par.copy()
    for c in range(3): np.minimum.at(q,T[:,c],m)
    q=np.minimum(q,q[q]); q=q[q]
    if (q==par).all(): break
    par=q
comp=par[T[:,0]]; u,ci=np.unique(comp,return_inverse=True)
F=0.3048; V=P*F
tri=V[I]; lo=np.full((len(u),3),1e9); hi=-lo
for c in range(3): np.minimum.at(lo,ci,tri[:,c]); np.maximum.at(hi,ci,tri[:,c])

V=np.round(V,2); order=np.argsort(ci,kind='stable'); st=np.searchsorted(ci[order],np.arange(len(lo)+1))
def parts(k):
    q=V[I[order[st[k]:st[k+1]]]]; n=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]); L=np.linalg.norm(n,axis=1); ok=L>1e-4; q,n,L=q[ok],n[ok],L[ok]
    seg=defaultdict(lambda:[1e9,-1e9,0.]); roof=[]
    for t,m,l in zip(q,n,L):
        if abs(m[2])>.98*l:
            if m[2]>0 and t[0,2]>.1: roof.append(t)
            continue
        d=np.array([-m[1],m[0]])/np.hypot(m[0],m[1])  # with the outside in front, a is on the left
        s=t[:,:2]@d; a=tuple(t[s.argmin(),:2]); b=tuple(t[s.argmax(),:2]); r=seg[(a,b)]
        r[0]=min(r[0],t[:,2].min()); r[1]=max(r[1],t[:,2].max()); r[2]+=l/2
    return seg,roof
def merged(k):
    s,r=parts(k); by=defaultdict(list)
    for (a,b),(y0,y1,A) in s.items():
        w=np.hypot(b[0]-a[0],b[1]-a[1])
        if w>.25 and y1-y0>.4: by[(y0,y1)].append([np.array(a),np.array(b)])
    out=[]
    for (y0,y1),L in by.items():
        go=True
        while go:
            go=False
            for i in range(len(L)):
                for j in range(len(L)):
                    if i==j: continue
                    p,q=L[i],L[j]
                    if np.abs(p[1]-q[0]).max()<.05:
                        u=p[1]-p[0]; v=q[1]-q[0]
                        if (u@v)/np.hypot(*u)/np.hypot(*v)>.9995: L[i]=[p[0],q[1]]; del L[j]; go=True; break
                if go: break
        out+=[(a,b,y0,y1) for a,b in L]
    return out,r
U = .05

TURN = np.radians(37.2); R = np.array([[np.cos(TURN), -np.sin(TURN)], [np.sin(TURN), np.cos(TURN)]]); CENTER = np.array([1700., 1300.])
# The middle of every street, in the turned model and in our city. Broadway is x = 0 and 8th Street is z = 0.
XS = np.array([-1030, -905, -780, -656, -532, -400, -274, -150, -23, 102, 230, 355, 480, 605, 730, 855, 980.]); GX = (np.arange(len(XS)) - 10) * 160.
YS = np.array([-1148, -945, -742, -535, -335, -133, 72, 275, 479, 682, 885, 1088.]); GZ = -(np.arange(len(YS)) - 4) * 200.
# From the middle of a street to the walls, there and here
THERE, HERE = 11., 15.2
def onto(v, real, ours, i):
    a, b = real[i] + THERE, real[i + 1] - THERE; f = np.clip((v - a) / (b - a), 0, 1); L = abs(ours[i + 1] - ours[i]) - 2 * HERE
    # Shop fronts stand in one line
    f = 0 if f * L < 3.5 else 1 if (1 - f) * L < 3.5 else f
    return float(ours[i] + np.sign(ours[i + 1] - ours[i]) * (HERE + f * L))

# Holes for the school, the practice yard, LA Customs, the record tower and the doughnut shop, as in src/engine/map.ts, then low roofs for the billboards
HOLES = [(8, 72, -142, -78), (-76, -8, -148, -60), (8, 60, -308, -282), (-50, -8, -386, -355), (8, 36, -437, -414),
         (8, 29.2, -179, -150), (-29.2, -8, -277, -248), (8, 29.2, -353, -324), (-29.2, -8, -563, -534)]

def side(poly, axis, at, sign):
    """The part of a flat shape on one side of a line."""
    out = []
    for i, p in enumerate(poly):
        q = poly[(i + 1) % len(poly)]; d, e = (p[axis] - at) * sign, (q[axis] - at) * sign
        if d >= 0: out.append(p)
        if d * e < 0: t = d / (d - e); out.append(tuple(p[k] + (q[k] - p[k]) * t for k in range(2)))
    return out if len(out) > 2 else []
def area(p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def outside(poly, r):
    x0, x1, z0, z1 = r; rest = poly; out = []
    for axis, at, sign in ((0, x0, -1), (0, x1, 1), (1, z0, -1), (1, z1, 1)):
        if not rest: break
        p = side(rest, axis, at, sign)
        if p and area(p) > .05: out.append(p)
        rest = side(rest, axis, at, -sign)
    return out, bool(rest) and area(rest) > .05
def cut(walls, roofs, r):
    x0, x1, z0, z1 = r; W = []; T = []; new = []
    for (a, b, y0, y1, kind) in walls:
        d = (b[0] - a[0], b[1] - a[1]); lo_, hi_ = 0., 1.; hit = True
        for k, (u, v) in enumerate(((x0, x1), (z0, z1))):
            if abs(d[k]) < 1e-6:
                if not (u - .01 < a[k] < v + .01): hit = False
                continue
            s, t = sorted(((u - a[k]) / d[k], (v - a[k]) / d[k])); lo_, hi_ = max(lo_, s), min(hi_, t)
        if not hit or lo_ >= hi_: W.append((a, b, y0, y1, kind)); continue
        P = lambda t: (a[0] + d[0] * t, a[1] + d[1] * t); l = np.hypot(*d)
        if lo_ * l > .05: W.append((a, P(lo_), y0, y1, kind))
        if (1 - hi_) * l > .05: W.append((P(hi_), b, y0, y1, kind))
    for poly, y in roofs:
        parts_, hit = outside(poly, r)
        if not hit: T.append((poly, y)); continue
        for p in parts_:
            T.append((p, y))
            for i, a in enumerate(p):
                b = p[(i + 1) % len(p)]; m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
                for axis, at, n in ((0, x0, 1), (0, x1, -1), (1, z0, 1), (1, z1, -1)):
                    if abs(a[axis] - at) < .01 and abs(b[axis] - at) < .01 and x0 - .01 < m[0] < x1 + .01 and z0 - .01 < m[1] < z1 + .01 and np.hypot(a[0] - b[0], a[1] - b[1]) > .02:
                        # With the hole in front, the first corner is on the left: the way out is (-dz, dx)
                        e = (b[0] - a[0], b[1] - a[1]); out = -e[1] if axis == 0 else e[0]
                        new.append((a, b, 0., y, 2) if out * n > 0 else (b, a, 0., y, 2))
    return W + new, T

def buildings(k, i, j):
    """Splits a piece of the model where the height changes, and moves it into block i, j."""
    walls, roof = merged(k)
    def F(p): w = (np.asarray(p[:2]) - CENTER) @ R.T; return (onto(w[0], XS, GX, i), onto(w[1], YS, GZ, j))
    parent = list(range(len(walls)))
    def find(a):
        while parent[a] != a: parent[a] = parent[parent[a]]; a = parent[a]
        return a
    seen = {}
    for n, (a, b, y0, y1) in enumerate(walls):
        for p in (a, b):
            key = (round(p[0], 1), round(p[1], 1), round(y1 * 2)); m = seen.setdefault(key, n); parent[find(n)] = find(m)
    groups = defaultdict(list)
    for n in range(len(walls)): groups[find(n)].append(n)
    spot = {g: np.mean([(walls[n][0] + walls[n][1]) / 2 for n in l], axis=0) for g, l in groups.items()}
    base = [g for g, l in groups.items() if min(walls[n][2] for n in l) < 2]
    if not base: return []
    # What stands on a roof belongs to the building below
    home = {g: g if g in base else min(base, key=lambda b: np.hypot(*(spot[b] - spot[g]))) for g in groups}
    out = {g: ([], []) for g in base}
    for g, l in groups.items():
        for n in l:
            a, b, y0, y1 = walls[n]; a, b = F(a), F(b); d = (b[0] - a[0], b[1] - a[1]); l_ = np.hypot(*d)
            if l_ < .05: continue
            kind = 0
            if y0 < 1:
                m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
                for axis, streets in ((0, (-160, 0, 160)), (1, (0, -200, -400, -600))):
                    n_ = -d[1] / l_ if axis == 0 else d[0] / l_
                    for s in streets:
                        o = m[axis] - s
                        if abs(abs(o) - HERE) < .1 and n_ * np.sign(o) < -.99 and (-616 < m[1] < 16 if axis == 0 else -176 < m[0] < 176): kind = 1
            out[home[g]][0].append((a, b, y0 if y0 > 1 else 0., y1, kind))
    tops = defaultdict(list)
    for g, l in groups.items(): tops[round(walls[l[0]][3] * 2)].append(g)
    for t in roof:
        y = t[0, 2]; c = t[:, :2].mean(0); near = tops.get(round(y * 2)) or list(groups); g = home[min(near, key=lambda b: min(np.hypot(*((walls[n][0] + walls[n][1]) / 2 - c)) for n in groups[b]))]
        p = [F(q) for q in t]
        if area(p) > .5: out[g][1].append((p, float(y)))
    return list(out.values())

def build():
    size = hi - lo; mid = (hi + lo) / 2; rm = (mid[:, :2] - CENTER) @ R.T; o = [0]; stats = [0, 0, 0, 0]
    for k in range(len(lo)):
        x, y = rm[k]; h = hi[k, 2]
        if h < 3 or not (XS[0] < x < XS[-1] and YS[0] < y < YS[-1]): continue
        i, j = np.searchsorted(XS, x) - 1, np.searchsorted(YS, y) - 1; cx, cz = GX[i] + 80, GZ[j] - 100
        near = abs(cx) <= 240 and -700 <= cz <= 100
        # Beyond that only what shows above the roofs, up to the foot of the hills
        if not near and (h < 12 or np.hypot(cx, cz) > 1150 or cz < -1150): continue
        for walls, roofs in buildings(k, i, j):
            if near:
                for r in HOLES: walls, roofs = cut(walls, roofs, r)
            walls = [w for w in walls if w[3] - w[2] > .3]
            if not near:
                if not walls or max(w[3] for w in walls) < 9: continue
                roofs = [r for r in roofs if area(r[0]) > 25]
            if not walls: continue
            T = [(p[0], p[n], p[n + 1], y) for p, y in roofs for n in range(1, len(p) - 1)]
            o[0] += 1; o += [int(near), len(walls), len(T)]; stats[1 - near] += len(walls); stats[3 - near] += len(T)
            for a, b, y0, y1, kind in walls: o += [round(v / U) for v in (*a, *b, y0, y1)] + [kind]
            for a, b, c, y in T:
                up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0
                for p in ((a, b, c) if up else (a, c, b)): o += [round(p[0] / U), round(y / U), round(p[1] / U)]
    a = np.array(o); assert abs(a).max() < 32768
    print(o[0], 'buildings, walls near and far, roof triangles near and far:', stats, len(a) * 2, 'bytes')
    a.astype('<i2').tofile(sys.argv[2])

build()
