// Small UI helpers: mobile menu toggle and entrance animations
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if(btn && menu){
    btn.addEventListener('click', ()=> menu.classList.toggle('open'))
  }
  // Add animate-in to key blocks for subtle entrance
  const animateTargets = document.querySelectorAll('.animate-target');
  animateTargets.forEach((el,i)=> setTimeout(()=> el.classList.add('animate-in'), 80*i));
});
// Course filter and modal helpers
document.addEventListener('DOMContentLoaded', function(){
  // Filter modules on learning page
  const filterBtns = document.querySelectorAll('[data-filter]');
  const modules = document.querySelectorAll('.course-card');
  filterBtns.forEach(btn=> btn.addEventListener('click', ()=>{
    const f = btn.getAttribute('data-filter');
    filterBtns.forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    modules.forEach(m=>{
      if(f === 'all' || m.dataset.level === f){ m.style.display = '' } else { m.style.display = 'none' }
    })
  }))

  // Modal open/close
  const modal = document.getElementById('courseModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  document.querySelectorAll('[data-open-course]').forEach(btn=> btn.addEventListener('click', ()=>{
    const id = btn.getAttribute('data-open-course');
    const title = btn.closest('.course-card')?.querySelector('.course-title')?.innerText || 'Course';
    if(modal){
      modal.querySelector('.modal-title').innerText = title;
      modalBackdrop.classList.add('open');
    }
  }))
  document.querySelectorAll('[data-close-modal]').forEach(btn=> btn.addEventListener('click', ()=> modalBackdrop.classList.remove('open')))
  if(modalBackdrop) modalBackdrop.addEventListener('click', (e)=>{ if(e.target === modalBackdrop) modalBackdrop.classList.remove('open') })
  
  // Contact form basic front-end validation (no backend)
  const contactForms = document.querySelectorAll('.contact-form');
  contactForms.forEach(form=> form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    if(!name || !email || !message){
      alert('Please complete all fields before sending.');
      return;
    }
    form.querySelector('[type="submit"]').innerText = 'Sent ✓';
    setTimeout(()=> form.querySelector('[type="submit"]').innerText = 'Send Message', 2000);
  }))
});
