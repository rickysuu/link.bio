/* Data bersama + koneksi Supabase */
const configured=!SB_URL.includes("YOUR-")&&!SB_KEY.includes("YOUR-")&&!!window.supabase;
const db=configured?supabase.createClient(SB_URL,SB_KEY):null;
const store=Vue.reactive({profile:{},links:[],cols:[],prods:[],session:null,error:"",ready:false});

async function loadData(){
 const [p,l,c,r]=await Promise.all([
  db.from("profile").select("*").eq("id",1).maybeSingle(),
  db.from("links").select("*").order("sort"),
  db.from("collections").select("*").order("sort"),
  db.from("products").select("*").order("sort")
 ]);
 const e=[p,l,c,r].find(x=>x.error);
 if(e)throw e.error;
 store.profile=p.data||{};store.links=l.data;store.cols=c.data;store.prods=r.data;
 Object.assign(store.profile,await loadSettings());
 applyBackgrounds();
}
async function loadSettings(){
 try{
  const u=db.storage.from("catalog").getPublicUrl(SETTINGS_FILE).data.publicUrl;
  const res=await fetch(u+"?t="+Date.now(),{cache:"no-store"});
  if(!res.ok)return {};
  const j=await res.json();const o={};SETTING_KEYS.forEach(k=>o[k]=j[k]||"");return o;
 }catch(e){return {}}
}
async function saveSettings(o){
 const j={};SETTING_KEYS.forEach(k=>j[k]=o[k]||"");
 const up=await db.storage.from("catalog").upload(SETTINGS_FILE,new Blob([JSON.stringify(j)],{type:"application/json"}),{upsert:true,contentType:"application/json",cacheControl:"0"});
 if(up.error)throw up.error;
}
/* Pasang gambar background ke CSS (--bg-web-img = latar web, --bg-mobile-img = latar HP & kartu) */
function applyBackgrounds(){
 const css=u=>u?'url("'+String(u).replace(/"/g,"%22")+'")':"none";
 const r=document.documentElement.style;
 r.setProperty("--bg-web-img",css(store.profile.bg_web_url));
 r.setProperty("--bg-mobile-img",css(store.profile.bg_mobile_url));
}
async function initStore(){
 if(db){
  try{
   const s=await db.auth.getSession();
   store.session=s.data.session;
   await loadData();
  }catch(e){store.error=e.message||String(e)}
  db.auth.onAuthStateChange((_ev,s)=>{store.session=s});
 }
 store.ready=true;
}
