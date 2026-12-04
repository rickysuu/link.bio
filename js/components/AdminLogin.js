/* Login admin (email + password Supabase Auth) */
const AdminLogin={
 data(){return {email:"",password:"",busy:false,err:""}},
 methods:{
  async submit(){
   this.busy=true;this.err="";
   const {error}=await db.auth.signInWithPassword({email:this.email.trim(),password:this.password});
   if(error){this.err="Login gagal: "+error.message;this.busy=false}
  }
 },
 template:`<form class="login-box" @submit.prevent="submit">
  <h2>Login Admin</h2>
  <p>Masuk untuk mengelola katalog.</p>
  <label for="em">Email</label>
  <input id="em" type="email" autocomplete="username" v-model="email" required>
  <label for="pw">Password</label>
  <input id="pw" type="password" autocomplete="current-password" v-model="password" required>
  <button class="go" type="submit" :disabled="busy">{{ busy?'Masuk…':'Masuk' }}</button>
  <div class="err" role="alert">{{ err }}</div>
  <p style="margin:14px 0 0"><a href="#home">← Kembali ke katalog</a></p>
 </form>`
};
