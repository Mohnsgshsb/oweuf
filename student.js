async function loadMaterials(){
document.getElementById('content').innerHTML='<h2>📘 الملازم</h2>';
}
async function loadVideos(){
document.getElementById('content').innerHTML='<h2>🎥 الفيديوهات</h2>';
}
async function loadSchedule(){
document.getElementById('content').innerHTML='<h2>📅 المواعيد</h2>';
}
async function logout(){
await supabase.auth.signOut();
location.href='index.html';
}