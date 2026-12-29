(()=>{const b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
b&&b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const d=(new Date().getDay()+6)%7;document.querySelectorAll('.hours tr[data-day="'+d+'"]').forEach(r=>r.classList.add('today'));
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -40px'}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));})();
