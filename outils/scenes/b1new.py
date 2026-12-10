from scene import *
import importlib, os
T='<text x="50" y="%s" text-anchor="middle" font-family="Arial" font-weight="900" font-size="%s" fill="%s">%s</text>'
X_INTER='<path d="M32 46 L68 78 M68 46 L32 78" stroke="#111" stroke-width="9" stroke-linecap="round"/>'
def S(**k): return Scene(cam=k.pop('cam',2.0),hor=k.pop('hor',160),**k)
sc={}
exec(open('q01b.py').read().replace("open('q01b.svg','w').write(s.svg())","sc['01']=s"))
def q02():
    s=S(); s.route(larg=7); s.arbres(-7,[25,35,50,70,100],taille=1.6); s.arbres(8,[30,45,70,110],taille=1.8,couleur='#2F5E2C')
    s.camion(1.8,15); s.panneau(4.8,10,rond_int(T%(64,42,'#111','60')),taille=0.9); s.retro(); return s
def q03():
    s=S(cam=1.6); s.route(larg=6)
    s.add(9001,s.bande(3,40,30,34,'#C9B98C'))   # chemin à droite
    s.arbres(-6,[30,50,80],taille=1.6); s.arbres(8,[45,70,110],taille=1.8,couleur='#2F5E2C')
    s.voiture(-1.5,70,'#F2F2F2',arriere=False)
    s.panneau(4.4,11,tri(X_INTER),taille=0.85,pan=panonceau('PASSAGE PROTÉGÉ',11)); s.retro(); return s
def q04():
    s=S(cam=0.6); s.ville(8)
    s.route(larg=8,ligne=None,bas_cote=None)
    s.voiture(2.9,14,'#7FA7C9'); s.voiture(3.0,30,'#B0B0B0'); s.voiture(-3,40,'#C0392B',arriere=False)
    s.deux_roues(-4.6,22,velo=False)
    s.panneau(5.0,9,'<circle cx="50" cy="50" r="44" fill="#1F5FC4" stroke="#D91E26" stroke-width="10"/><path d="M22 22 L78 78" stroke="#D91E26" stroke-width="10"/>',taille=0.85)
    s.retro(); return s
def q05():
    s=S(cam=1.4); s.route(larg=6,ligne=None); s.arbres(-8,[60,90],taille=1.4); s.arbres(9,[80],taille=1.4)
    s.panneau(4.2,12,tri('<path d="M30 52 H70 M30 64 H70 M34 46 V76 M44 46 V76 M56 46 V76 M66 46 V76" stroke="#111" stroke-width="4"/>'),taille=0.85,pan=panonceau('SIGNAL AUTOMATIQUE',9))
    s.retro(); return s
def q06():
    s=S(cam=1.6); s.route(larg=6.5,ligne='continue'); s.arbres(4.8,[18,24],taille=2.2,couleur='#4F6B3A'); s.arbres(-12,[60,90,140],taille=1.4)
    s.voiture(1.6,9,'#B8B8B0'); s.retro(); return s
def q07():
    s=S(cam=0.5); s.ville(7,ds_g=(30,45,70),ds_d=(40,60,90))
    s.route(larg=7,ligne=None,bas_cote=None)
    s.voiture(-2.4,16,'#E6E6E6'); s.camion(-2.4,32,'#7A5C3A','#9C7B4E'); s.voiture(2.6,20,'#F0F0F0')
    s.deux_roues(0.4,12,velo=True)
    s.panneau(4.3,10,rond_bleu('<circle cx="32" cy="60" r="12" fill="none" stroke="#fff" stroke-width="5"/><circle cx="68" cy="60" r="12" fill="none" stroke="#fff" stroke-width="5"/><path d="M32 60 L44 40 H62 L68 60 M44 40 L52 60 H32 M56 34 H66" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>'),taille=0.75)
    s.retro(); return s
def q08():
    s=S(cam=1.6,curve=-0.0032); s.route(larg=6.5); s.arbres(-8,[30,50,80,120],taille=1.6); s.arbres(8,[40,70,110,160],taille=1.8,couleur='#2F5E2C')
    s.panneau(4.4,11,tri('<path d="M58 80 V66 Q58 58 50 54 Q42 50 42 42 V28" stroke="#111" stroke-width="8" fill="none" stroke-linecap="round"/>'),taille=0.85,pan=panonceau('VIRAGES SUR 1 km',11))
    s.retro(); return s
def q09():
    s=S(cam=-2.0); s.route(larg=11,ligne='tirets',ligne_u=-1.8)
    s.add(9000,s.bande(5.5,5.8,4,300,'#FFFFFF'))
    s.voiture(-5,30,'#E8E8E8'); s.camion(-5,70,'#555','#3C6E9C')
    for d,u in ((14,3.6),(22,2.6),(30,1.6)):
        x,y=s.P(u,d); k=s.sc(d); w=2.6*PX*k; h=0.5*PX*k
        ch=''.join('<path d="M%.1f %.1f l%.1f %.1f l%.1f %.1f" stroke="#D91E26" stroke-width="%.1f" fill="none"/>'%(x-w/2+w*(i+0.7)/5,y-1.0*PX*k-h*0.1,-w*0.08,h*0.4,w*0.08,h*0.4,h*0.25) for i in range(5))
        s.add(d,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#8A8F98"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#8A8F98"/>'%(x-w/2,y-PX*k,4*k,PX*k,x+w/2-4*k,y-PX*k,4*k,PX*k)+
              '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#fff" stroke="#999" stroke-width="%.1f"/>'%(x-w/2,y-1.0*PX*k-h*0.1,w,h,k)+ch)
    s.arbres(-12,[40,60,90,130],taille=1.8,couleur='#2F5E2C'); s.arbres(12,[50,80,120],taille=1.8)
    s.retro(); return s
def q10():
    s=S(cam=1.8); s.route(larg=7); s.camion(1.8,12); s.arbres(8,[20,30,45,70],taille=1.6,couleur='#6D7A3C'); s.arbres(-9,[50,90],taille=1.4)
    s.retro_voiture(); return s
def q11():
    s=S(cam=1.4); s.route(larg=5.5,ligne=None,rives=False,couleur='#6F7276',bas_cote='#8A7650'); s.foret()
    s.deux_roues(1.4,9,velo=True); s.retro(); return s
def q12():
    s=S(cam=1.8); s.route(larg=7,ligne='tirets'); s.add(9000,s.bande(-0.08,0.08,4,20,'#F2C230'))
    s.voiture(1.8,13,'#E7DCC0'); s.arbres(-8,[40,60,90],taille=1.6); s.arbres(9,[60,90,130],taille=1.6,couleur='#2F5E2C')
    s.panneau(5,16,'<rect x="4" y="12" width="92" height="76" rx="6" fill="#fff" stroke="#111" stroke-width="3"/><path d="M50 82 V24 M50 52 H20 M50 40 H80" stroke="#111" stroke-width="6"/><path d="M14 52 l8 -5 v10z M86 40 l-8 -5 v10z M50 18 l-5 8 h10z" fill="#111"/>',taille=1.0)
    s.retro(); return s
def q13():
    s=S(cam=1.6,nuit=True); s.route(larg=9,couleur='#2E3138',ligne='tirets',bas_cote=None)
    s.add(9999,s.bande(4.5,8,3.5,300,'#3A3D44')+s.bande(-8,-4.5,3.5,300,'#3A3D44'))
    s.lampadaires(-5,[12,22,35,55,85,130],nuit=True); s.lampadaires(5,[16,28,45,70,110],nuit=True)
    s.voiture(-2,40,'#888',arriere=False)
    x,y=s.P(-2,40); k=s.sc(40); s.add(39.9,'<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFF6C9" opacity=".6"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFF6C9" opacity=".6"/>'%(x-70*k,y-58*k,30*k,x+70*k,y-58*k,30*k))
    s.retro(); return s
def q14():
    s=S(cam=1.5,curve=0.004); s.route(larg=6.5,ligne=None); s.foret(u=5,ds=[16,22,30,40,55,75,100,140])
    s.panneau(4.2,8,tri(X_INTER),taille=0.85); s.retro(); return s
def q15():
    s=S(cam=-1.8); s.route(larg=8,ligne='tirets'); s.add(9000,s.bande(-6,-4.2,4,300,'#A9A9A9'))
    s.arbres(10,[40,60,90],taille=1.6)
    s.panneau(5,12,tri('<path d="M36 58 h22 l6 10 h-34z" fill="#111"/><path d="M30 78 q5 -6 10 0 t10 0 M50 78 q5 -6 10 0 t10 0" stroke="#111" stroke-width="3" fill="none"/>'),taille=0.85,pan=panonceau('PLUIE',15))
    s.retro(); return s
def q16():
    s=S(cam=1.5,curve=-0.005); s.route(larg=5.5,ligne=None); s.camion(1.5,22,'#5A5A3A','#6E6E48')
    s.arbres(-6,[14,20],taille=1.6); s.arbres(9,[30,50],taille=1.4); s.retro(); return s
def q17():
    s=S(cam=-2.2); s.route(larg=12,ligne=None)
    s.add(9000,s.bande(-0.6,-0.45,4,300,'#fff')+s.bande(0.45,0.6,4,300,'#fff')+s.bande(-4.4,-4.25,4,300,'#fff'))
    d=4.5
    while d<200:
        s.add(9000,s.poly([s.P(-0.5,d),s.P(0.5,d+0.9),s.P(0.5,d+1.6),s.P(-0.5,d+0.7)],'#fff')); d*=1.25
    s.retro(); return s
def q18():
    s=S(cam=-1.0,curve=0.004); s.route(larg=7,ligne=None); s.glissiere(4.2,8,120)
    s.voiture(-3,40,'#B03A2E',arriere=False)
    s.panneau(5.4,14,'<rect x="10" y="4" width="80" height="92" rx="6" fill="#1F5FC4"/><path d="M38 90 L44 46 H56 L62 90 Z M26 40 H74 M46 40 L44 14 M54 40 L56 14" stroke="#fff" stroke-width="6" fill="#fff"/>',taille=0.85)
    s.retro(); return s
def q19():
    s=S(cam=1.0,curve=-0.002); s.ville(8,ds_g=(20,32,50,80),ds_d=(40,60,90))
    s.route(larg=8,ligne=None,bas_cote=None)
    s.voiture(3.0,12,'#9FB3C5'); s.camion(-1.8,60,'#2F5E8E','#3F7BB2')
    s.panneau(5.0,10,tri('<rect x="40" y="30" width="20" height="52" rx="4" fill="#111"/><circle cx="50" cy="40" r="5" fill="#D91E26"/><circle cx="50" cy="56" r="5" fill="#F2C230"/><circle cx="50" cy="72" r="5" fill="#2E9E4F"/>'),taille=0.85)
    s.retro(); return s
def q20():
    s=S(cam=1.3,curve=0.003); s.route(larg=5,ligne=None,rives=False,couleur='#A89A82',bas_cote='#7A6A4E'); s.foret(u=4)
    s.retro(); return s
def q23():
    s=S(cam=-0.8); s.ville(9,ds_g=(16,26,40,60,90),ds_d=(14,24,38,56,85))
    s.route(larg=9,ligne=None,bas_cote=None)
    d=6
    while d<60:
        s.add(9000,s.poly([s.P(2.2,d),s.P(4.5,d),s.P(4.5,d+0.15),s.P(2.2,d+0.15)],'#F2F2F2')); d+=5.5
    s.add(9000,s.bande(2.15,2.3,6,60,'#F2F2F2'))
    s.voiture(3.2,26,'#BFB6A6'); s.voiture(-1.5,50,'#777',arriere=False); s.retro(); return s
def q24():
    s=S(cam=2.3); s.route(larg=9,ligne='tirets',bas_cote='#B9B5AC'); s.arbres(-8,[30,45,70],taille=1.6,couleur='#4F6B3A'); s.arbres(8,[25,40,60,90],taille=1.4)
    s.voiture(-2.2,22,'#F2F2F2',arriere=False); s.voiture(-2.2,40,'#D8A24A',arriere=False); s.camion(-6,30,'#2F5E8E','#3F7BB2')
    s.lampadaires(5.4,[18,40,80]); s.retro(); return s
def q25():
    s=S(cam=1.6); s.ville(8,ds_g=(20,30,45,70),ds_d=(36,52,80),trott=3)
    s.route(larg=8,ligne=None,bas_cote=None,dmax=13)
    s.add(9000,s.bande(-60,60,13,21,'#6B7078')); s.add(8999,s.bande(-4,4,21,300,'#6B7078'))
    for u in (-3,-1,1,3): s.add(9000,s.bande(u-0.4,u+0.4,9,11.5,'#F2F2F2'))
    s.camion(0.6,24,'#2E4A3A','#3D6B4F'); s.voiture_cote(7.5,16,'#F2F2F2',vers=-1)
    s.retro(); return s

def n03():
    s=S(cam=1.6); s.route(larg=6.5)
    s.add(9001,s.bande(-40,-3.25,26,31,'#6B7078')+s.bande(3.25,40,26,31,'#6B7078'))
    s.arbres(-8,[40,60,90],taille=1.6); s.arbres(8,[45,70,110],taille=1.8,couleur='#2F5E2C')
    s.voiture_cote(-12,28.5,'#C0392B',vers=1)
    s.panneau(4.4,11,tri('<path d="M50 30 V82" stroke="#111" stroke-width="10"/><path d="M28 58 H72" stroke="#111" stroke-width="5"/>'),taille=0.85); s.retro(); return s
def n05():
    s=S(cam=1.4); s.route(larg=6,ligne=None); s.arbres(-8,[60,90],taille=1.4); s.arbres(9,[80],taille=1.4)
    s.add(9001,s.bande(-30,30,22,23,'#8A7E70')+s.bande(-30,30,22.15,22.3,'#555')+s.bande(-30,30,22.7,22.85,'#555'))
    x,y=s.P(3.4,20.5); k=s.sc(20.5)
    s.add(20.5,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#555"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#fff" stroke="#D91E26" stroke-width="%.1f" stroke-dasharray="%.1f %.1f"/>'%(x-6*k,y-130*k,12*k,130*k,x-400*k,y-120*k,400*k,18*k,6*k,40*k,40*k))
    s.panneau(4.2,12,tri('<path d="M24 78 H76 M30 78 V50 M30 52 L72 40" stroke="#111" stroke-width="5" fill="none"/><rect x="36" y="44" width="34" height="6" fill="#111" transform="rotate(-16 53 47)"/>'),taille=0.85)
    s.retro(); return s
def n25():
    s=S(cam=1.6); s.route(larg=7)
    x,y=s.P(0,45); k=s.sc(45)
    s.add(9001,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#6B7078"/>'%(x,y,2600*k,330*k))
    s.add(45,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#6E9A4A" stroke="#E6E6E6" stroke-width="%.1f"/>'%(x,y,1300*k,160*k,12*k))
    s.arbres(0,[48],taille=1.4)
    s.voiture_cote(-17,40,'#2F6FB0',vers=1)
    s.add(9000,s.bande(0.1,3.4,20,20.3,'#fff'))
    s.panneau(4.4,10,tri('<g fill="none" stroke="#111" stroke-width="5"><path d="M38 44 A16 16 0 0 1 64 46"/><path d="M66 60 A16 16 0 0 1 44 72"/><path d="M36 66 A16 16 0 0 1 36 50"/></g><path d="M62 38 l6 9 l-10 2z M48 76 l-10 -1 l6 -8z M30 50 l3 -10 l6 8z" fill="#111"/>'),taille=0.85)
    s.retro(); return s

for n,f in [('n03',n03),('n05',n05),('n25',n25),('02',q02),('03',q03),('04',q04),('05',q05),('06',q06),('07',q07),('08',q08),('09',q09),('10',q10),('11',q11),('12',q12),('13',q13),('14',q14),('15',q15),('16',q16),('17',q17),('18',q18),('19',q19),('20',q20),('23',q23),('24',q24),('25',q25)]:
    sc[n]=f()
os.makedirs('out2',exist_ok=True)
for n,s in sc.items(): open('out2/%s.svg'%n,'w').write(s.svg())
print(sorted(sc))
