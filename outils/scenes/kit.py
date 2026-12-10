from scene import *
import json
src=open('b2.py').read().split('sc={}')[0].replace('from scene import *','')
exec(src)
SG=json.load(open('signs.json'))
def sg(i): return SG[i]
def veh(s,items):
    for it in items:
        t=it[0]
        if t=='v': s.voiture(it[1],it[2],it[3] if len(it)>3 else '#3D6FB6')
        elif t=='vf': s.voiture(it[1],it[2],it[3] if len(it)>3 else '#E8E8E8',arriere=False)
        elif t=='vc': s.voiture_cote(it[1],it[2],it[3],vers=it[4])
        elif t=='c': s.camion(it[1],it[2])
        elif t=='m': s.deux_roues(it[1],it[2],velo=False)
        elif t=='b': s.deux_roues(it[1],it[2],velo=True)
        elif t=='bus': bus(s,it[1],it[2],it[3] if len(it)>3 else '#F2C230')
        elif t=='p': pieton(s,it[1],it[2],it[3] if len(it)>3 else '#C0392B')
        elif t=='tri': triangle_route(s,it[1],it[2])
        elif t=='zeb': zebra(s,it[1],it[2],it[3] if len(it)>3 else -4,it[4] if len(it)>4 else 4)
        elif t=='ballon':
            x,y=s.P(it[1],it[2]); k=s.sc(it[2]); s.add(it[2],'<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#F2C230" stroke="#C0392B" stroke-width="%.1f"/>'%(x,y-40*k,40*k,8*k))
        elif t=='feu': feu(s,it[1],it[2],it[3])
        elif t=='phares':
            x,y=s.P(it[1],it[2]); k=s.sc(it[2]); s.add(it[2]-0.1,'<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFF6C9" opacity=".7"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#FFF6C9" opacity=".7"/>'%(x-70*k,y-58*k,34*k,x+70*k,y-58*k,34*k))
        elif t=='ville_nom': entree_ville(s,it[1],it[2],it[3])
        elif t=='dir': s.fleche_dir(it[1],it[2],it[3],coul='#1F5FC4',txtc='#FFFFFF',vers=it[4] if len(it)>4 else 1,larg=4.2,h=2.2)
        elif t=='objet':
            x,y=s.P(it[1],it[2]); k=s.sc(it[2]); s.add(it[2],'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#8B5A2B" stroke="#5A3A1A" stroke-width="%.1f"/>'%(x-60*k,y-50*k,120*k,50*k,4*k))
def signe(s,sign,d=11,u=None,pan=None,taille=0.85,larg=7):
    if sign is None: return
    if u is None: u=larg/2+0.9
    s.panneau(u,d,sign,taille=taille,pan=pan)
def fin(s,brouillard=False,retro=None):
    if brouillard: s.add(0.2,'<rect x="0" y="0" width="860" height="494" fill="#E9ECEF" opacity=".62"/>')
    if retro=='v': s.retro_voiture()
    else: s.retro()
    return s
def cote_route(s,d,side=1,w=5):
    u0,u1=(3.4,60) if side>0 else (-60,-3.4)
    s.add(9001,s.bande(u0,u1,d,d+w,'#6B7078'))
def RUR(sign=None,sd=11,pan=None,sign2=None,s2d=18,pan2=None,cam=1.6,curve=0,larg=7,ligne='tirets',nuit=False,v=(),foret=False,brouillard=False,retro=None,side=None,bas='#C9B98C',taille=0.85):
    s=S(cam=cam,curve=curve,nuit=nuit)
    s.route(larg=larg,ligne=ligne,couleur='#2E3138' if nuit else '#6B7078',bas_cote=None if nuit else bas)
    if side: cote_route(s,side[0],side[1])
    if foret: s.foret(u=larg/2+1.5)
    elif not nuit:
        s.arbres(-larg/2-4,[30,45,70],taille=1.6); s.arbres(larg/2+4,[40,60,90],taille=1.6,couleur='#2F5E2C')
    signe(s,sign,sd,pan=pan,larg=larg,taille=taille); signe(s,sign2,s2d,pan=pan2,larg=larg,taille=taille)
    veh(s,v); return fin(s,brouillard,retro)
def URB(sign=None,sd=10,pan=None,sign2=None,s2d=17,cam=1.6,larg=8,ligne='tirets',nuit=False,v=(),retro=None,taille=0.8):
    s=S(cam=cam,nuit=nuit); s.ville(larg,ds_g=(18,30,46,70),ds_d=(22,34,50,80))
    s.route(larg=larg,ligne=ligne,bas_cote=None,couleur='#2E3138' if nuit else '#6B7078')
    if nuit: s.lampadaires(-larg/2-1,[12,22,35,55],nuit=True); s.lampadaires(larg/2+1,[16,28,45,70],nuit=True)
    signe(s,sign,sd,pan=pan,larg=larg,u=larg/2+0.8,taille=taille); signe(s,sign2,s2d,larg=larg,u=larg/2+0.8,taille=taille)
    veh(s,v); return fin(s,retro=retro)
def CAR(sign=None,sd=10,pan=None,urb=False,cam=1.6,v=(),feux=None,nuit=False,ligne_stop=True,taille=0.85):
    s=S(cam=cam,nuit=nuit); w=8 if urb else 7
    if urb: s.ville(w,ds_g=(26,40),ds_d=(26,40))
    else: s.arbres(-9,[32,45],taille=1.6); s.arbres(9,[34,50],taille=1.6)
    col='#2E3138' if nuit else '#6B7078'
    s.route(larg=w,ligne='tirets',bas_cote=None if urb else '#C9B98C',dmax=15,couleur=col)
    s.add(9000,s.bande(-60,60,15,23,col)); s.add(8999,s.bande(-w/2,w/2,23,300,col))
    if ligne_stop: s.add(14,s.bande(0.1,w/2-0.1,14,14.4,'#fff'))
    if feux: feu(s,w/2+0.6,13,feux)
    signe(s,sign,sd,pan=pan,larg=w,taille=taille); veh(s,v); return fin(s)
def autoroute(cam=1.8,nuit=False):
    s=S(cam=cam,nuit=nuit); s.route(larg=11,ligne='tirets',ligne_u=-0.1,couleur='#2E3138' if nuit else '#6B7078'); s.add(9000,s.bande(-5.5,-5.3,4,300,'#fff'))
    s.add(9001,s.bande(5.5,8.5,4,300,'#3A3D44' if nuit else '#7A7E85')); s.glissiere(8.8,6,160); s.glissiere(-6.2,6,160)
    if not nuit: s.arbres(-13,[40,70,110],taille=1.6); s.arbres(13,[50,90],taille=1.6)
    return s
def AUT(sign=None,sd=10,v=(),nuit=False,brouillard=False,taille=1.3):
    s=autoroute(nuit=nuit); signe(s,sign,sd,u=7.6,taille=taille); veh(s,v)
    return fin(s,brouillard)
def ROND(sign=None,v=()):
    s=S(cam=1.6); s.route(larg=7); x,y=s.P(0,45); k=s.sc(45)
    s.add(9001,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#6B7078"/>'%(x,y,2600*k,330*k))
    s.add(45,'<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#6E9A4A" stroke="#E6E6E6" stroke-width="%.1f"/>'%(x,y,1300*k,160*k,12*k))
    s.arbres(0,[48],taille=1.4); s.add(9000,s.bande(0.1,3.4,20,20.3,'#fff'))
    signe(s,sign,10); veh(s,v); return fin(s)
def PN(sign=None,ferme=False,v=()):
    s=S(cam=1.4); s.route(larg=6,ligne=None); s.arbres(-8,[60,90],taille=1.4); s.arbres(9,[80],taille=1.4)
    s.add(9001,s.bande(-30,30,22,23,'#8A7E70')+s.bande(-30,30,22.15,22.3,'#555')+s.bande(-30,30,22.7,22.85,'#555'))
    if ferme is not None:
        x,y=s.P(3.4,20.5); k=s.sc(20.5); L=(400 if not ferme else 700)*k
        s.add(20.5,'<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#555"/><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#fff" stroke="#D91E26" stroke-width="%.1f" stroke-dasharray="%.1f %.1f"/>'%(x-6*k,y-130*k,12*k,130*k,x-L,y-120*k,L,18*k,6*k,40*k,40*k))
        if ferme: s.add(20.4,'<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#E3262E"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#E3262E" opacity=".3"/>'%(x,y-150*k,14*k,x,y-150*k,30*k))
    signe(s,sign,12,larg=6); veh(s,v); return fin(s)
def ACC():
    s=S(cam=1.6); s.route(larg=7); s.arbres(-8,[30,45,70],taille=1.6); s.arbres(8,[40,60,90],taille=1.6)
    s.voiture(1.4,20,'#C0392B'); s.voiture(-0.6,23,'#E8E8E8',arriere=False); triangle_route(s,2.2,12); pieton(s,4.6,17,'#F28C28')
    return fin(s)
