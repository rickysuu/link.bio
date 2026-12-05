/* Logo, judul, subtitle, ikon sosial, tab Home/Shop (semua dari Supabase) */
const ProfileHeader={
 props:{profile:Object,tab:String},
 computed:{
  logo(){return this.profile.logo_url||LOGO},
  title(){return this.profile.name||"Katalog Dekranasda Sidoarjo"},
  bio(){return this.profile.bio||"Katalog resmi Dekranasda Sidoarjo, temukan produk lokal berkualitas untuk kebutuhan pribadi maupun hadiah spesial."},
  socials(){return SOCIAL_ORDER.filter(k=>SOCIAL_ALWAYS||this.profile[k]).map(k=>({k,on:!!this.profile[k],href:this.profile[k]?socHref(k,this.profile[k]):null,icon:ICON[k]}))}
 },
 template:`<header :class="{hasbanner:!!profile.banner_url}">
  <img v-if="profile.banner_url" class="banner" :src="profile.banner_url" alt="Banner">
  <img class="logo" :src="logo" alt="Logo Dekranasda Kabupaten Sidoarjo">
  <h1>{{ title }}</h1>
  <p class="bio">{{ bio }}</p>
  <nav class="social" aria-label="Media sosial">
   <a v-for="s in socials" :key="s.k" :href="s.href" :class="{off:!s.on}" :target="s.on?'_blank':null" rel="noopener" :aria-label="s.k"><svg viewBox="0 0 24 24" v-html="s.icon"></svg></a>
  </nav>
  <div class="tabs"><a href="#home" :class="{on:tab==='home'}">Home</a><a href="#shop" :class="{on:tab==='shop'}">Shop</a></div>
 </header>`
};
