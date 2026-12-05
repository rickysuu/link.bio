/* Tab Home: daftar link */
const HomeList={
 props:{links:Array,cols:{type:Array,default:()=>[]},prods:{type:Array,default:()=>[]}},
 computed:{items(){return this.links.filter(isVisible)}},
 methods:{
  ext(l){return /^https?:/.test(l.url)},
  /* Link ke #shop -> jumlah semua item di semua koleksi tampil; link ke #koleksi-<id> -> jumlah item koleksi itu. Selain itu: keterangan manual. */
  sub(l){
   const u=(l.url||"").trim(),vis=this.cols.filter(isVisible).map(c=>c.id);
   let ids=null;
   if(u==="#shop")ids=vis;
   else if(u.startsWith("#koleksi-")){const id=u.slice(9);ids=vis.includes(id)?[id]:[]}
   if(!ids)return l.subtitle;
   const n=this.prods.filter(p=>ids.includes(p.collection_id)&&isVisible(p)).length+this.links.filter(x=>ids.includes(x.collection_id)&&isVisible(x)).length;
   return cnt(n);
  }
 },
 template:`<div>
  <div v-if="!items.length" class="msg">Belum ada konten. Login sebagai admin untuk menambahkan link.</div>
  <a v-for="l in items" :key="l.id" class="card" :href="l.url" :target="ext(l)?'_blank':null" :rel="ext(l)?'noopener':null">
   <img v-if="l.image_url" class="cover" :src="l.image_url" alt="">
   <div class="t">{{ l.title }}</div>
   <div v-if="sub(l)" class="s">{{ sub(l) }}</div>
  </a>
 </div>`
};
