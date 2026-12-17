// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const links = document.getElementById('links');
function setMenu(open){
  links.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Highlight the current section in the menu
const navLinks = [...links.querySelectorAll('a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => observer.observe(s));

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  [...form.elements].forEach(el => {
    if (!el.name) return;
    const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) {
    note.textContent = 'Please fill in every field with a valid email address.';
    note.className = 'form-note error';
    return;
  }
  const subject = encodeURIComponent('Portfolio message from ' + form.name.value.trim());
  const body = encodeURIComponent(form.msg.value.trim() + '\n\nFrom: ' + form.name.value.trim() + ' (' + form.email.value.trim() + ')');
  window.location.href = 'mailto:abbasizaid@gmail.com?subject=' + subject + '&body=' + body;
  note.textContent = 'Opening your email app. If nothing opens, write to abbasizaid@gmail.com.';
  note.className = 'form-note';
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Typing effect for the hero role
(function(){
  const el=document.getElementById('typed');
  const words=['web developer','Computer Science student','PHP and MySQL builder','fast learner'];
  if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches){return;}
  let w=0,c=0,del=false;
  function tick(){
    const word=words[w];
    el.textContent=word.slice(0,c);
    if(!del&&c===word.length){del=true;return setTimeout(tick,1600);}
    if(del&&c===0){del=false;w=(w+1)%words.length;}
    c+=del?-1:1;
    setTimeout(tick,del?35:70);
  }
  tick();
})();