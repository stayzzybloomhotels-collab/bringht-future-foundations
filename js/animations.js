/* Scroll reveal. Elements with .reveal fade in once; data-d sets a stagger delay in seconds. */
(function(){
  document.querySelectorAll('.reveal[data-d]').forEach(function(e){e.style.setProperty('--d',e.dataset.d+'s')});
  if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.reveal').forEach(function(e){io.observe(e)});
})();
