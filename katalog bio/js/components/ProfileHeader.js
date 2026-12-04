/* Logo, judul, subtitle, ikon sosial, tab Home/Shop (semua dari Supabase) */
const ProfileHeader={
 props:{profile:Object,tab:String},
 computed:{
  logo(){return this.profile.logo_url||LOGO},
  title(){return this.profile.name||"Katalog Dekranasda Sidoarjo"},
  bio(){return this.profile.bio||"Katalog resmi Dekranasda Sidoarjo, temukan produk lokal berkualitas untuk kebutuhan pribadi maupun hadiah spesial."},
  socials(){return Object.keys(ICON).filter(k=>this.profile[k]).map(k=>({k,href:socHref(k,this.profile[k]),icon:ICON[k]}))}
 },
 template:`<header>
  <img class="logo" :src="logo" alt="Logo Dekranasda Kabupaten Sidoarjo">
  <h1>{{ title }}</h1>
  <p class="bio">{{ bio }}</p>
  <nav class="social" aria-label="Media sosial">
   <a v-for="s in socials" :key="s.k" :href="s.href" target="_blank" rel="noopener" :aria-label="s.k"><svg viewBox="0 0 24 24" v-html="s.icon"></svg></a>
  </nav>
  <div class="tabs"><a href="#home" :class="{on:tab==='home'}">Home</a><a href="#shop" :class="{on:tab==='shop'}">Shop</a></div>
 </header>`
};
