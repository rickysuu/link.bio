/* Form tambah/ubah (dialog) untuk link, koleksi, produk, dan profil */
const FIELDS={
 links:[{k:"title",label:"Judul link"},{k:"subtitle",label:"Keterangan (opsional)"},{k:"url",label:"URL tujuan (atau #shop)"},{k:"image_url",label:"Gambar (opsional)",type:"img"}],
 collections:[{k:"title",label:"Nama koleksi"},{k:"cover_url",label:"Gambar sampul (opsional)",type:"img"}],
 products:[{k:"name",label:"Nama produk"},{k:"price",label:"Harga, contoh: Rp 150.000"},{k:"shopee_url",label:"Link produk di Shopee"},{k:"link_title",label:"Judul tombol link (contoh: Beli di Shopee)"},{k:"image_url",label:"Foto produk",type:"img"}],
 profile:[{k:"name",label:"Nama katalog (judul)"},{k:"bio",label:"Bio (subtitle)",type:"area"},{k:"logo_url",label:"Logo",type:"img"},{k:"instagram",label:"URL Instagram"},{k:"tiktok",label:"URL TikTok"},{k:"email",label:"Email"},{k:"whatsapp",label:"Nomor WhatsApp (contoh: 6281234567890)"},{k:"threads",label:"URL Threads"}]
};
const REQUIRED=["title","name","url"];
const NOUN={links:"link",collections:"koleksi",products:"produk"};

const EntityForm={
 props:{table:String,row:Object,extra:Object},
 emits:["close"],
 data(){
  const fields=FIELDS[this.table],isNew=!this.row.id&&this.table!=="profile",model={};
  fields.forEach(f=>{model[f.k]=this.row[f.k]||(f.k==="link_title"&&isNew?"Beli di Shopee":"")});
  return {fields,model,files:{},busy:false,err:"",isNew};
 },
 computed:{heading(){return this.table==="profile"?"Edit profil":(this.isNew?"Tambah ":"Edit ")+NOUN[this.table]}},
 mounted(){this.$refs.dlg.showModal()},
 methods:{
  required(k){return REQUIRED.includes(k)},
  pick(k,e){this.files[k]=e.target.files[0]},
  async save(){
   this.busy=true;this.err="";
   try{
    const o={};
    for(const f of this.fields){const v=this.model[f.k];o[f.k]=(v==null?"":String(v)).trim()||null}
    for(const f of this.fields){
     if(f.type!=="img")continue;
     const file=this.files[f.k];
     if(file&&file.size){
      const path=Date.now()+"-"+file.name.replace(/[^\w.\-]/g,"_");
      const up=await db.storage.from("catalog").upload(path,file);
      if(up.error)throw up.error;
      o[f.k]=db.storage.from("catalog").getPublicUrl(path).data.publicUrl;
     }
    }
    let q;
    if(this.table==="profile")q=db.from("profile").upsert({id:1,...o});
    else if(this.row.id)q=db.from(this.table).update(o).eq("id",this.row.id);
    else{o.sort=nextSort(store[TABLE_KEY[this.table]]);Object.assign(o,this.extra||{});q=db.from(this.table).insert(o)}
    const {error}=await q;
    if(error)throw error;
    await loadData();
    this.$refs.dlg.close();
   }catch(e){this.err=e.message||String(e);this.busy=false}
  }
 },
 template:`<dialog ref="dlg" @close="$emit('close')">
  <form @submit.prevent="save">
   <h3>{{ heading }}</h3>
   <template v-for="f in fields" :key="f.k">
    <label :for="'f_'+f.k">{{ f.label }}</label>
    <textarea v-if="f.type==='area'" :id="'f_'+f.k" v-model="model[f.k]"></textarea>
    <div v-else-if="f.type==='img'" class="fr">
     <input type="url" :id="'f_'+f.k" v-model="model[f.k]" placeholder="URL gambar atau unggah →">
     <input type="file" accept="image/*" :aria-label="'Unggah '+f.label" @change="pick(f.k,$event)">
    </div>
    <input v-else type="text" :id="'f_'+f.k" v-model="model[f.k]" :required="required(f.k)">
   </template>
   <div class="err" role="alert">{{ err }}</div>
   <div class="dl">
    <button type="button" @click="$refs.dlg.close()">Batal</button>
    <button type="submit" class="go2" :disabled="busy">{{ busy?'Menyimpan…':'Simpan' }}</button>
   </div>
  </form>
 </dialog>`
};
