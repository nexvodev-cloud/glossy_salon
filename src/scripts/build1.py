import json,base64
d=json.load(open('app/svc_photos.json'));G=json.load(open('app/gallery.json'))
bb=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
P={'Combo packages':'ph_combo.webp','Haircut & Shave':'hair.webp','Hair Wash & Massage':'wash.webp','Facial & Clean-up':'ph_facial.webp','Hair Colour':'ph_colour.webp','Hair Spa & Treatment':'ph_spa.webp','Hair Texture & Repair':'ph_texture.webp','Hand & Foot Spa':'ph_foot.webp','Makeup & Styling':'ph_makeup.webp','Tan Removal & Polish':'ph_tan.webp','Threading':'ph_thread.webp','Waxing':'ph_wax.webp'}
t=open('app/template.html').read()
o=t.replace('__LOGO__',bb('app/logo.webp')).replace('__SPRITE__',open('app/sprite.html').read()).replace('__PHOTOS__',json.dumps({k:bb('app/'+v) for k,v in P.items()})).replace('__SVCPHOTOS__',json.dumps({k:bb(v) for k,v in d.items()})).replace('__GALLERY__',json.dumps([{'src':bb(g['file']),'cap':g['cap'],'tag':g['tag']} for g in G]))
open('app/salon-booking.html','w').write(o);print(len(o))
