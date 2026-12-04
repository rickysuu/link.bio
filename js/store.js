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
