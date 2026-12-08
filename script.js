const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const themeButton=document.querySelector('.theme-toggle');
if(localStorage.getItem('sfo-theme')==='dark')document.body.classList.add('dark');
themeButton?.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('sfo-theme',document.body.classList.contains('dark')?'dark':'light')});
document.querySelector('#year').textContent=new Date().getFullYear();
const toast=document.querySelector('.toast');let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
document.querySelector('.copy-email')?.addEventListener('click',async e=>{try{await navigator.clipboard.writeText(e.currentTarget.dataset.copy);notify('Email address copied')}catch{notify('Email: s.f.ojonuba@gmail.com')}});
const lightbox=document.querySelector('.lightbox');const lightboxImg=lightbox.querySelector('img');const lightboxCaption=lightbox.querySelector('figcaption');
document.querySelectorAll('[data-lightbox]').forEach(button=>button.addEventListener('click',()=>{lightboxImg.src=button.dataset.lightbox;lightboxImg.alt=button.querySelector('img').alt;lightboxCaption.textContent=button.dataset.caption||'';lightbox.hidden=false;document.body.style.overflow='hidden'}));
function closeLightbox(){lightbox.hidden=true;lightboxImg.src='';document.body.style.overflow=''}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lightbox.hidden)closeLightbox()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.section-heading,.capability-card,.featured-project,.map-card,.mini-project,.timeline-item,.publication,.education-entry').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
const sections=[...document.querySelectorAll('main section[id]')];const links=[...document.querySelectorAll('.main-nav a[href^="#"]')];const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>activeObserver.observe(section));
