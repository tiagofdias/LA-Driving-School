"""The photos behind the quotes on the billboards, cut straight out of two Poly Haven panoramas (HDR, 2K).

  python3 scripts/build-road.py <folder with red_hill_curve.hdr and chapmans_drive.hdr> public/textures/road.webp
"""
import sys, numpy as np
from PIL import Image
def load(p):
    d=open(p,'rb').read(); i=d.index(b'\n\n')+2; j=d.index(b'\n',i); dim=d[i:j].split(); h,w=int(dim[1]),int(dim[3]); a=np.frombuffer(d,np.uint8,offset=j+1); out=np.empty((h,4,w),np.uint8); k=0
    for y in range(h):
        k+=4
        for c in range(4):
            x=0
            while x<w:
                n=int(a[k])
                if n>128: out[y,c,x:x+n-128]=a[k+1]; x+=n-128; k+=2
                else: out[y,c,x:x+n]=a[k+1:k+1+n]; x+=n; k+=1+n
    o=out.transpose(0,2,1).astype(np.float32); return o[...,:3]*np.exp2(o[...,3:]-136)
def crop(im,yaw,fov,aspect,hor,n=512,ss=1):
    H,W=im.shape[:2]; t=np.tan(np.radians(fov/2)); N=n
    u,v=np.meshgrid((np.arange(N)+.5)/N,(np.arange(N)+.5)/N); x=(u*2-1)*t; y=((1-v)-hor)*2*t/aspect
    lon=np.arctan2(x,1)+np.radians(yaw); lat=np.arctan2(y,np.hypot(x,1)); X=(lon/(2*np.pi)%1)*W-.5; Y=(.5-lat/np.pi)*H-.5
    x0=np.floor(X).astype(int); y0=np.floor(Y).astype(int); fx=(X-x0)[...,None]; fy=(Y-y0)[...,None]; g=lambda a,b: im[np.clip(b,0,H-1),a%W]
    return (g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy
def tone(c,gain):
    l=np.median(c.mean(-1)); c=c/l*.2*gain; c=c*(1+c/9)/(1+c); return np.clip(np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-6,None)**(1/2.4)-.055),0,1)
sheet = Image.new('RGB', (1600, 1600))
for k, (name, yaw, fov, gain) in enumerate((('red_hill_curve', 172, 105, 1.7), ('chapmans_drive', 262, 100, 1.5))):
    a = tone(crop(load(f'{sys.argv[1]}/{name}.hdr'), yaw, fov, 2, .45, 800), gain)
    sheet.paste(Image.fromarray((a * 255).astype(np.uint8)).resize((1600, 800), Image.LANCZOS), (0, k * 800))
sheet.save(sys.argv[2], quality=62, method=6)
