/* Aplikasi utama: router sederhana (hash) + susunan halaman */
const App={
 components:{AppMenu,ProfileHeader,HomeList,ShopList,ProductSheet,AdminLogin,AdminDashboard},
 setup(){
  const hash=Vue.ref(location.hash.slice(1)||"home");
  window.addEventListener("hashchange",()=>{hash.value=location.hash.slice(1)||"home"});
  const isAdmin=Vue.computed(()=>hash.value==="admin");
  const tab=Vue.computed(()=>hash.value==="home"?"home":"shop");
  const col=Vue.computed(()=>hash.value.startsWith("koleksi-")?(store.cols.find(c=>"koleksi-"+c.id===hash.value)||null):null);
  Vue.watch(isAdmin,v=>document.body.classList.toggle("light",v),{immediate:true});
  const closeSheet=()=>{location.hash="#shop"};
  return {store,configured,isAdmin,tab,col,closeSheet};
 },
 template:`<div>
  <div v-if="!store.ready"></div>
  <div v-else-if="!configured" class="wrap"><div class="msg"><b>Supabase belum disambungkan.</b><br>Isi <code>SB_URL</code> dan <code>SB_KEY</code> di <code>js/config.js</code>, lalu jalankan <code>sql/schema.sql</code> di Supabase.</div></div>
  <div v-else-if="store.error" class="wrap"><div class="msg">Gagal memuat data: {{ store.error }}<br>Pastikan <code>sql/schema.sql</code> sudah dijalankan.</div></div>
  <div v-else-if="isAdmin" id="adm">
   <admin-dashboard v-if="store.session"></admin-dashboard>
   <admin-login v-else></admin-login>
  </div>
  <div v-else>
   <app-menu :whatsapp="store.profile.whatsapp"></app-menu>
   <div class="wrap">
    <profile-header :profile="store.profile" :tab="tab"></profile-header>
    <main>
     <home-list v-if="tab==='home'" :links="store.links" :cols="store.cols" :prods="store.prods"></home-list>
     <shop-list v-else :cols="store.cols" :prods="store.prods" :links="store.links"></shop-list>
    </main>
   </div>
   <product-sheet v-if="col" :col="col" :prods="store.prods" :links="store.links" @close="closeSheet"></product-sheet>
  </div>
 </div>`
};
Vue.createApp(App).mount("#app");
initStore();
