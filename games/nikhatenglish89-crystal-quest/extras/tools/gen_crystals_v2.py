"""Crystal Quest - glossy crystal set v2 (original art). Writes 6 SVGs.
Each gem: unique silhouette, 5px ink outline, lit facets, table, gloss, sparkle."""
import math, os, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else "."
INK = "#1B1033"
def hexmix(a, b, t):
    a = [int(a[i:i+2],16) for i in (1,3,5)]; b = [int(b[i:i+2],16) for i in (1,3,5)]
    return "#%02x%02x%02x" % tuple(round(x+(y-x)*t) for x,y in zip(a,b))
def heart(n=18):
    pts=[]
    for i in range(n):
        t = 2*math.pi*i/n + math.pi
        x = 16*math.sin(t)**3
        y = -(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))
        pts.append((64+x*3.15, 60+y*3.15))
    return pts
def circle(n=12, r=52, cx=64, cy=64, rot=0):
    return [(cx+r*math.cos(rot+2*math.pi*i/n), cy+r*math.sin(rot+2*math.pi*i/n)) for i in range(n)]
def pear(n=16):
    pts=[]
    for i in range(n):
        t = 2*math.pi*i/n
        # teardrop pointing up
        x = 56*math.sin(t)*math.sin(t/2)**0.9
        y = -52*math.cos(t)
        pts.append((64+x, 66+y*1.0))
    return pts
def emerald():
    return [(42,10),(86,10),(104,28),(104,100),(86,118),(42,118),(24,100),(24,28)]
def trillion():
    # rounded triangle, point down? point up
    base = [(64,8),(122,108),(6,108)]
    pts=[]
    for i in range(3):
        a=base[i]; b=base[(i+1)%3]; c=base[(i-1)%3]
        # cut corners
        pts.append((a[0]+(c[0]-a[0])*0.12, a[1]+(c[1]-a[1])*0.12))
        pts.append((a[0]+(b[0]-a[0])*0.12, a[1]+(b[1]-a[1])*0.12))
    return pts
def brilliant():
    return [(36,18),(92,18),(120,46),(64,118),(8,46)]
GEMS = [
 ("crystal_01_ruby",     heart,     "#FF2D55","#FFB3C4","#9E0026", (64,58), .52),
 ("crystal_02_sapphire", pear,      "#2F7BFF","#B5D4FF","#0A3A9E", (64,74), .5),
 ("crystal_03_emerald",  emerald,   "#17C468","#A6F5C8","#066B36", (64,64), .55),
 ("crystal_04_topaz",    lambda: circle(12,54,64,64,math.pi/12), "#FFB800","#FFF1A6","#C26A00", (64,64), .5),
 ("crystal_05_amethyst", trillion,  "#A24BE8","#E2C2FF","#561796", (64,76), .45),
 ("crystal_06_diamond",  brilliant, "#BDE8FF","#FFFFFF","#5E9CCB", (64,50), .5),
]
LIGHT = (-0.55,-0.83)
def svg(name, shape, base, light, dark, center, ts, extra=""):
    pts = shape(); cx, cy = center
    tab = [(cx+(x-cx)*ts, cy+(y-cy)*ts) for x,y in pts]
    P = lambda ps: " ".join("%.1f,%.1f"%p for p in ps)
    gid = name.split("_")[-1]
    o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">',
         '<defs>',
         f'<radialGradient id="b-{gid}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="{light}"/><stop offset=".45" stop-color="{base}"/><stop offset="1" stop-color="{dark}"/></radialGradient>',
         f'<linearGradient id="t-{gid}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".55" stop-color="{light}" stop-opacity=".55"/><stop offset="1" stop-color="{base}" stop-opacity=".2"/></linearGradient>',
         '</defs>',
         # ground shadow
         f'<ellipse cx="64" cy="121" rx="38" ry="5" fill="{INK}" opacity=".22"/>',
         f'<polygon points="{P(pts)}" fill="url(#b-{gid})" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>']
    n = len(pts)
    for i in range(n):
        a,b = pts[i], pts[(i+1)%n]; c,d = tab[(i+1)%n], tab[i]
        ex,ey = b[0]-a[0], b[1]-a[1]; L = math.hypot(ex,ey) or 1
        nx,ny = ey/L, -ex/L  # outward normal (clockwise in screen coords)
        mx,my = (a[0]+b[0])/2-cx, (a[1]+b[1])/2-cy
        if nx*mx+ny*my < 0: nx,ny = -nx,-ny
        lit = max(-1,min(1, nx*LIGHT[0]+ny*LIGHT[1]))
        col = hexmix(base, light, lit*0.8) if lit > 0 else hexmix(base, dark, -lit*0.75)
        o.append(f'<polygon points="{P([a,b,c,d])}" fill="{col}" fill-opacity=".9" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.2" stroke-linejoin="round"/>')
    o.append(f'<polygon points="{P(tab)}" fill="url(#t-{gid})" stroke="#ffffff" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/>')
    # star facets from table centre
    for x,y in tab[::2]:
        o.append(f'<line x1="{cx:.1f}" y1="{cy:.1f}" x2="{x:.1f}" y2="{y:.1f}" stroke="#ffffff" stroke-opacity=".22" stroke-width="1"/>')
    # rim re-stroke for crisp outline
    o.append(f'<polygon points="{P(pts)}" fill="none" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>')
    # gloss: crescent highlight top-left
    xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
    x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys); w=x1-x0; h=y1-y0
    gx, gy = (x0+w*0.40, y0+h*0.40) if 'amethyst' in name else (x0+w*0.30, y0+h*0.24)
    o.append(f'<ellipse cx="{gx:.1f}" cy="{gy:.1f}" rx="{w*0.15:.1f}" ry="{h*0.08:.1f}" transform="rotate(-35 {gx:.1f} {gy:.1f})" fill="#ffffff" opacity=".85"/>')
    o.append(f'<circle cx="{gx+w*0.17:.1f}" cy="{gy-h*0.02:.1f}" r="{w*0.035:.1f}" fill="#ffffff" opacity=".9"/>')
    # sparkle
    sx, sy, s = x0+w*0.78, y0+h*0.70, 7
    o.append(f'<path d="M{sx:.1f} {sy-s:.1f} Q{sx+1.5:.1f} {sy-1.5:.1f} {sx+s:.1f} {sy:.1f} Q{sx+1.5:.1f} {sy+1.5:.1f} {sx:.1f} {sy+s:.1f} Q{sx-1.5:.1f} {sy+1.5:.1f} {sx-s:.1f} {sy:.1f} Q{sx-1.5:.1f} {sy-1.5:.1f} {sx:.1f} {sy-s:.1f}Z" fill="#ffffff" opacity=".95"/>')
    o.append(extra)                # a world set adds its rim and motif here
    o.append('</svg>')
    return "".join(o)
if __name__ == "__main__":
    for g in GEMS:
        open(os.path.join(OUT, g[0]+".svg"), "w").write(svg(*g))
    print("ok")
