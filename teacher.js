async function loadStudents(){
document.getElementById('content').innerHTML='<h2>👨‍🎓 كل الطلاب</h2>';
}
async function loadMaterials(){
document.getElementById('content').innerHTML='<h2>📘 إدارة الملازم</h2>';
}
async function loadVideos(){
document.getElementById('content').innerHTML='<h2>🎥 إدارة الفيديوهات</h2>';
}
async function loadSchedule(){
document.getElementById('content').innerHTML='<h2>📅 إدارة المواعيد</h2>';
}
async function logout(){
await supabase.auth.signOut();
location.href='index.html';
}