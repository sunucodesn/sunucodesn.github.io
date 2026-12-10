from scene import *
import os
T='<text x="50" y="%s" text-anchor="middle" font-family="Arial" font-weight="900" font-size="%s" fill="%s">%s</text>'
def S(**k): return Scene(cam=k.pop('cam',2.0),hor=k.pop('hor',160),**k)
def feu(s,u,d,couleur='rouge',h=3.2):
    x,y=s.P(u,d); k=s.sc(d); H=h*PX*k; w=34*k; hb=100*k
    on={'rouge':0,'orange':1,'vert':2}[couleur]; cols=['#E3262E','#F2A900','#1FA352']
    g='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#4A4F57"/>'%(x-5*k,y-H,10*k,H)
    g+='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1D1F23"/>'%(x-w/2,y-H-hb,w,hb,6*k)
    for i in range(3):
        g+='<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>'%(x,y-H-hb+(17+i*32)*k,12*k,cols[i] if i==on else '#3A3D42')
        if i==on: g+='<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" opacity=".3"/>'%(x,y-H-hb+(17+i*32)*k,26*k,cols[i])
    s.add(d,g)
def pieton(s,u,d,coul='#C0392B'):
    x,y=s.P(u,d); k=s.sc(d)
    s.add(d,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".2"/>'%(x,y,40*k,8*k)+
          '<path d="M%.1f %.1f L%.1f %.1f M%.1f %.1f L%.1f %.1f" stroke="#2B2B2B" stroke-width="%.1f" stroke-linecap="round"/>'%(x,y-90*k,x-25*k,y,x,y-90*k,x+25*k,y-4*k,14*k)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s"/>'%(x-22*k,y-180*k,44*k,95*k,14*k,coul)+
          '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#7A5230"/>'%(x,y-200*k,20*k))
def zebra(s,d0,d1,u0=-3.5,u1=3.5):
    g=''; u=u0+0.3
    while u<u1-0.3: g+=s.bande(u,u+0.5,d0,d1,'#F4F4F4',n=6); u+=1.0
    s.add(9000,g)
def bus(s,u,d,coul='#F2C230'):
    x,y=s.P(u,d); k=s.sc(d); w=260*k; h=320*k
    s.add(d,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".25"/>'%(x,y,w*0.6,12*k)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s"/>'%(x-w/2,y-h,w,h*0.9,14*k,coul)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#2B3440"/>'%(x-w*0.42,y-h*0.92,w*0.84,h*0.32)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#2B3440"/>'%(x-w*0.3,y-h*0.5,w*0.6,h*0.12)+
          '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Arial" font-weight="700" font-size="%.1f" fill="#fff">BUS</text>'%(x,y-h*0.41,h*0.09)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#D42A2A"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#D42A2A"/>'%(x-w*0.46,y-h*0.25,w*0.1,h*0.06,x+w*0.36,y-h*0.25,w*0.1,h*0.06)+
          '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#1D1D1D"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#1D1D1D"/>'%(x-w*0.44,y-h*0.1,w*0.2,h*0.1,x+w*0.24,y-h*0.1,w*0.2,h*0.1))
def triangle_route(s,u,d):
    x,y=s.P(u,d); k=s.sc(d)
    s.add(d,'<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="none" stroke="#E3262E" stroke-width="%.1f"/>'%(x,y-90*k,x-50*k,y,x+50*k,y,14*k))
def entree_ville(s,u,d,nom):
    p,x,y,k=s.poteau(u,d,2.4); w=2.2*PX*k*1.8; h=0.8*PX*k*1.8
    s.add(d,p+'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#fff" stroke="#D91E26" stroke-width="%.1f"/>'%(x-w/2,y-h,w,h,h*0.1)+
          '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Arial" font-weight="900" font-size="%.1f" fill="#111">%s</text>'%(x,y-h*0.32,h*0.42,nom))
SENS_INT='<circle cx="50" cy="50" r="46" fill="#D91E26"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>'
CEDEZ='<polygon points="6,8 94,8 50,90" fill="#fff" stroke="#D91E26" stroke-width="10" stroke-linejoin="round"/>'
def rond(x): return rond_int(x)
DEP_INT=rond_int('<path d="M28 66 h16 v-14 l-3 -8 h-10 l-3 8z" fill="#D91E26"/><path d="M56 66 h16 v-14 l-3 -8 h-10 l-3 8z" fill="#111"/>')
NO_GAUCHE=rond_int('<path d="M60 76 V48 Q60 38 50 38 H38" stroke="#111" stroke-width="8" fill="none"/><path d="M40 28 L26 38 L40 48z" fill="#111"/><path d="M22 22 L78 78" stroke="#D91E26" stroke-width="9"/>')
OBL_DROITE=rond_bleu('<path d="M36 76 V50 Q36 40 46 40 H60" stroke="#fff" stroke-width="9" fill="none"/><path d="M58 28 L76 40 L58 52z" fill="#fff"/>')
SENS_UNIQUE='<rect x="6" y="6" width="88" height="88" rx="8" fill="#1F5FC4"/><path d="M50 82 V36" stroke="#fff" stroke-width="14"/><path d="M30 42 L50 16 L70 42z" fill="#fff"/>'
RETRECIE=tri('<path d="M38 82 V70 L44 60 V40 M62 82 V70 L56 60 V40" stroke="#111" stroke-width="6" fill="none"/>')
VACHE=tri('<path d="M26 64 h32 l6 -6 h6 l-2 8 l-6 4 v12 h-5 v-8 h-22 v8 h-5 v-8 q-6 -3 -4 -10z" fill="#111"/>')
ENFANTS=tri('<circle cx="42" cy="40" r="5" fill="#111"/><path d="M42 46 L40 62 L34 76 M40 62 L46 76 M41 50 L34 58 M41 50 L50 56" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="50" r="4" fill="#111"/><path d="M60 55 L59 66 L55 76 M59 66 L63 76" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>')
FIN60='<circle cx="50" cy="50" r="45" fill="#fff" stroke="#111" stroke-width="2"/>'+T%(64,40,'#9A9A9A','60')+'<path d="M22 78 L78 22" stroke="#111" stroke-width="6"/>'
sc={}
def q01():
    s=S(cam=0.4); s.ville(8,ds_g=(14,24,38),ds_d=(14,26,40)); s.route(larg=8,ligne=None,bas_cote=None)
    s.voiture(-2,40,'#777',arriere=False); s.panneau(4.8,9,SENS_INT,taille=0.85); s.panneau(-4.8,9.5,SENS_INT,taille=0.85); s.retro(); return s
def q02():
    s=S(cam=1.6); s.ville(8,ds_g=(20,30,45),ds_d=(22,34,50)); s.route(larg=8,ligne='tirets',bas_cote=None)
    zebra(s,12,15,-4,4); pieton(s,0.8,13.4); s.retro(); return s
def q03():
    s=S(cam=1.6); s.ville(8,ds_g=(26,40),ds_d=(26,40)); s.route(larg=8,ligne='tirets',bas_cote=None,dmax=15)
    s.add(9000,s.bande(-60,60,15,23,'#6B7078')); s.add(8999,s.bande(-4,4,23,300,'#6B7078'))
    s.add(14,s.bande(0.1,3.9,14,14.4,'#fff')); feu(s,4.6,13,'rouge'); s.voiture_cote(-10,19,'#2F6FB0',vers=1); s.retro(); return s
def q04():
    s=S(cam=1.6); s.ville(8,ds_g=(20,32),ds_d=(20,32)); s.route(larg=8,ligne='tirets',bas_cote=None,dmax=11)
    s.add(9000,s.bande(-60,60,11,19,'#6B7078')); s.add(8999,s.bande(-4,4,19,300,'#6B7078'))
    s.add(10,s.bande(0.1,3.9,10,10.4,'#fff')); feu(s,4.6,9,'orange'); s.retro(); return s
def q05():
    s=S(cam=1.6); s.route(larg=7); s.voiture(1.7,14,'#C0392B'); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(8,[40,60,90],taille=1.6,couleur='#2F5E2C')
    s.panneau(4.6,10,DEP_INT,taille=0.85); s.retro(); return s
def q06():
    s=S(cam=1.6); s.ville(8,ds_g=(18,30,46),ds_d=(24,38)); s.route(larg=8,ligne='tirets',bas_cote=None)
    s.panneau(4.8,10,rond_int(T%(64,42,'#111','30')),taille=0.8,pan=None); s.panneau(4.8,16,ENFANTS,taille=0.8); s.retro(); return s
def q07():
    s=S(cam=1.6); s.route(larg=6.5,dmax=16); s.add(9000,s.bande(-60,60,16,23,'#6B7078')); s.add(8999,s.bande(-3.3,3.3,23,300,'#6B7078'))
    s.add(15,s.bande(0.1,3.2,15.4,15.7,'#fff')); s.arbres(-9,[30,45],taille=1.6); s.arbres(9,[30,50],taille=1.6)
    s.voiture_cote(-14,19,'#E8E8E8',vers=1); s.panneau(4.2,12,CEDEZ,taille=0.85); s.retro(); return s
def autoroute(cam=1.8):
    s=S(cam=cam); s.route(larg=11,ligne='tirets',ligne_u=-0.1); s.add(9000,s.bande(-5.5,-5.3,4,300,'#fff'))
    s.add(9001,s.bande(5.5,8.5,4,300,'#7A7E85')); s.glissiere(8.8,6,160); s.glissiere(-6.2,6,160)
    s.arbres(-13,[40,70,110],taille=1.6); s.arbres(13,[50,90],taille=1.6); return s
def q08():
    s=autoroute(); s.voiture(-2.6,40,'#E8E8E8'); s.retro(); return s
def q09():
    s=autoroute(); s.voiture(2.6,30,'#C0392B'); s.voiture(-2.6,50,'#E8E8E8'); s.retro(); return s
def q10():
    s=autoroute(); s.voiture(2.6,7,'#3D6FB6'); s.retro(); return s
def q11():
    s=S(cam=1.0); s.route(larg=7); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(9,[40,60,90],taille=1.6)
    s.voiture(3.6,38,'#C0392B'); triangle_route(s,3.4,14); s.retro(); return s
def q12():
    s=S(cam=1.6); s.ville(8,ds_g=(26,40),ds_d=(26,40)); s.route(larg=8,ligne='tirets',bas_cote=None,dmax=15)
    s.add(9000,s.bande(-60,60,15,23,'#6B7078')); s.add(8999,s.bande(-4,4,23,300,'#6B7078')); s.panneau(4.8,10,NO_GAUCHE,taille=0.85); s.retro(); return s
def q13():
    s=S(cam=1.6); s.ville(8,ds_g=(16,26),ds_d=(30,44)); s.route(larg=8,ligne=None,bas_cote=None,dmax=15)
    s.add(9000,s.bande(4,60,15,23,'#6B7078')); s.immeuble(-4,24,larg=20,haut=12,coul='#E2D3BC',cote=1)
    s.panneau(4.8,10,OBL_DROITE,taille=0.85); s.retro(); return s
def q14():
    s=S(cam=0.2); s.ville(7,ds_g=(14,24,38,56),ds_d=(14,26,40,60)); s.route(larg=7,ligne=None,bas_cote=None)
    s.voiture(-1.5,22,'#3D6FB6'); s.voiture(1.6,40,'#E8E8E8'); s.panneau(4.4,10,SENS_UNIQUE,taille=0.8); s.retro(); return s
def q15():
    s=S(cam=1.6); s.route(larg=7); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(8,[40,60,90],taille=1.6,couleur='#2F5E2C')
    s.panneau(4.4,11,RETRECIE,taille=0.85); s.retro(); return s
def q16():
    s=S(cam=1.6); s.route(larg=6.5,bas_cote='#C9A86A'); s.arbres(-9,[40,70],taille=1.4,couleur='#7A8A3A'); s.arbres(9,[50],taille=1.4,couleur='#7A8A3A')
    s.panneau(4.4,11,VACHE,taille=0.85); s.retro(); return s
def q19():
    s=S(cam=-0.2); s.ville(8,ds_g=(18,30,46),ds_d=(30,46)); s.route(larg=8,ligne='tirets',bas_cote=None)
    bus(s,2.4,14); pieton(s,4.6,16.5,'#2F6FB0'); s.retro(); return s
def q20():
    s=S(cam=1.6); s.route(larg=7,dmax=18); s.add(9000,s.bande(-60,60,18,25,'#6B7078')); s.add(8999,s.bande(-3.5,3.5,25,300,'#6B7078'))
    s.arbres(-9,[32,45],taille=1.6); s.arbres(9,[34,50],taille=1.6); s.retro(); return s
def q21():
    s=S(cam=1.6); s.route(larg=7.5); s.voiture(1.8,12,'#7A8A9A'); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(8,[40,60,90],taille=1.6); s.retro(); return s
def q22():
    s=S(cam=1.6); s.ville(8,ds_g=(20,30,45),ds_d=(22,34,50)); s.route(larg=8,ligne='tirets',bas_cote=None)
    zebra(s,10,13,-4,4); s.panneau(4.8,10,'<rect x="6" y="6" width="88" height="88" rx="8" fill="#1F5FC4"/><polygon points="50,14 88,84 12,84" fill="#fff"/><circle cx="52" cy="40" r="5" fill="#111"/><path d="M51 46 L48 60 L42 74 M48 60 L56 74 M50 50 L42 56 M50 50 L58 56" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 80 h48" stroke="#111" stroke-width="4"/>',taille=0.8); s.retro(); return s
def q23():
    s=S(cam=1.6); s.route(larg=7); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(8,[40,60,90],taille=1.6,couleur='#2F5E2C')
    s.panneau(4.6,10,FIN60,taille=0.85); s.retro(); return s
def q24():
    s=S(cam=1.6); s.route(larg=7); s.maisons(6,[40,55,75]); s.maisons(-6,[45,65],cote=-1); s.arbres(-9,[25],taille=1.6)
    entree_ville(s,4.8,11,'THIÈS'); s.retro(); return s
for n,f in [('01',q01),('02',q02),('03',q03),('04',q04),('05',q05),('06',q06),('07',q07),('08',q08),('09',q09),('10',q10),('11',q11),('12',q12),('13',q13),('14',q14),('15',q15),('16',q16),('19',q19),('20',q20),('21',q21),('22',q22),('23',q23),('24',q24)]:
    sc[n]=f()
os.makedirs('out3',exist_ok=True)
for n,s in sc.items(): open('out3/q%s.svg'%n,'w').write(s.svg())
print(len(sc))
