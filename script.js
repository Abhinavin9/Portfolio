// CURSOR
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX=0,mouseY=0,followerX=0,followerY=0;
document.addEventListener('mousemove',(e)=>{
  mouseX=e.clientX;mouseY=e.clientY;
  cursor.style.left=mouseX+'px';cursor.style.top=mouseY+'px';
});
function animFollower(){
  followerX+=(mouseX-followerX)*0.12;followerY+=(mouseY-followerY)*0.12;
  follower.style.left=followerX+'px';follower.style.top=followerY+'px';
  requestAnimationFrame(animFollower);
}
animFollower();
document.querySelectorAll('a,button,.skill-card,.cert-card,.project-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='translate(-50%,-50%) scale(2)';follower.style.opacity='0.3';});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='translate(-50%,-50%) scale(1)';follower.style.opacity='0.5';});
});

// THEME TOGGLE
const html=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const themeIcon=document.getElementById('themeIcon');
let isDark=true;
const savedTheme=localStorage.getItem('theme');
if(savedTheme){isDark=savedTheme==='dark';html.setAttribute('data-theme',savedTheme);themeIcon.className=isDark?'fas fa-sun':'fas fa-moon';}
themeToggle.addEventListener('click',()=>{
  isDark=!isDark;html.setAttribute('data-theme',isDark?'dark':'light');
  themeIcon.className=isDark?'fas fa-sun':'fas fa-moon';
  localStorage.setItem('theme',isDark?'dark':'light');
});

// NAVBAR SCROLL
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled',window.scrollY>50);
  updateActiveNav();
});
function updateActiveNav(){
  const sections=document.querySelectorAll('section[id]');
  const links=document.querySelectorAll('.nav-link');
  let current='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-200)current=s.getAttribute('id');});
  links.forEach(l=>{l.classList.remove('active');if(l.getAttribute('href')==='#'+current)l.classList.add('active');});
}

// HAMBURGER
const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
hamburger.addEventListener('click',()=>{
  navLinks.classList.toggle('open');
  const sp=hamburger.querySelectorAll('span');
  if(navLinks.classList.contains('open')){sp[0].style.transform='rotate(45deg) translate(5px,5px)';sp[1].style.opacity='0';sp[2].style.transform='rotate(-45deg) translate(5px,-5px)';}
  else{sp[0].style.transform='';sp[1].style.opacity='';sp[2].style.transform='';}
});
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',()=>{
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s=>{s.style.transform='';s.style.opacity='';});
}));

// ROLE CYCLING
const roles=['React & Node.js','Java & Spring Boot','MongoDB & MySQL','HTML, CSS & PHP','Full-Stack Development'];
let ri=0;const rc=document.getElementById('roleCycle');
if(rc){
  rc.style.transition='opacity 0.35s,transform 0.35s';
  setInterval(()=>{
    rc.style.opacity='0';rc.style.transform='translateY(-8px)';
    setTimeout(()=>{ri=(ri+1)%roles.length;rc.textContent=roles[ri];rc.style.opacity='1';rc.style.transform='translateY(0)';},350);
  },2800);
}

// SCROLL REVEAL
const revealEls=document.querySelectorAll('.reveal');
const ro=new IntersectionObserver((entries)=>{
  entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),(e.target.dataset.delay||0)*1000);ro.unobserve(e.target);}});
},{threshold:0.1});
revealEls.forEach((el,i)=>{el.dataset.delay=i*0.05;ro.observe(el);});

// CONTACT FORM
const form=document.getElementById('contactForm');
const formSuccess=document.getElementById('formSuccess');
if(form){form.addEventListener('submit',(e)=>{
  e.preventDefault();const btn=form.querySelector('button[type="submit"]');
  btn.textContent='Sending...';btn.disabled=true;
  setTimeout(()=>{formSuccess.classList.add('show');form.reset();btn.innerHTML='Send Message <i class="fas fa-paper-plane"></i>';btn.disabled=false;
    setTimeout(()=>formSuccess.classList.remove('show'),5000);},1500);
});}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(l=>l.addEventListener('click',(e)=>{
  e.preventDefault();const t=document.querySelector(l.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
}));

// SKILL CARD TILT
document.querySelectorAll('.skill-card').forEach(c=>{
  c.addEventListener('mousemove',(e)=>{const r=c.getBoundingClientRect();const x=e.clientX-r.left-r.width/2;const y=e.clientY-r.top-r.height/2;c.style.transform=`translateY(-5px) rotateX(${-y/10}deg) rotateY(${x/10}deg)`;});
  c.addEventListener('mouseleave',()=>{c.style.transform='';});
});

// PARALLAX ORBS
window.addEventListener('scroll',()=>{
  const s=window.scrollY;
  const o1=document.querySelector('.orb1');const o2=document.querySelector('.orb2');
  if(o1)o1.style.transform=`translateY(${s*0.15}px)`;
  if(o2)o2.style.transform=`translateY(${-s*0.1}px)`;
});
