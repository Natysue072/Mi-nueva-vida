import os,sys
out=sys.argv[1];os.makedirs(out,exist_ok=True)
h=open('app.html').read()
eng=open('engine.js').read().split("if (typeof module")[0]
h=h.replace('/*ENGINE*/',eng).replace('/*CONTENT*/',open('content.js').read())
open(os.path.join(out,'index.html'),'w').write(h)
