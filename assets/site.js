(function(){
  var b=document.querySelector('.menu-btn'),p=document.getElementById('site-menu'),root=document.documentElement;
  if(b&&p){
    function set(open){
      root.classList.toggle('menu-open',open);
      b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'Close menu':'Open menu');
      p.setAttribute('aria-hidden',!open);
      if(open){setTimeout(function(){p.querySelector('.menu-close').focus();},60);}else{b.focus();}
    }
    b.addEventListener('click',function(){set(!root.classList.contains('menu-open'));});
    document.querySelectorAll('[data-menu-close]').forEach(function(el){el.addEventListener('click',function(){set(false);});});
    p.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){root.classList.remove('menu-open');p.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('menu-open'))set(false);});
  }
  var fl=document.querySelector('.float'),hero=document.querySelector('.hero');
  if(fl&&hero){
    function chk(){fl.classList.toggle('hide',window.scrollY<hero.offsetHeight-80);}
    chk();window.addEventListener('scroll',chk,{passive:true});
  }
  var f=document.getElementById('inq');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var text='Hi, I\'m '+f.name.value.trim()+'. I\'m interested in '+f.unit.value+' at Costa Mira Beachtown Mactan.';
    if(f.phone.value.trim())text+=' My number is '+f.phone.value.trim()+'.';
    if(f.msg.value.trim())text+=' '+f.msg.value.trim();
    if(e.submitter&&e.submitter.value==='email'){
      window.location.href='mailto:info@propertypaletteph.com?subject='+encodeURIComponent('Costa Mira inquiry: '+f.unit.value)+'&body='+encodeURIComponent(text);
      return;
    }
    window.open('https://wa.me/639388694235?text='+encodeURIComponent(text),'_blank','noopener');
  });}
})();
