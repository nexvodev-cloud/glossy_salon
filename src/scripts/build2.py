import json,base64
A='app/'
t=open(A+'template.html').read()
b=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f if f.startswith('app/') else A+f,'rb').read()).decode()
P={'Combo packages':'ph_combo.webp','Haircut & Shave':'hair.webp','Hair Wash & Massage':'wash.webp','Facial & Clean-up':'ph_facial.webp','Hair Colour':'ph_colour.webp','Hair Spa & Treatment':'ph_spa.webp','Hair Texture & Repair':'ph_texture.webp','Hand & Foot Spa':'ph_foot.webp','Makeup & Styling':'ph_makeup.webp','Tan Removal & Polish':'ph_tan.webp','Threading':'ph_thread.webp','Waxing':'ph_wax.webp'}
body=t.replace('__LOGO__',b('logo.webp')).replace('__SPRITE__',open(A+'sprite.html').read()).replace('__PHOTOS__',json.dumps({k:b(v) for k,v in P.items()})).replace('__GALLERY__',json.dumps([{'src':b(g['file']),'cap':g['cap'],'tag':g['tag']} for g in json.load(open(A+'gallery.json'))])).replace('__SVCPHOTOS__',json.dumps({k:b(v) for k,v in json.load(open(A+'svc_photos.json')).items()}))
seed={'services':json.load(open('svcdump/seed_services.json')),
 'offers':{'example-new-year':{'title':'New Year offer','festival':'New Year','pct':15,'scope':'all','serviceIds':[],'start':'2026-12-26','end':'2027-01-02','desc':'Example offer. Edit or delete it.','active':False}},
 'settings':{'shop':{'name':'Glossy Classic Family Salon','tagline':'Classic care with a glossy finish, for the whole family.','phone':'93303 11767','whatsapp':'93303 11767','email':'glossyfamilysalon31@gmail.com','address':'Giriraj Kunj, DC 31, Street Number 300, New Town, West Bengal, India','hours':'','open':'10:00','close':'20:00','slot':60,'closedDays':[]},
  'global':{'active':False,'pct':10,'label':'Winter glow sale'}}}
shim=open('shim_firebase.js').read().replace('__SEED__',json.dumps(seed,ensure_ascii=False))
cdn='''<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
'''
css='''html{color-scheme:light}body{margin:0}img{max-width:100%}[hidden]{display:none!important}
#gl-ov{position:fixed;inset:0;background:rgba(30,18,24,.55);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}
#gl-ov.on{display:flex}
#gl-box{background:#fff;border-radius:22px;max-width:420px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.3);font-family:var(--body);max-height:92vh;overflow:auto}
#gl-box h3{margin:0 0 6px}#gl-box .gl-tabs{display:flex;gap:8px;margin:14px 0}
#gl-box .gl-tabs button{flex:1}#gl-box label{display:block;margin-top:12px;font-size:13px;font-weight:600;color:var(--muted)}
#gl-box .gl-err{color:var(--danger);min-height:22px;margin-top:10px;font-size:14px}
#gl-box .gl-link{background:none;border:0;color:var(--accent);cursor:pointer;font:inherit;padding:8px 0;text-decoration:underline}
#gl-seed{position:fixed;left:16px;bottom:16px;z-index:40}
.gl-uid{word-break:break-all;background:var(--surface2);padding:8px 10px;border-radius:10px;font-size:13px;margin:6px 0}
'''
html=body.replace('<style>','<style>\n'+css,1)
doc='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+html.replace('</style>','</style>\n'+cdn+'</head>\n<body>\n'+shim,1)+'\n</body>\n</html>\n'
open('zip2/glossy-salon-login/index.html','w').write(doc)
print(len(doc))
