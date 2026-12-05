/* Baris item admin dengan menu tindakan ringkas */
const RowItem={
 props:{row:Object,img:String,title:String,sub:String},
 emits:["vis","edit","del"],
 data(){return {menuOpen:false}},
 computed:{off(){return this.row.visible===false}},
 mounted(){this._outside=e=>{if(!this.$el.contains(e.target))this.menuOpen=false};document.addEventListener("click",this._outside)},
 unmounted(){document.removeEventListener("click",this._outside)},
 template:`<div class="row" :class="{off:off}">
  <div class="drag-grip" title="Geser untuk mengurutkan">⠿</div>
  <div class="th"><img v-if="img" :src="img" alt=""><span v-else>🛍️</span></div>
  <div class="rt"><b>{{ title }}</b><small>{{ sub }}</small></div>
  <div class="ra"><slot></slot>
   <div class="row-menu-wrap"><button class="more-btn" @click.stop="menuOpen=!menuOpen" :aria-expanded="String(menuOpen)" aria-label="Menu tindakan">⋯</button>
    <div v-if="menuOpen" class="row-menu" @click="menuOpen=false">
     <button @click="$emit('vis')">{{ off?'Tampilkan':'Sembunyikan' }}</button>
     <button @click="$emit('edit')">✎ Edit</button>
     <button class="danger" @click="$emit('del')">⌫ Hapus</button>
    </div>
   </div>
  </div>
 </div>`
};
