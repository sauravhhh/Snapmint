const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.shot,.grid article,.split').forEach(el=>{el.classList.add('reveal');io.observe(el)});
