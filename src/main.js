(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  var f=document.getElementById('inquiry');if(!f)return;
  var q=new URLSearchParams(location.search).get('service'),s=f.elements['service'];
  if(q&&s){for(var i=0;i<s.options.length;i++){if(s.options[i].value===q){s.selectedIndex=i}}}
  var br=new URLSearchParams(location.search).get('brand'),m=f.elements['message'];
  if(br&&m&&!m.value){m.value='I am interested in a '+br+' franchise. My location: '}
  var st=document.getElementById('status'),btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.elements['_honey'].value)return;
    btn.disabled=true;btn.textContent='Sending…';st.className='status';st.textContent='';
    fetch(f.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)})
      .then(function(r){if(!r.ok)throw 0;return r.json().catch(function(){return{}})})
      .then(function(){f.reset();st.className='status ok';st.textContent='Thank you. Your inquiry has been sent and we will reply by email shortly.'})
      .catch(function(){st.className='status err';st.textContent='Sorry, that did not send. Please try again or email us directly.'})
      .finally(function(){btn.disabled=false;btn.textContent='Send inquiry'});
  });
})();
