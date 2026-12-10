import os,json
from contenu import SER
def js(s): return json.dumps(s,ensure_ascii=False).replace("'","’")
out=[]; 
for n,qs in SER.items():
    os.makedirs('outall/b%d'%n,exist_ok=True); lines=[]
    for i,(sc,titre,gr,expl) in enumerate(qs,1):
        img='null'
        if sc:
            open('outall/b%d/q%02d.svg'%(n,i),'w').write(sc().svg()); img="b%d + '%02d.svg'"%(n,i)
        L=0; rep=''; gs=[]
        for g in gr:
            if g[0]=='on':
                gs.append('g(%s, ON)'%js(g[1])); rep+=chr(65+L+(0 if g[2] else 1)); L+=2
            else:
                o=list(g[2]); ok=o[g[3]]
                if (n*7+i*3)%2==1: o=o[::-1]
                gs.append('g(%s, [%s], true)'%(js(g[1]),', '.join(js(x) for x in o))); rep+=chr(65+L+o.index(ok)); L+=len(o)
        lines.append("      q(%s, %s, [%s], '%s', %s)"%(img,js(titre),', '.join(gs),rep,js(expl)))
    out.append("    { id: 'B%d', gratuit: false, questions: [\n%s\n    ] }"%(n,',\n'.join(lines)))
open('outall/series.js.txt','w').write(',\n'.join(out))
print('ok')
