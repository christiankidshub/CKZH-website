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
  if(tiers){
    tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
    show('opal');
  }

  var pkBtn=document.getElementById('pkToggle'),pkTable=document.getElementById('pkTable');
  if(pkBtn&&pkTable){pkBtn.addEventListener('click',function(){
    var open=pkTable.hidden;pkTable.hidden=!open;
    pkBtn.setAttribute('aria-expanded',open?'true':'false');
    pkBtn.querySelector('[data-label]').textContent=open?'Hide all packages':'View all packages';
    pkBtn.querySelector('[data-chev]').classList.toggle('rotate-180',open);
  })}

  var nav=document.getElementById('top'),mb=document.getElementById('menuBtn');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  document.querySelectorAll('#navList a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');closeSubs()})});

  // "About Us" dropdown: opens on hover/focus (CSS) and on the chevron button (touch, keyboard)
  var subs=document.querySelectorAll('.has-sub');
  function closeSubs(except){subs.forEach(function(li){if(li!==except){li.classList.remove('open');li.querySelector('.sub-btn').setAttribute('aria-expanded','false')}})}
  subs.forEach(function(li){
    var b=li.querySelector('.sub-btn');
    b.addEventListener('click',function(e){e.stopPropagation();var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o);closeSubs(li)});
  });
  document.addEventListener('click',function(e){if(!e.target.closest('.has-sub'))closeSubs()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSubs();nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});

  // highlight the current page in the menu (body data-page="...")
  var page=document.body.dataset.page;
  if(page){
    document.querySelectorAll('#navList [data-nav="'+page+'"]').forEach(function(a){a.setAttribute('aria-current','page')});
    if(page==='founder'){var ab=document.querySelector('#navList [data-nav="about"]');if(ab)ab.setAttribute('aria-current','page')}
  }

  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1600)}
  document.querySelectorAll('button.copy[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    var t=b.dataset.copy;
    try{navigator.clipboard.writeText(t).then(function(){toast('Copied '+t)},function(){sel(b)})}catch(e){sel(b)}
  })});
  function sel(b){var v=b.closest('.crow').querySelector('.val');var r=document.createRange();r.selectNodeContents(v);var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Selected, press Ctrl+C to copy')}
  // Enquiry forms (Careers, Support) are sent by FormSubmit to christiankzhub@gmail.com
  document.querySelectorAll('form.fs-form').forEach(function(f){
    var nx=f.querySelector('[name="_next"]');
    if(nx){if(/^https?:$/.test(location.protocol))nx.value=location.origin+location.pathname+'?sent=1#'+f.closest('section').id;else nx.remove()}
    if(/[?&]sent=1/.test(location.search)){var ok=f.parentNode.querySelector('.form-sent');if(ok)ok.hidden=false}
    f.addEventListener('submit',function(e){
      if(e.defaultPrevented)return;
      var b=f.querySelector('button[type="submit"]');b.disabled=true;b.lastChild.textContent=' Sending…';
    });
  });

  // Careers: at least one "preferred involvement", and a PDF/Word CV of 5 MB or less
  var cf=document.getElementById('careersForm');
  if(cf){
    var cv=document.getElementById('cvFile'),cvErr=document.getElementById('cvErr'),invErr=document.getElementById('invErr');
    var okType=/\.(pdf|docx?)$/i;
    function cvOk(){var x=cv.files[0];var ok=!x||(okType.test(x.name)&&x.size<=5*1024*1024);cvErr.hidden=ok;return ok}
    cv.addEventListener('change',cvOk);
    cf.addEventListener('change',function(e){if(e.target.name==='Preferred involvement')invErr.hidden=true});
    cf.addEventListener('submit',function(e){
      var inv=cf.querySelector('[name="Preferred involvement"]:checked');invErr.hidden=!!inv;
      if(!inv||!cvOk()){e.preventDefault();(inv?cv:cf.querySelector('#involvement input')).focus()}
    },true);
  }

  // Support: "Sponsorship enquiry" / "Donation enquiry" links pre-select the matching option
  document.querySelectorAll('a[data-interest]').forEach(function(a){a.addEventListener('click',function(){
    var r=document.querySelector('#supportForm input[value="'+a.dataset.interest+'"]');if(r)r.checked=true;
  })});

  // Impact & testimonials: only verified statistics and consented testimonials are shown;
  // the section stays hidden while it has none.
  var imp=document.getElementById('impact');
  if(imp){
    imp.querySelectorAll('.stat:not([data-verified="yes"]),.quote-card:not([data-consent="yes"])').forEach(function(x){x.remove()});
    var st=imp.querySelector('.impact-stats'),qc=imp.querySelector('.quote-cards');
    if(!st.children.length)st.remove();
    if(!qc.children.length)qc.remove();
    if(imp.querySelector('.stat,.quote-card'))imp.hidden=false;
  }

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
