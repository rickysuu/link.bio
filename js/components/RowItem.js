/* Satu baris item di halaman admin */
const RowItem={
 props:{row:Object,img:String,title:String,sub:String},
 emits:["vis","edit","del"],
 computed:{off(){return this.row.visible===false}},
 template:`<div class="row" :class="{off:off}">
  <div class="th"><img v-if="img" :src="img" alt=""><span v-else>🛍️</span></div>
  <div class="rt"><b>{{ title }}</b><small>{{ sub }}</small></div>
  <div class="ra">
   <slot></slot>
   <button @click="$emit('vis')" :aria-label="off?'Tampilkan':'Sembunyikan'" :title="off?'Tampilkan':'Sembunyikan'">{{ off?'🙈':'👁️' }}</button>
   <button @click="$emit('edit')" aria-label="Edit" title="Edit">✏️</button>
   <button @click="$emit('del')" aria-label="Hapus" title="Hapus">🗑️</button>
  </div>
 </div>`
};
