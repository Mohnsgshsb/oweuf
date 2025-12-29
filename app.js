async function signup(){
const email=document.getElementById('email').value;
const password=document.getElementById('password').value;
const stage=document.getElementById('stage').value;

const { user, error } = await supabase.auth.signUp({
  email,password,
  options:{ data:{ stage } }
});

if(error) return alert(error.message);
location.href='dashboard.html';
}

async function login(){
const email=document.getElementById('email').value;
const password=document.getElementById('password').value;

const { error } = await supabase.auth.signInWithPassword({ email,password });
if(error) return alert(error.message);
location.href='dashboard.html';
}