"""
Cuts the buildings of downtown Los Angeles out of one big model and writes them as walls and roofs.

    python scripts/build-downtown.py downtown_los_angeles.glb public/models/downtown.bin

The model is "Downtown Los Angeles" by ztrztr, CC BY 4.0. Sign in and download the glb here:
https://sketchfab.com/3d-models/downtown-los-angeles-4b1be5196c0d44e39cf86aebcaf099d8

It is measured in feet, with y to the north. Every building is a stack of upright walls and flat roofs, so the file
only needs six numbers per wall. All numbers are 16 bits, in steps of 5 cm:
two lists (the skyline, then single towers), each with its length and then per building
the number of walls, the number of roof triangles, walls (ax, az, bx, bz, y0, y1), triangles (x, y, z three times).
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
def angle(q):
    h=np.zeros(90)
    for a,b,y0,y1 in q: h[int(np.degrees(np.arctan2(b[1]-a[1],b[0]-a[0]))%90)]+=np.hypot(*(b-a))*(y1-y0)
    m=h.argmax(); an=[];w=[]
    for a,b,y0,y1 in q:
        t=np.degrees(np.arctan2(b[1]-a[1],b[0]-a[0]))%90; e=(t-m-.5+45)%90-45
        if abs(e)<1.5: an.append(e); w.append(np.hypot(*(b-a))*(y1-y0))
    return np.radians(m+.5+np.average(an,weights=w))
U=.05
def pack(items):
    o=[len(items)]
    for quads,roof in items:
        Q=np.array([[*a,*b,y0,y1] for a,b,y0,y1 in quads]).reshape(-1,6); R=np.array(roof).reshape(-1,9)
        o+=[len(Q),len(R)]; o+=list(np.round(Q/U).astype(int).ravel()); o+=list(np.round(R/U).astype(int).ravel())
    return o
def build():
    size=hi-lo; mid=(hi+lo)/2
    # The skyline, squeezed together a little so it fits between the hills and the sign
    sky=[]; quads=tris=0; cams=[(x,z,) for x in (-40,40) for z in (-130,40)]
    for k in np.where((hi[:,2]>28)&(mid[:,0]>780)&(mid[:,0]<2260)&(mid[:,1]>950)&(mid[:,1]<2450))[0]:
        q,r=merged(k); off=np.array([-610+(mid[k,0]-1550)*.62-mid[k,0], 0]); X=lambda p:(p[0]+off[0], -(p[1]-mid[k,1])+(-1060-(mid[k,1]-1650)*.42))
        cx,cz=X(mid[k,:2])
        if any(np.hypot(cx-a,cz-b)<rr for a,b,rr in [(-590,-1040,50),(-330,-900,75),(-415,-880,62)]): continue
        Q=[]
        for a,b,y0,y1 in q:
            A,B=X(a),X(b); n=(-(B[1]-A[1]),B[0]-A[0])
            if any((c[0]-A[0])*n[0]+(c[1]-A[1])*n[1]>0 for c in cams): Q.append((A,B,y0,y1))
        R=[[ [*X(p),p[2]] for p in t] for t in r if np.linalg.norm(np.cross(t[1]-t[0],t[2]-t[0]))/2>25]
        R=[[c for p in t for c in (p[0],p[2],p[1])] for t in R]
        sky.append((Q,R)); quads+=len(Q); tris+=len(R)
    town=[]
    for k in np.where((hi[:,2]>17)&(hi[:,2]<150)&(size[:,0]<90)&(size[:,1]<90))[0]:
        q,r=merged(k)
        if not q or len(q)>110: continue
        g=angle(q); c,s=np.cos(-g),np.sin(-g); M=np.array([[c,-s],[s,c]]); P=np.array([p@M.T for a,b,*_ in q for p in (a,b)]); l,h=P.min(0),P.max(0); w=h-l
        if min(w)<14 or max(w)>62: continue
        f=min(1,46/w[0],44/w[1])
        if f<.72: continue
        m=(l+h)/2; Y=lambda p:tuple(((p[:2]@M.T-m)*f)*np.array([1,-1]))
        Q=[(Y(a),Y(b),y0*f,y1*f) for a,b,y0,y1 in q]; R=[[c for p in t for c in (Y(p)[0],p[2]*f,Y(p)[1])] for t in r]
        lv=len({round(y1) for *_,y1 in Q}); town.append((hi[k,2]*f,w*f,lv,Q,R))
    town.sort(key=lambda t:-t[0])
    # The tallest, and of the others those with more than one step or an unusual plan
    keep=town[:20]+sorted(town[20:],key=lambda t:-(t[2]*8+min(len(t[3]),40)))[:28]; keep.sort(key=lambda t:-t[0])
    o=pack(sky)+pack([(t[3],t[4]) for t in keep]); a=np.array(o)
    a.astype('<i2').tofile(sys.argv[2])

build()
