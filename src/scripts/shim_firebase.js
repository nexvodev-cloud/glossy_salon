<script>
/* ===== Glossy Classic Family Salon: Firebase login + shared database =====
   1) Create a free Firebase project, enable Email/Password sign-in and Firestore (see README.md).
   2) Paste your Firebase web config below. */
window.GLOSSY_MAP_EMBED=true;window.GLOSSY_ICS=true;
window.FIREBASE_CONFIG={
  apiKey:"AIzaSyDbjht14QptHa3XV3AZwu15ctFwmwplQ5k",
  authDomain:"glossy-web-125f6.firebaseapp.com",
  projectId:"glossy-web-125f6",
  appId:"1:560175760565:web:6c03e650ce0d4c36172afc"
};
(function(){
const SEED=__SEED__;
const C=window.FIREBASE_CONFIG;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function banner(msg){
  const go=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;right:0;top:0;z-index:60;background:#B3261E;color:#fff;padding:12px 16px;text-align:center;font:600 14px sans-serif';d.textContent=msg;document.body.appendChild(d)};
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
}
if(!window.firebase){banner('Firebase could not load. Check the internet connection.');return}
if(!C||!C.apiKey||/PASTE/.test(C.apiKey)){banner('Setup needed: paste your Firebase config at the top of index.html (see README.md).');return}
firebase.initializeApp(C);
const auth=firebase.auth(),fs=firebase.firestore();
try{fs.settings({ignoreUndefinedProperties:true})}catch(e){}
let me=null;
const ready=new Promise(res=>{const off=auth.onAuthStateChanged(u=>{me=u;off();res(u)})});
let adminP=null;
const checkAdmin=()=>adminP||(adminP=ready.then(async u=>{if(!u)return false;try{const d=await fs.doc('admins/'+u.uid).get();return !!d.exists}catch(e){return false}}));
const downloads={save:async({filename,data})=>{const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}};
const user={id:async()=>{const u=await ready;return u?u.uid:null},canEdit:checkAdmin,isOwner:checkAdmin};
window.claude={use:async n=>n==='db'?fs:n==='user'?user:n==='downloads'?downloads:null};

/* ---- login button in the header ---- */
window.GLOSSY_AUTH_BTN=()=>`<a href="#" class="nav" data-auth="open">${me?'Account':'Login'}</a>`;

/* ---- login window ---- */
let mode='login';
function ov(){
  let o=$('#gl-ov');
  if(!o){o=document.createElement('div');o.id='gl-ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
    o.addEventListener('click',e=>{if(e.target===o)close()})}
  return o;
}
const close=()=>{const o=$('#gl-ov');if(o)o.classList.remove('on')};
async function draw(msg){
  const o=ov();
  if(me){
    const adm=await checkAdmin();
    o.innerHTML=`<div id="gl-box"><h3>Your account</h3><p class="muted">${esc(me.email||'')}</p>${adm?'<p><strong>Admin access is on.</strong></p>':''}
    <p class="muted" style="font-size:13px;margin-top:10px">Your user ID (the salon owner needs this once to become admin):</p><div class="gl-uid">${esc(me.uid)}</div>
    <div class="row" style="margin-top:14px;gap:10px;display:flex;flex-wrap:wrap"><button class="btn sm danger" type="button" data-auth="logout">Log out</button><button class="btn sm ghost" type="button" data-auth="close">Close</button></div></div>`;
  }else{
    const su=mode==='signup';
    o.innerHTML=`<div id="gl-box"><h3>${su?'Create your account':'Log in'}</h3><p class="muted">${su?'Sign up to book and track your appointments.':'Log in to book and see your bookings. The salon owner logs in here too.'}</p>
    <div class="gl-tabs"><button class="chip" type="button" data-auth="tab-login" aria-pressed="${!su}">Log in</button><button class="chip" type="button" data-auth="tab-signup" aria-pressed="${su}">Create account</button></div>
    <form id="gl-form" novalidate>
    <label for="gl-email">Email</label><input id="gl-email" type="email" autocomplete="email">
    <label for="gl-pass">Password${su?' (6 or more characters)':''}</label><input id="gl-pass" type="password" autocomplete="${su?'new-password':'current-password'}">
    <div class="gl-err" id="gl-err" role="alert">${esc(msg||'')}</div>
    <button class="btn" type="submit" id="gl-go">${su?'Create account':'Log in'}</button>
    ${su?'':'<div><button class="gl-link" type="button" data-auth="reset">Forgot password?</button></div>'}
    <div><button class="gl-link" type="button" data-auth="close">Continue browsing</button></div></form></div>`;
  }
  o.classList.add('on');
  const f=$('#gl-email');if(f)f.focus();
}
const nice=e=>{const c=(e&&e.code)||'';
  if(/invalid-email/.test(c))return 'Enter a valid email address.';
  if(/(user-not-found|wrong-password|invalid-credential|invalid-login)/.test(c))return 'Email or password is not correct.';
  if(/email-already/.test(c))return 'This email already has an account. Use Log in.';
  if(/weak-password/.test(c))return 'Choose a password with at least 6 characters.';
  if(/too-many/.test(c))return 'Too many tries. Wait a few minutes and try again.';
  if(/network/.test(c))return 'No internet connection.';
  return 'Something went wrong. Please try again.'};
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-auth]');if(!t)return;
  const a=t.dataset.auth;e.preventDefault();
  if(a==='open')draw();
  else if(a==='close')close();
  else if(a==='tab-login'){mode='login';draw()}
  else if(a==='tab-signup'){mode='signup';draw()}
  else if(a==='logout'){try{await auth.signOut()}finally{try{sessionStorage.removeItem('glossy_cart')}catch(x){}location.reload()}}
  else if(a==='reset'){const em=$('#gl-email').value.trim();if(!em){$('#gl-err').textContent='Type your email first, then tap Forgot password.';return}
    try{await auth.sendPasswordResetEmail(em);$('#gl-err').style.color='#1E7A46';$('#gl-err').textContent='Password reset email sent. Check your inbox.'}catch(x){$('#gl-err').textContent=nice(x)}}
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='gl-form')return;e.preventDefault();
  const em=$('#gl-email').value.trim(),pw=$('#gl-pass').value,er=$('#gl-err'),go=$('#gl-go');
  er.style.color='';if(!em||!pw){er.textContent='Enter your email and password.';return}
  go.disabled=true;
  try{mode==='signup'?await auth.createUserWithEmailAndPassword(em,pw):await auth.signInWithEmailAndPassword(em,pw);location.reload()}
  catch(x){er.textContent=nice(x);go.disabled=false}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
window.GLOSSY_NEEDLOGIN=()=>{mode='login';draw()};

/* ---- admin: load the starter menu once ---- */
async function seedButton(){
  if(!(await checkAdmin()))return;
  let empty=true;try{const s=await fs.collection('services').limit(1).get();empty=s.empty}catch(e){return}
  if(!empty)return;
  const b=document.createElement('div');b.id='gl-seed';
  b.innerHTML='<button class="btn" type="button">Load starter menu (116 services)</button>';
  document.body.appendChild(b);
  b.firstChild.addEventListener('click',async()=>{
    b.firstChild.disabled=true;b.firstChild.textContent='Loading...';
    try{
      const w=fs.batch();
      Object.entries(SEED.services).forEach(([id,d])=>w.set(fs.doc('services/'+id),d));
      Object.entries(SEED.offers).forEach(([id,d])=>w.set(fs.doc('offers/'+id),d));
      Object.entries(SEED.settings).forEach(([id,d])=>w.set(fs.doc('settings/'+id),d));
      await w.commit();location.reload();
    }catch(x){b.firstChild.disabled=false;b.firstChild.textContent='Could not load. Check admin setup and try again.'}
  });
}
ready.then(()=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',seedButton);else seedButton()});
})();
</script>
