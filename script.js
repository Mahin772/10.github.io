const root=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('hasibur-theme');
if(savedTheme) root.dataset.theme=savedTheme;
themeToggle.addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';
  if(next==='light') delete root.dataset.theme; else root.dataset.theme=next;
  localStorage.setItem('hasibur-theme',next);
});
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
const words=['language','literature','technology','new ideas','better solutions'];
let wordIndex=0,charIndex=0,deleting=false;
const typed=document.getElementById('typedWord');
function typeLoop(){
  const word=words[wordIndex];
  charIndex+=deleting?-1:1;
  typed.textContent=word.slice(0,charIndex);
  let delay=deleting?55:95;
  if(!deleting&&charIndex===word.length){deleting=true;delay=1250}
  else if(deleting&&charIndex===0){deleting=false;wordIndex=(wordIndex+1)%words.length;delay=350}
  setTimeout(typeLoop,delay);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) typeLoop();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const progress=document.getElementById('progressBar');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
document.getElementById('year').textContent=new Date().getFullYear();
