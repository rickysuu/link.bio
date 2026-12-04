/* Tombol menu: Login, Chat WhatsApp, Tutup tab */
const AppMenu={
 props:{whatsapp:String},
 data(){return {open:false,note:""}},
 computed:{chatHref(){return this.whatsapp?socHref("whatsapp",this.whatsapp):"#"}},
 mounted(){
  this._click=e=>{if(this.open&&!this.$el.contains(e.target))this.close()};
  this._key=e=>{if(e.key==="Escape"&&this.open)this.close()};
  document.addEventListener("click",this._click);
  document.addEventListener("keydown",this._key);
 },
 unmounted(){document.removeEventListener("click",this._click);document.removeEventListener("keydown",this._key)},
 methods:{
  toggle(){this.open=!this.open;if(!this.open)this.note=""},
  close(){this.open=false;this.note=""},
  chat(e){if(!this.whatsapp){e.preventDefault();this.note="Nomor WhatsApp belum diisi oleh admin."}else this.close()},
  closeTab(){
   window.close();
   setTimeout(()=>{this.note="Browser tidak mengizinkan menutup tab ini secara otomatis. Silakan tutup tab secara manual."},300);
  }
 },
 template:`<div class="menu">
  <button class="mbtn" aria-label="Menu" :aria-expanded="String(open)" aria-controls="mpanel" @click.stop="toggle"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div class="mpanel" id="mpanel" v-if="open">
   <a href="#admin" @click="close">🔑 Login</a>
   <a :href="chatHref" target="_blank" rel="noopener" @click="chat">💬 Chat WhatsApp</a>
   <button type="button" @click="closeTab">✖ Tutup tab</button>
   <div class="mnote" v-if="note" role="status">{{ note }}</div>
  </div>
 </div>`
};
