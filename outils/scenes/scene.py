# Générateur de scènes routières (vue conducteur) en SVG — dessins originaux SUNU CODE SN.
import math
W,H=860,494
HOR=205; YB=430; K=4.0          # horizon, bas de la route visible, distance de référence (m)
PX=110                           # pixels par mètre à d=K

class Scene:
    def __init__(s, cam=0.0, curve=0.0, nuit=False, ville=False, hors=None, hor=205):
        s.hor=hor; s.cam=cam; s.c=curve; s.nuit=nuit; s.en_ville=ville; s.items=[]; s.top=[]; s.defs=[]
    def sc(s,d): return K/d
    def y(s,d): return s.hor+(YB-s.hor)*s.sc(d)
    def off(s,d): return s.c*d*d/2
    def x(s,u,d): return W/2+(u-s.cam-s.off(d))*PX*s.sc(d)
    def P(s,u,d): return (s.x(u,d),s.y(d))
    def add(s,d,svg): s.items.append((d,svg))
    def poly(s,pts,fill,extra=''):
        return '<polygon points="%s" fill="%s" %s/>'%(' '.join('%.1f,%.1f'%p for p in pts),fill,extra)
    def bande(s,u0,u1,d0,d1,fill,n=40,extra=''):
        ds=[d0*(d1/d0)**(i/n) for i in range(n+1)]
        pts=[s.P(u0,d) for d in ds]+[s.P(u1,d) for d in reversed(ds)]
        return s.poly(pts,fill,extra)
    # ---- éléments ----
    def route(s,larg=7.0,bord=None,dmax=300,couleur='#6B7078',ligne='tirets',ligne_u=0.0,rives=True,bas_cote='#C9B98C'):
        g=[]
        if bas_cote: g.append(s.bande(-larg/2-1.2,larg/2+1.2,K*0.9,dmax,bas_cote))
        g.append(s.bande(-larg/2,larg/2,K*0.9,dmax,couleur))
        g.append(s.bande(-larg/2,larg/2,K*0.9,dmax,'url(#voile)'))
        if rives:
            for u in (-larg/2+0.15,larg/2-0.15): g.append(s.bande(u-0.08,u+0.08,K*0.9,dmax,'#F2F2F2'))
        if ligne=='continue': g.append(s.bande(ligne_u-0.08,ligne_u+0.08,K*0.9,dmax,'#FFFFFF'))
        elif ligne=='tirets':
            d=K*0.9
            while d<dmax:
                g.append(s.bande(ligne_u-0.07,ligne_u+0.07,d,d+3,'#FFFFFF',n=4)); d+=10
        s.add(10000,''.join(g))
    def ciel(s):
        v='<defs><linearGradient id="voile" x1="0" y1="%d" x2="0" y2="440" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="%s"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient></defs>'%(s.hor,'0' if s.nuit else '.35')
        return v+s.ciel0()
    def ciel0(s):
        if s.nuit:
            return ('<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1430"/><stop offset="1" stop-color="#26304F"/></linearGradient></defs>'
                    '<rect width="%d" height="%d" fill="url(#ciel)"/><rect y="%d" width="%d" height="%d" fill="#1B1F27"/>'%(W,s.hor+2,s.hor,W,H-s.hor))
        return ('<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB6E8"/><stop offset="1" stop-color="#D7EAF7"/></linearGradient>'
                '<linearGradient id="herbe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FA35A"/><stop offset="1" stop-color="#5E8A3C"/></linearGradient></defs>'
                '<rect width="%d" height="%d" fill="url(#ciel)"/><rect y="%d" width="%d" height="%d" fill="url(#herbe)"/>'%(W,s.hor+2,s.hor,W,H-s.hor))
    def arbres(s,u,ds,taille=1.0,couleur='#3E7A3A'):
        for d in ds:
            x,y=s.P(u,d); k=s.sc(d)*taille
            s.add(d,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#6B4E2E"/>'%(x-12*k,y-200*k,24*k,200*k)+
                  '<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s"/><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#4E8F46" opacity=".8"/>'%(x,y-280*k,140*k,150*k,couleur,x-30*k,y-310*k,80*k,90*k))
    def maisons(s,u,ds,cote=1,coul=('#E9DCC7','#D8C6A8','#EFE7DA')):
        for i,d in enumerate(ds):
            k=s.sc(d); x,y=s.P(u,d); w=520*k; h=(420+80*(i%2))*k
            x0=x if cote>0 else x-w
            c=coul[i%len(coul)]
            win=''.join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#5D7590"/>'%(x0+(60+j*150)*k,y-h+(70+r*170)*k,70*k,90*k) for j in range(3) for r in range(2))
            s.add(d,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" stroke="#B9A88C" stroke-width="%.1f"/>'%(x0,y-h,w,h,c,2*k)+win+
                  '<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="#A0522D"/>'%(x0-10*k,y-h,x0+w/2,y-h-110*k,x0+w+10*k,y-h))
    def trottoir(s,u0,u1,d0=3.5,d1=300):
        s.add(9999,s.bande(u0,u1,d0,d1,'#B8B4AA')+s.bande(min(u0,u1)if u0<0 else u0, (min(u0,u1)if u0<0 else u0)+0.12 if u0>=0 else max(u0,u1),d0,d1,'#E4E1D8') if False else s.bande(u0,u1,d0,d1,'#B8B4AA'))
    def poteau(s,u,d,h=2.3):
        x,y=s.P(u,d); k=s.sc(d)
        return '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#8A8F98"/>'%(x-4*k,y-h*PX*k,8*k,h*PX*k),x,y-h*PX*k,k
    def panneau(s,u,d,svg,taille=0.9,h=2.3,pan=None):
        taille*=1.8; h*=1.25
        # svg : contenu dans un viewBox 0 0 100 100
        p,x,y,k=s.poteau(u,d,h); t=taille*PX*k
        g=p+'<g transform="translate(%.1f %.1f) scale(%.3f)">%s</g>'%(x-t/2,y-t*0.55,t/100,svg)
        if pan: g+='<g transform="translate(%.1f %.1f) scale(%.3f)">%s</g>'%(x-t/2,y+t*0.47,t/100,pan)
        s.add(d,g)
    def voiture(s,u,d,coul='#3D6FB6',arriere=True,larg=1.7):
        x,y=s.P(u,d); k=s.sc(d)*larg/1.7; w=187*k; h=150*k
        g=('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".28"/>'%(x,y-2*k,w*0.56,12*k)+'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s"/>'%(x-w/2,y-h*0.62,w,h*0.5,14*k,coul)+
           '<path d="M%.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f Z" fill="%s"/>'%(x-w*0.42,y-h*0.6,x-w*0.32,y-h*0.98,x-w*0.3,y-h,x-w*0.2,y-h,x+w*0.2,y-h,x+w*0.3,y-h,x+w*0.32,y-h*0.98,coul)+
           '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z" fill="#2B3440"/>'%(x-w*0.36,y-h*0.62,x-w*0.27,y-h*0.92,x+w*0.27,y-h*0.92,x+w*0.36,y-h*0.62)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>'%(x-w*0.46,y-h*0.42,w*0.16,h*0.09,'#D42A2A' if arriere else '#FFF6C9')+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>'%(x+w*0.3,y-h*0.42,w*0.16,h*0.09,'#D42A2A' if arriere else '#FFF6C9')+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#F4F4F4" stroke="#333" stroke-width="%.1f"/>'%(x-w*0.13,y-h*0.32,w*0.26,h*0.09,k)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1D1D1D"/>'%(x-w*0.44,y-h*0.14,w*0.18,h*0.14,4*k)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1D1D1D"/>'%(x+w*0.26,y-h*0.14,w*0.18,h*0.14,4*k))
        s.add(d,g)
    def voiture_cote(s,u,d,coul='#F2F2F2',vers=-1):
        x,y=s.P(u,d); k=s.sc(d); L=420*k; h=150*k
        g=('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".25"/>'%(x,y-2*k,L*0.52,12*k)+'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s" stroke="#999" stroke-width="%.1f"/>'%(x-L/2,y-h*0.7,L,h*0.45,14*k,coul,1.5*k)+
           '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z" fill="%s" stroke="#999" stroke-width="%.1f"/>'%(x-L*0.3,y-h*0.7,x-L*0.2,y-h*1.05,x+L*0.22,y-h*1.05,x+L*0.32,y-h*0.7,coul,1.5*k)+
           '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z" fill="#3A4656"/>'%(x-L*0.25,y-h*0.72,x-L*0.18,y-h*0.98,x+L*0.2,y-h*0.98,x+L*0.27,y-h*0.72)+
           '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#1D1D1D"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#1D1D1D"/>'%(x-L*0.3,y-h*0.22,h*0.22,x+L*0.3,y-h*0.22,h*0.22)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#FFF6C9"/>'%((x-L/2) if vers<0 else (x+L/2-L*0.05),y-h*0.6,L*0.05,h*0.1))
        s.add(d,g)
    def camion(s,u,d,coul='#2F6E9E',bache='#4E86B8'):
        x,y=s.P(u,d); k=s.sc(d); w=250*k; h=380*k
        g=('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".28"/>'%(x,y-2*k,w*0.58,14*k)+'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s" stroke="#244E70" stroke-width="%.1f"/>'%(x-w/2,y-h,w,h*0.82,6*k,bache,2*k)+
           ''.join('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#3A6F9C" stroke-width="%.1f"/>'%(x-w/2+i*w/4,y-h,x-w/2+i*w/4,y-h*0.18,2*k) for i in range(1,4))+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#333"/>'%(x-w/2,y-h*0.18,w,h*0.06)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#D42A2A"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#D42A2A"/>'%(x-w*0.47,y-h*0.17,w*0.12,h*0.04,x+w*0.35,y-h*0.17,w*0.12,h*0.04)+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#1D1D1D"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#1D1D1D"/>'%(x-w*0.46,y-h*0.12,w*0.22,h*0.12,x+w*0.24,y-h*0.12,w*0.22,h*0.12))
        s.add(d,g)
    def deux_roues(s,u,d,velo=True):
        x,y=s.P(u,d); k=s.sc(d)
        g=('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1D1D1D"/>'%(x-9*k,y-75*k,18*k,75*k,8*k)+
           '<path d="M%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f Z" fill="%s"/>'%(x-40*k,y-70*k,x-48*k,y-170*k,x-20*k,y-185*k,x+20*k,y-185*k,x+48*k,y-170*k,x+40*k,y-70*k,'#7A5C3A' if velo else '#2B2B2B')+
           '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>'%(x,y-212*k,26*k,'#E0B98F' if velo else '#222')+
           ('' if velo else '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#6F6F6F"/>'%(x-34*k,y-95*k,68*k,40*k,6*k))+
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#D42A2A"/>'%(x-8*k,y-62*k,16*k,8*k))
        s.add(d,g)
    def retro(s,contenu=''):
        s.top.append('<g><rect x="345" y="8" width="170" height="58" rx="14" fill="#1A1A1A"/><clipPath id="rv"><rect x="352" y="14" width="156" height="46" rx="10"/></clipPath>'
                     '<g clip-path="url(#rv)"><rect x="352" y="14" width="156" height="46" fill="#9DB7CF"/><rect x="352" y="40" width="156" height="20" fill="#6B7078"/>%s</g></g>'%contenu)
    def tableau(s):
        return ('<path d="M0 %d Q430 %d 860 %d L860 494 L0 494 Z" fill="#23262B"/>'%(YB+18,YB-14,YB+18)+
                '<path d="M0 %d Q430 %d 860 %d" stroke="#3A3E45" stroke-width="5" fill="none"/>'%(YB+18,YB-14,YB+18)+
                '<path d="M90 494 Q215 380 340 494" stroke="#111" stroke-width="22" fill="none" stroke-linecap="round"/>')
    def svg(s):
        corps=''.join(v for d,v in sorted(s.items,key=lambda t:-t[0]))
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">'%(W,H,W,H)+s.ciel()+corps+s.tableau()+''.join(s.top)+'</svg>')

# ---- panneaux (viewBox 100) ----
def tri(x,fond='#FFFFFF'): return '<polygon points="50,6 96,88 4,88" fill="%s" stroke="#D91E26" stroke-width="9" stroke-linejoin="round"/>'%fond+x
def rond_int(x): return '<circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="#D91E26" stroke-width="10"/>'+x
def rond_bleu(x): return '<circle cx="50" cy="50" r="46" fill="#1F5FC4"/>'+x
def panonceau(txt,size=15): return '<rect x="2" y="2" width="96" height="30" rx="3" fill="#FFFFFF" stroke="#111" stroke-width="3"/><text x="50" y="22" text-anchor="middle" font-family="Arial" font-weight="700" font-size="%d">%s</text>'%(size,txt)
STOP='<polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#D91E26" stroke="#fff" stroke-width="4"/><text x="50" y="62" text-anchor="middle" font-family="Arial" font-weight="900" font-size="31" fill="#fff">STOP</text>'

def glissiere(s,u,d0,d1):
    g=s.bande(u-0.05,u+0.05,d0,d1,'#9AA0A8')
    pts_top=[]; pts_bot=[]
    ds=[d0*(d1/d0)**(i/40) for i in range(41)]
    for d in ds:
        x,y=s.P(u,d); k=s.sc(d); pts_top.append((x,y-80*k)); pts_bot.append((x,y-50*k))
    g+=s.poly(pts_top+pts_bot[::-1],'#C3C8CE','stroke="#8D939B" stroke-width="1"')
    d=d0
    while d<d1:
        x,y=s.P(u,d); k=s.sc(d); g+='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#7D838B"/>'%(x-4*k,y-85*k,8*k,85*k); d*=1.15
    s.add(d0-0.01,g)
Scene.glissiere=glissiere
def fleche_dir(s,u,d,txt,coul='#F2C230',txtc='#111',vers=1,larg=2.6,h=2.0):
    x,y=s.P(u,d); k=s.sc(d); L=larg*PX*k; ht=0.6*PX*k; yb=y-h*PX*k
    if vers>0: pts=[(x,yb),(x+L*0.8,yb),(x+L,yb+ht/2),(x+L*0.8,yb+ht),(x,yb+ht)]
    else: pts=[(x,yb),(x-L*0.8,yb),(x-L,yb+ht/2),(x-L*0.8,yb+ht),(x,yb+ht)]
    g='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#8A8F98"/>'%(x+(4 if vers>0 else -10)*k,yb,6*k,h*PX*k)
    g+=s.poly(pts,coul,'stroke="#222" stroke-width="%.1f"'%(1.5*k))
    tx=x+L*0.42*vers
    g+='<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Arial" font-weight="700" font-size="%.1f" fill="%s">%s</text>'%(tx,yb+ht*0.68,ht*0.5,txtc,txt)
    s.add(d,g)
Scene.fleche_dir=fleche_dir
def immeuble(s,u,d,larg=9,haut=12,coul='#D9CDB8',cote=-1):
    k=s.sc(d); x,y=s.P(u,d); w=larg*PX*k; h=haut*PX*k; x0=x-w if cote<0 else x
    win=''.join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#4F6680"/>'%(x0+w*(0.1+j*0.22),y-h+h*(0.1+r*0.22),w*0.1,h*0.12) for j in range(4) for r in range(4))
    s.add(d,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>'%(x0,y-h,w,h,coul)+win+'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#7A6A55"/>'%(x0-2*k,y-h-8*k,w+4*k,10*k))
Scene.immeuble=immeuble

def ville(s,larg,ds_g=(14,24,36,52,75,110),ds_d=(16,27,40,58,85,120),trott=2.5):
    s.add(9999,s.bande(-larg/2-trott,-larg/2,3.5,300,'#B9B5AC')+s.bande(larg/2,larg/2+trott,3.5,300,'#B9B5AC')+
          s.bande(-larg/2-0.15,-larg/2,3.5,300,'#E8E5DD')+s.bande(larg/2,larg/2+0.15,3.5,300,'#E8E5DD'))
    cols=['#E7D9C2','#D9C7A6','#EDE3D3','#CFC2AE','#E2D3BC']
    for i,d in enumerate(ds_g): s.immeuble(-larg/2-trott,d,larg=8,haut=9+3*(i%3),coul=cols[i%5],cote=-1)
    for i,d in enumerate(ds_d): s.immeuble(larg/2+trott,d,larg=8,haut=10+3*((i+1)%3),coul=cols[(i+2)%5],cote=1)
Scene.ville=ville
def lampadaires(s,u,ds,nuit=False):
    for d in ds:
        x,y=s.P(u,d); k=s.sc(d); h=8*PX*k
        g='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#5B6068"/>'%(x-5*k,y-h,10*k,h)
        dx=-60*k if u>0 else 60*k
        g+='<path d="M%.1f %.1f Q%.1f %.1f %.1f %.1f" stroke="#5B6068" stroke-width="%.1f" fill="none"/>'%(x,y-h,x,y-h-30*k,x+dx,y-h-20*k,8*k)
        if nuit: g+='<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFE9A8" opacity=".35"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFF4C8"/>'%(x+dx,y-h-10*k,70*k,x+dx,y-h-12*k,14*k)
        s.add(d,g)
Scene.lampadaires=lampadaires
def retro_voiture(s):
    s.retro('<rect x="395" y="30" width="70" height="26" rx="6" fill="#E9E9E9"/><rect x="405" y="22" width="50" height="12" rx="4" fill="#E9E9E9"/><rect x="408" y="24" width="44" height="9" fill="#33404F"/>'
            '<rect x="398" y="40" width="12" height="6" fill="#FFF6C9"/><rect x="450" y="40" width="12" height="6" fill="#FFF6C9"/>')
Scene.retro_voiture=retro_voiture
def herbe_cote(s,u0,u1,d0,d1,coul='#6E9A4A'): s.add(9998,s.bande(u0,u1,d0,d1,coul))
Scene.herbe_cote=herbe_cote
def foret(s,cote_g=True,cote_d=True,ds=None,u=5):
    ds=ds or [8,11,15,20,27,36,48,65,90,130]
    for i,d in enumerate(ds):
        if cote_g: s.arbres(-u-(i%3),[d],taille=2.2,couleur=['#2F5E2C','#3B6F35','#28512A'][i%3])
        if cote_d: s.arbres(u+(i%2),[d*1.1],taille=2.2,couleur=['#3B6F35','#2F5E2C','#28512A'][i%3])
Scene.foret=foret
