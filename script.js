
// Simple reveal on scroll
document.addEventListener('DOMContentLoaded', function(){
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('show');
    });
  }, {threshold:0.12});
  reveals.forEach(r=>obs.observe(r));

  // small parallax tilt for device element
  const device = document.getElementById('device');
  if(device){
    document.addEventListener('mousemove', (ev)=>{
      const rect = device.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (ev.clientX - cx)/20;
      const dy = (ev.clientY - cy)/30;
      device.style.transform = `rotate(${ -12 + dx }deg) translateY(${ -dy }px)`;
    });
  }
});
