(function(){
  /* ---------- Consentimento de cookies (LGPD) + Google Analytics ---------- */
  var KEY='bo_cookie_consent', GA_ID=window.GA_ID||'G-C6KKGC291W', gaLoaded=false;
  function getC(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function setC(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }
  function loadGA(){
    if(gaLoaded) return; gaLoaded=true;
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',GA_ID);
  }
  function clearGA(){
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(n==='_ga'||n.indexOf('_ga_')===0||n==='_gid'){
        ['','.'+location.hostname,'.'+location.hostname.replace(/^www\./,'')].forEach(function(d){
          document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');
        });
      }
    });
  }
  function hideBanner(){
    var b=document.getElementById('cookieBanner'); if(b) b.remove();
    document.body.classList.remove('has-cookie-banner');
  }
  function showBanner(){
    if(document.getElementById('cookieBanner')) return;
    var b=document.createElement('div'); b.id='cookieBanner'; b.className='cookie-banner';
    b.setAttribute('role','dialog'); b.setAttribute('aria-label','Aviso de cookies');
    b.innerHTML='<div class="cookie-inner"><p>Usamos cookies de estatística (Google Analytics) para entender como o site é usado e melhorá-lo. Eles só são ativados se você aceitar. <a href="/politica-de-privacidade/">Política de Privacidade</a></p>'+
      '<div class="cookie-actions"><button type="button" class="btn btn-outline-green" data-cookie="denied">Recusar</button><button type="button" class="btn btn-amarelo" data-cookie="granted">Aceitar</button></div></div>';
    document.body.appendChild(b); document.body.classList.add('has-cookie-banner');
    b.querySelectorAll('[data-cookie]').forEach(function(btn){
      btn.addEventListener('click',function(){
        var v=btn.getAttribute('data-cookie'), prev=getC(); setC(v); hideBanner();
        if(v==='granted'){ loadGA(); }
        else if(prev==='granted'){ clearGA(); location.reload(); }
      });
    });
  }
  window.boConsent=function(){ return getC()==='granted'; };
  if(getC()==='granted') loadGA(); else if(getC()!=='denied') showBanner();
  document.querySelectorAll('[data-cookie-prefs]').forEach(function(a){
    a.addEventListener('click',function(e){ e.preventDefault(); showBanner(); });
  });

  /* ---------- Menu mobile ---------- */
  var btn=document.getElementById('hamburgerBtn'), menu=document.getElementById('mobileMenu');
  function setMenu(open){
    menu.classList.toggle('is-open',open); btn.classList.toggle('is-open',open);
    btn.setAttribute('aria-expanded',String(open)); document.body.style.overflow=open?'hidden':'';
  }
  btn.addEventListener('click',function(){ setMenu(!menu.classList.contains('is-open')); });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setMenu(false); });

  /* ---------- Eventos (só enviados com consentimento) ---------- */
  function track(name,p){ if(window.boConsent() && typeof gtag==='function') gtag('event',name,p||{}); }
  document.querySelectorAll('a[href*="wa.me"]').forEach(function(a){
    a.addEventListener('click',function(){
      var s=a.closest('section,header,footer,aside');
      track('whatsapp_click',{page_path:location.pathname,link_location:s?(s.id||s.className.split(' ')[0]||s.tagName.toLowerCase()):'flutuante',link_text:a.textContent.trim(),event_category:'contato'});
      if(s&&s.classList.contains('cta-band')) track('generate_lead',{page_path:location.pathname,event_category:'conversao'});
    });
  });
  document.querySelectorAll('[data-ga-event="phone_click"],[data-ga-event="como_chegar"],[data-ga-event="avaliar_google"]').forEach(function(a){
    a.addEventListener('click',function(){ track(a.getAttribute('data-ga-event'),{page_path:location.pathname}); });
  });
})();
