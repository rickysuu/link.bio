/* Halaman admin Content: profil, tab Home/Shop, CRUD dan drag-and-drop */
const AdminDashboard={
 components:{RowItem,EntityForm},
 setup(){return {store}},
 data(){return {tab:"home",openCol:null,form:null,dragged:null,dragType:null}},
 computed:{logo(){return this.store.profile.logo_url||LOGO}},
 methods:{
  cover(c){return c.cover_url||(this.store.prods.find(p=>p.collection_id===c.id&&p.image_url)||{}).image_url||""},
  prodsOf(c){return this.store.prods.filter(p=>p.collection_id===c.id)},
  linksOf(c){return this.store.links.filter(l=>l.collection_id===c.id)},
  count(c){return cnt(this.prodsOf(c).length)},
  harga(v){return rupiahText(v)},
  openForm(table,row,extra){this.form={table,row,extra,key:Date.now()}},
  toggleOpen(c){this.openCol=this.openCol===c.id?null:c.id},
  async run(q){const {error}=await q;if(error){alert(error.message);return false}await loadData();return true},
  toggleVis(table,row){this.run(db.from(table).update({visible:row.visible===false}).eq("id",row.id))},
  remove(table,row){if(confirm("Hapus item ini? Tindakan ini tidak bisa dibatalkan."))this.run(db.from(table).delete().eq("id",row.id))},
  signOut(){db.auth.signOut()},
  dragStart(type,row,event){this.dragged=row;this.dragType=type;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",row.id)},
  async dropOn(type,target,event){event.preventDefault();if(!this.dragged||this.dragType!==type||this.dragged.id===target.id)return;
   const arr=type==="links"?this.store.links:this.store.cols;
   const from=arr.findIndex(x=>x.id===this.dragged.id),to=arr.findIndex(x=>x.id===target.id);
   if(from<0||to<0)return;
   const ordered=[...arr];const [item]=ordered.splice(from,1);ordered.splice(to,0,item);
   this.dragged=null;this.dragType=null;
   const updates=ordered.map((x,i)=>db.from(type).update({sort:i+1}).eq("id",x.id));
   const results=await Promise.all(updates);const err=results.find(x=>x.error);
   if(err)alert("Urutan gagal disimpan: "+err.error.message);else await loadData();
  },
  dragEnd(){this.dragged=null;this.dragType=null}
 },
 template:`<div class="panel admin-panel">
  <div class="ah"><h2>Content</h2><div class="head-actions"><a href="#home">Lihat situs</a><button class="pill" @click="signOut">Keluar</button></div></div>
  <div class="me"><img :src="logo" alt=""><div><b>{{ store.profile.name||'Katalog Dekranasda Sidoarjo' }}</b><small>{{ (store.profile.bio||'').slice(0,90) }}</small><button class="pill" @click="openForm('profile',store.profile)">Edit profil</button></div></div>
  <div class="atabs" role="tablist"><button :class="{on:tab==='home'}" @click="tab='home'">Home</button><button :class="{on:tab==='shop'}" @click="tab='shop'">Shop</button></div>
  <div class="acts"><button @click="openForm('collections',{})">▦ Add collection</button><button class="dk" @click="openForm('links',{})">＋ Add link</button></div>

  <template v-if="tab==='home'">
   <div class="drag-hint" v-if="store.links.length">↕ Geser baris untuk mengatur urutan link</div>
   <div v-if="!store.links.length" class="empty">Belum ada link. Klik “Add link”.</div>
   <div v-for="l in store.links" :key="l.id" class="sortable-item" :class="{dragging:dragged&&dragged.id===l.id}" draggable="true" @dragstart="dragStart('links',l,$event)" @dragover.prevent @drop="dropOn('links',l,$event)" @dragend="dragEnd">
    <row-item :row="l" :img="l.image_url" :title="l.title" :sub="l.collection_id?(l.url+' · '+((store.cols.find(c=>c.id===l.collection_id)||{}).title||'Koleksi')):l.url" @vis="toggleVis('links',l)" @edit="openForm('links',l)" @del="remove('links',l)" />
   </div>
  </template>

  <template v-else>
   <div class="drag-hint" v-if="store.cols.length">↕ Geser koleksi untuk mengatur urutan</div>
   <div v-if="!store.cols.length" class="empty">Belum ada koleksi. Klik “Add collection”.</div>
   <template v-for="c in store.cols" :key="c.id">
    <div class="sortable-item" :class="{dragging:dragged&&dragged.id===c.id}" draggable="true" @dragstart="dragStart('collections',c,$event)" @dragover.prevent @drop="dropOn('collections',c,$event)" @dragend="dragEnd">
     <row-item :row="c" :img="cover(c)" :title="c.title" :sub="count(c)" @vis="toggleVis('collections',c)" @edit="openForm('collections',c)" @del="remove('collections',c)">
      <button @click.stop="toggleOpen(c)" :aria-expanded="String(openCol===c.id)" aria-label="Buka produk" title="Produk">{{ openCol===c.id?'▾':'▸' }}</button>
     </row-item>
    </div>
    <div class="sub" v-if="openCol===c.id">
     <div v-if="!prodsOf(c).length" class="empty">Belum ada produk.</div>
     <row-item v-for="p in prodsOf(c)" :key="p.id" :row="p" :img="p.image_url" :title="p.name" :sub="harga(p.price)||'—'" @vis="toggleVis('products',p)" @edit="openForm('products',p)" @del="remove('products',p)"></row-item>
     <button class="pill add-product" @click="openForm('products',{},{collection_id:c.id})">＋ Tambah produk</button>
    </div>
   </template>
  </template>
  <entity-form v-if="form" :key="form.key" :table="form.table" :row="form.row" :extra="form.extra" :collections="store.cols" @close="form=null"></entity-form>
 </div>`
};
