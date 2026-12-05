/* Halaman daftar produk dalam satu koleksi; klik card = buka link Shopee */
const ProductSheet={
 props:{col:Object,prods:Array,links:{type:Array,default:()=>[]}},
 emits:["close"],
 computed:{
  items(){return this.prods.filter(p=>p.collection_id===this.col.id&&isVisible(p))},
  collectionLinks(){return this.links.filter(l=>l.collection_id===this.col.id&&isVisible(l))},
  total(){return cnt(this.items.length+this.collectionLinks.length)}
 },
 mounted(){
  document.body.style.overflow="hidden";
  this._key=e=>{if(e.key==="Escape"&&!document.querySelector(".mpanel"))this.$emit("close")};
  document.addEventListener("keydown",this._key);
 },
 unmounted(){document.body.style.overflow="";document.removeEventListener("keydown",this._key)},
 methods:{
  money(v){return rupiah(v)},
  url(p){return p.shopee_url||DEFAULT_SHOPEE},
  label(p){return p.link_title||"Beli di Shopee"},
  async share(){
   try{
    if(navigator.share)await navigator.share({title:this.col.title,url:location.href});
    else await navigator.clipboard.writeText(location.href);
   }catch(e){}
  }
 },
 template:`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
  <div class="bar">
   <button class="round" aria-label="Kembali" @click="$emit('close')"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
   <button class="round" aria-label="Bagikan" @click="share"><svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M5 11v9h14v-9"/></svg></button>
  </div>
  <h2 id="sh-t">{{ col.title }}</h2>
  <p class="n">{{ total }}</p>
  <div class="grid">
   <a v-for="l in collectionLinks" :key="'link-'+l.id" class="prod" :href="l.url" target="_blank" rel="noopener">
    <img v-if="l.image_url" :src="l.image_url" alt=""><div v-else class="ph">🔗</div>
    <div class="b"><div class="pn">{{ l.title }}</div><div class="pp">{{ l.subtitle||'Tautan pilihan' }}</div><div class="buy"><span>Buka tautan</span></div></div>
   </a>
   <a v-for="p in items" :key="p.id" class="prod" :href="url(p)" target="_blank" rel="noopener" :title="label(p)+': '+p.name">
    <img v-if="p.image_url" :src="p.image_url" alt="">
    <div v-else class="ph">🛍️</div>
    <div class="b">
     <div class="pn">{{ p.name }}</div>
     <div class="pp price" v-if="money(p.price)"><span class="cur">{{ money(p.price).cur }}</span><span class="amt">{{ money(p.price).amt }}</span></div>
     <div class="pp" v-else>{{ p.price||'Lihat harga di Shopee' }}</div>
     <div class="buy"><span>{{ label(p) }}</span></div>
    </div>
   </a>
  </div>
 </div>`
};
