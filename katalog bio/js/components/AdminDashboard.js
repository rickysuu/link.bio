/* Halaman admin "Content": profil, tab Home/Shop, CRUD */
const AdminDashboard={
 components:{RowItem,EntityForm},
 setup(){return {store}},
 data(){return {tab:"home",openCol:null,form:null}},
 computed:{logo(){return this.store.profile.logo_url||LOGO}},
 methods:{
  cover(c){return c.cover_url||(this.store.prods.find(p=>p.collection_id===c.id&&p.image_url)||{}).image_url||""},
  prodsOf(c){return this.store.prods.filter(p=>p.collection_id===c.id)},
  count(c){return cnt(this.prodsOf(c).length)},
  openForm(table,row,extra){this.form={table,row,extra,key:Date.now()}},
  toggleOpen(c){this.openCol=this.openCol===c.id?null:c.id},
  async run(q){
   const {error}=await q;
   if(error){alert(error.message);return}
   await loadData();
  },
  toggleVis(table,row){this.run(db.from(table).update({visible:row.visible===false}).eq("id",row.id))},
  remove(table,row){if(confirm("Hapus item ini? Tindakan ini tidak bisa dibatalkan."))this.run(db.from(table).delete().eq("id",row.id))},
  signOut(){db.auth.signOut()}
 },
 template:`<div class="panel">
  <div class="ah"><h2>Content</h2><div><a href="#home">Lihat situs</a> <button class="pill" @click="signOut">Keluar</button></div></div>
  <div class="me">
   <img :src="logo" alt="">
   <div>
    <b>{{ store.profile.name||'Katalog Dekranasda Sidoarjo' }}</b>
    <small>{{ (store.profile.bio||'').slice(0,90) }}</small>
    <button class="pill" @click="openForm('profile',store.profile)">Edit profil</button>
   </div>
  </div>
  <div class="atabs" role="tablist">
   <button :class="{on:tab==='home'}" @click="tab='home'">Home</button>
   <button :class="{on:tab==='shop'}" @click="tab='shop'">Shop</button>
  </div>
  <div class="acts">
   <button @click="openForm('collections',{})">▦ Add collection</button>
   <button class="dk" @click="openForm('links',{})">+ Add link</button>
  </div>

  <template v-if="tab==='home'">
   <div v-if="!store.links.length" class="empty">Belum ada link. Klik "Add link".</div>
   <row-item v-for="l in store.links" :key="l.id" :row="l" :img="l.image_url" :title="l.title" :sub="l.url"
     @vis="toggleVis('links',l)" @edit="openForm('links',l)" @del="remove('links',l)"></row-item>
  </template>

  <template v-else>
   <div v-if="!store.cols.length" class="empty">Belum ada koleksi. Klik "Add collection".</div>
   <template v-for="c in store.cols" :key="c.id">
    <row-item :row="c" :img="cover(c)" :title="c.title" :sub="count(c)"
      @vis="toggleVis('collections',c)" @edit="openForm('collections',c)" @del="remove('collections',c)">
     <button @click="toggleOpen(c)" :aria-expanded="String(openCol===c.id)" aria-label="Buka produk" title="Produk">{{ openCol===c.id?'▾':'▸' }}</button>
    </row-item>
    <div class="sub" v-if="openCol===c.id">
     <div v-if="!prodsOf(c).length" class="empty">Belum ada produk.</div>
     <row-item v-for="p in prodsOf(c)" :key="p.id" :row="p" :img="p.image_url" :title="p.name" :sub="p.price||'—'"
       @vis="toggleVis('products',p)" @edit="openForm('products',p)" @del="remove('products',p)"></row-item>
     <button class="pill" @click="openForm('products',{},{collection_id:c.id})">+ Tambah produk</button>
    </div>
   </template>
  </template>

  <entity-form v-if="form" :key="form.key" :table="form.table" :row="form.row" :extra="form.extra" @close="form=null"></entity-form>
 </div>`
};
