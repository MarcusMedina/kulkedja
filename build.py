#!/usr/bin/env python3
"""Bygger index.html av src/head.html + src/logic.js + src/game.js.
SEO-blocket (seo:start..seo:end) och noscript-blocket tas från den befintliga index.html,
så att det som pages-seo skriver bevaras. Kör: python3 build.py"""
import re,os
root=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(root,p),encoding='utf-8').read()
old=rd('index.html') if os.path.exists(os.path.join(root,'index.html')) else ''
m=re.search(r'<!-- seo:start.*?<!-- seo:end -->\n',old,re.S)
seo=m.group(0) if m else '<title>Kulkedja</title>\n'
m=re.search(r'<!-- seo:noscript -->.*?<!-- /seo:noscript -->\n',old,re.S)
ns=m.group(0) if m else ''
logic='\n'.join(l for l in rd('src/logic.js').split('\n') if not l.startswith('if(typeof module'))
out=rd('src/head.html').replace('<!--seo-->\n',seo,1).replace('<!--noscript-->',ns,1)
out+=logic+rd('src/game.js')+'</script></body></html>\n'
open(os.path.join(root,'index.html'),'w',encoding='utf-8').write(out)
print('index.html',len(out),'byte')
