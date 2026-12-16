(() => {
 const menu=document.querySelector('.projects-menu');
 if(!menu)return;
 document.addEventListener('click',event=>{if(!menu.contains(event.target))menu.open=false;});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.open=false));
 const current=location.pathname.split('/').pop();
 menu.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
})();
