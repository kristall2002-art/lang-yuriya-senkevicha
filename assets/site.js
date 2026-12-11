(function(){
  var d=document,h=d.documentElement;
  var b=d.querySelector('.burger'),hd=d.querySelector('.hdr');
  if(b&&hd)b.addEventListener('click',function(){hd.classList.toggle('open')});
  // длинное слово заголовка не влезает в строку (телефон) — уменьшаем шрифт заголовка, а не рвём слово по буквам
  function fit(){
    d.querySelectorAll('h1,h2,h3,.bento .big,.bento .t span').forEach(function(el){
      el.style.fontSize='';
      var cs=getComputedStyle(el),w=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      if(!(w>0))return;
      var ws=[];(el.textContent||'').split(/[ \t\r\n]+/).forEach(function(x){x.replace(/-/g,'-\n').split('\n').forEach(function(y){if(y.length>6)ws.push(y)})});
      if(!ws.length)return;
      var s=d.createElement('span');s.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0';el.appendChild(s);
      function widest(){var m=0;ws.forEach(function(x){s.textContent=x;m=Math.max(m,s.getBoundingClientRect().width)});return m}
      var f0=parseFloat(cs.fontSize),f=f0;
      while(widest()>w&&f>f0*.55){f-=1;el.style.fontSize=f+'px'}
      el.removeChild(s);
    });
  }
  var fs=parseFloat(localStorage.getItem('vfs')||'1');
  function setfs(v){fs=Math.max(1,Math.min(1.3,v));h.style.setProperty('--fs',fs);localStorage.setItem('vfs',fs);fit()}
  setfs(fs);
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);
  window.addEventListener('load',fit);
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});
  if(localStorage.getItem('vhc')==='1')h.setAttribute('data-hc','1');
  var ak=d.body&&d.body.getAttribute('data-altkind'),va=localStorage.getItem('valt');
  if(va==='1'||(va===null&&ak==='dark'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))h.setAttribute('data-alt','1');
  d.addEventListener('click',function(e){
    var t=e.target.closest('[data-a]');if(!t)return;
    var a=t.getAttribute('data-a');
    if(a==='plus')setfs(fs+.15);
    if(a==='minus')setfs(fs-.15);
    if(a==='hc'){var on=h.getAttribute('data-hc')==='1';if(on)h.removeAttribute('data-hc');else h.setAttribute('data-hc','1');localStorage.setItem('vhc',on?'0':'1')}
    if(a==='alt'){var o=h.getAttribute('data-alt')==='1';if(o)h.removeAttribute('data-alt');else h.setAttribute('data-alt','1');localStorage.setItem('valt',o?'0':'1')}
    if(a==='rec'){e.preventDefault();d.getElementById('rec').classList.add('on')}
    if(a==='close'){d.getElementById('rec').classList.remove('on')}
  });
  var m=d.getElementById('rec');if(m)m.addEventListener('click',function(e){if(e.target===m)m.classList.remove('on')});
  var q=d.getElementById('pq');
  if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase();d.querySelectorAll('[data-row]').forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(v)>=0?'':'none'})});
})();
