const root=document.documentElement;
const theme=document.querySelector('#theme');
function setTheme(mode){root.dataset.theme=mode;theme.textContent=mode==='dark'?'☀':'☾';theme.setAttribute('aria-label',mode==='dark'?'Switch to light mode':'Switch to dark mode');try{localStorage.setItem('bsp-theme',mode)}catch(e){}}
setTheme(root.dataset.theme==='dark'?'dark':'light');theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const menu=document.querySelector('#menu'),links=document.querySelector('#navlinks');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
