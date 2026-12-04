(function(){
  var P={
    opal:{per:'per year',v:['7,000,000','3,500,000','3,000,000','2,000,000']},
    diamond:{per:'per half year',v:['5,000,000','2,500,000','2,000,000','1,000,000']},
    ruby:{per:'per month',v:['600,000','450,000','300,000','200,000']},
    pearl:{per:'per session',v:['40,000','30,000','25,000','20,000']}
  };
  var G=[['Company pool','15 children'],['Family pool','10 children'],['Family','3 children'],['Child','1 child']];
  var tiers=document.getElementById('tiers'), tabs=document.querySelectorAll('.pk-tabs button');
  function show(k){
    tabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===k?'true':'false')});
    tiers.setAttribute('aria-labelledby','t-'+k);
    tiers.innerHTML=G.map(function(g,i){return '<div class="tier'+(i===2?' feature':'')+'"><span class="who">'+g[0]+'</span><span class="kids">'+g[1]+'</span><span class="amt">'+P[k].v[i]+'</span><span class="per">'+P[k].per+'</span></div>'}).join('');
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
  show('opal');

  var pkBtn=document.getElementById('pkToggle'),pkTable=document.getElementById('pkTable');
  if(pkBtn&&pkTable){pkBtn.addEventListener('click',function(){
    var open=pkTable.hidden;pkTable.hidden=!open;
    pkBtn.setAttribute('aria-expanded',open?'true':'false');
    pkBtn.querySelector('[data-label]').textContent=open?'Hide all packages':'View all packages';
    pkBtn.querySelector('[data-chev]').classList.toggle('rotate-180',open);
  })}

  var nav=document.getElementById('top'),mb=document.getElementById('menuBtn');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  document.querySelectorAll('#navList a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')})});

  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1600)}
  document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){
    var t=b.dataset.copy;
    try{navigator.clipboard.writeText(t).then(function(){toast('Copied '+t)},function(){sel(b)})}catch(e){sel(b)}
  })});
  function sel(b){var v=b.parentNode.querySelector('.val');var r=document.createRange();r.selectNodeContents(v);var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Selected, press Ctrl+C to copy')}
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
