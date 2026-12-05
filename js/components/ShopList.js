/* Tab Shop: daftar koleksi */
const ShopList={
 props:{cols:Array,prods:Array,links:{type:Array,default:()=>[]}},
 computed:{items(){return this.cols.filter(isVisible)}},
 methods:{
  cover(c){return c.cover_url||(this.prods.find(p=>p.collection_id===c.id&&p.image_url)||{}).image_url||""},
  count(c){return cnt(this.prods.filter(p=>p.collection_id===c.id&&isVisible(p)).length+this.links.filter(l=>l.collection_id===c.id&&isVisible(l)).length)}
 },
 template:`<div>
  <div v-if="!items.length" class="msg">Belum ada koleksi.</div>
  <a v-for="c in items" :key="c.id" class="card" :href="'#koleksi-'+c.id">
   <img v-if="cover(c)" class="cover" :src="cover(c)" alt="">
   <div v-else class="ph cover">🛍️</div>
   <div class="t">{{ c.title }}</div>
   <div class="s">{{ count(c) }}</div>
  </a>
 </div>`
};
