/* Helper kecil */
const ICON={
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>',
 tiktok:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.3 2.6 2 4.3 5 4.5"/>',
 email:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
 whatsapp:'<path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.4 19z"/><path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>',
 threads:'<path d="M17.5 9.5C16.8 6 14.5 4.5 12 4.5 8.5 4.5 6 7 6 12s2.5 7.5 6 7.5c3 0 5-1.7 5-4 0-2.5-2.5-3.5-5-3.5-1.7 0-2.8.8-2.8 2s1 2 2.5 2c2.3 0 3.3-1.8 3.3-4.5"/>'
};
const TABLE_KEY={links:"links",collections:"cols",products:"prods"};
const cnt=n=>n+(n===1?" item":" items");
const isVisible=r=>r.visible!==false;
function socHref(k,v){
 if(k==="email")return "mailto:"+v;
 if(k==="whatsapp")return "https://wa.me/"+String(v).replace(/\D/g,"");
 return v;
}
const nextSort=arr=>arr.reduce((m,x)=>Math.max(m,x.sort||0),0)+1;
/* Harga format accounting. Admin boleh mengetik "150000", "150.000" atau "Rp 150.000";
   semuanya tampil sebagai Rp 150.000. Teks non-angka (mis. "Mulai dari...") ditampilkan apa adanya. */
function parseHarga(raw){
 let s=String(raw).replace(/rp\.?/ig,"").replace(/\s/g,"");
 if(!/^\d[\d.,]*$/.test(s))return null;
 if(/,\d{1,2}$/.test(s))s=s.replace(/\./g,"").replace(",",".");
 else if(!/^\d+\.\d{1,2}$/.test(s))s=s.replace(/[.,]/g,"");
 const n=Number(s);
 return isFinite(n)?n:null;
}
const NUM_ID=new Intl.NumberFormat("id-ID",{minimumFractionDigits:PRICE_DECIMALS,maximumFractionDigits:PRICE_DECIMALS});
function rupiah(raw){/* -> {cur:"Rp",amt:"150.000"} atau null bila bukan angka */
 if(raw==null||raw==="")return null;
 const n=parseHarga(raw);
 return n===null?null:{cur:PRICE_SYMBOL,amt:NUM_ID.format(n)};
}
const rupiahText=raw=>{const r=rupiah(raw);return r?r.cur+" "+r.amt:(raw||"")};
