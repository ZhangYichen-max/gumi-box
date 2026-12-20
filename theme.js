/* 主题切换：cookies 存储，默认亮色 */
function getTheme(){
  const m=document.cookie.match(/(?:^|;\s*)theme=(light|dark)/);
  return m?m[1]:'light';
}
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  const b=document.getElementById('themeBtn');
  if(b)b.textContent=t==='dark'?'☀️':'🌙';
}
function toggleTheme(){
  const t=getTheme()==='dark'?'light':'dark';
  document.cookie='theme='+t+';path=/;max-age=31536000;SameSite=Lax';
  applyTheme(t);
}
applyTheme(getTheme());
