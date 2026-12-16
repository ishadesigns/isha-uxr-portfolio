(() => {
  const root=document.body;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches;
  try {if(localStorage.getItem('isha-motion')==='paused')paused=true;}catch{}
  const toggle=document.querySelector('.motion-toggle');
  function setMotion(value){paused=value;root.dataset.motion=paused?'paused':'playing';if(toggle){toggle.textContent=paused?'Resume motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));}if(paused)document.documentElement.style.setProperty('--hero-y','0px');}
  setMotion(paused);
  toggle?.addEventListener('click',()=>{setMotion(!paused);try{localStorage.setItem('isha-motion',paused?'paused':'playing');}catch{}});
  reduced.addEventListener('change',e=>setMotion(e.matches));
  document.querySelectorAll('h1,h2').forEach(h=>{
    if(h.children.length||h.textContent.length>180)return;
    const text=h.textContent.trim();h.setAttribute('aria-label',text);h.classList.add('word-heading');h.textContent='';
    text.split(/\s+/).forEach((word,i)=>{const s=document.createElement('span');s.className='word';s.style.setProperty('--word',i);s.setAttribute('aria-hidden','true');s.textContent=word;h.append(s,document.createTextNode(' '));});
  });
  root.classList.add('motion-ready');
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}},{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  document.querySelectorAll('.word-heading,.cs-section-head,.note-card,.work-card,.persona,.research-diagram,.perspective-intro,.manifesto-foot,.cs-figure').forEach((el,i)=>{if(!el.classList.contains('word-heading'))el.classList.add('reveal');observer.observe(el);});
  let queued=false;
  function updateScroll(){queued=false;const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--reading',max>0?Math.min(1,scrollY/max):0);if(!paused&&!reduced.matches)document.documentElement.style.setProperty('--hero-y',Math.min(70,scrollY*.12)+'px');}
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
  const clock=document.querySelector('.live-time');
  function setClock(){if(clock)clock.textContent=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'}).format(new Date())+' · New York';}setClock();if(clock)setInterval(setClock,60000);
  const stages=[
    'Define the research goals before choosing the methods. Start with the decision the team needs to make.',
    'Listen through interviews, surveys, and contextual inquiry. Make room for the experiences that challenge your assumptions.',
    'Connect observations through synthesis, behavior mapping, and journey mapping. Preserve the context behind each theme.',
    'Turn insights into a clear product direction. Evaluate the proposed experience and communicate what the evidence supports.'
  ];
  const tabs=[...document.querySelectorAll('[data-stage]')],panel=document.getElementById('stage-description');
  function activate(index){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;});if(panel){panel.textContent=stages[index];panel.setAttribute('aria-labelledby','stage-'+index);}}
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(i));tab.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();activate(n);tabs[n].focus();});});
  const current=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.floating-nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
  document.querySelectorAll('.case-outline a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
})();
