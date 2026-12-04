/* Tab Home: daftar link */
const HomeList={
 props:{links:Array},
 computed:{items(){return this.links.filter(isVisible)}},
 methods:{ext(l){return /^https?:/.test(l.url)}},
 template:`<div>
  <div v-if="!items.length" class="msg">Belum ada konten. Login sebagai admin untuk menambahkan link.</div>
  <a v-for="l in items" :key="l.id" class="card" :href="l.url" :target="ext(l)?'_blank':null" :rel="ext(l)?'noopener':null">
   <img v-if="l.image_url" class="cover" :src="l.image_url" alt="">
   <div class="t">{{ l.title }}</div>
   <div v-if="l.subtitle" class="s">{{ l.subtitle }}</div>
  </a>
 </div>`
};
