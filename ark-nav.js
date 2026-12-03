/* ARK Learning Lab wayfinding, Wed 2 Dec 2026.
   Adds a clear Back + Home bar to every inner page, a floating Top / Home button
   and an arrow on links that leave the site (they open in a new tab).
   Thu 3 Dec 2026: light Liberland flag theme (white, pale gold, black rules).
   No tracking, no cookies, no network requests. */
(function(){
  var s=document.currentScript||document.querySelector('script[src$="ark-nav.js"]');
  var src=(s&&s.getAttribute('src'))||'';
  var root=src.indexOf('../')===0?'../':'';
  var home=root||'./';
  var isHome=!!(s&&s.hasAttribute('data-home'));
  var css='.wayfind{background:#fffdf4;color:var(--ink,#17150f);font-size:16px;border-bottom:1px solid var(--rule,#e6dfc6)}'+
  '.wayfind .wf-in{max-width:1100px;margin:auto;padding:6px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;min-height:56px}'+
  '.wayfind a.wf-btn{display:inline-flex;align-items:center;gap:6px;min-height:42px;padding:6px 16px;border:2px solid var(--ink,#17150f);border-radius:999px;color:var(--ink,#17150f);background:#fff;font:600 16px/1 var(--sans,inherit);text-decoration:none;transition:background .15s,color .15s,transform .15s}'+
  '.wayfind a.wf-btn:hover{background:var(--sun,#f5c518);color:var(--ink,#17150f)}.wayfind a.wf-btn:active{transform:scale(.97)}'+
  '.wayfind a.wf-home{background:var(--sun,#f5c518);color:var(--ink,#17150f)}.wayfind a.wf-home:hover{background:var(--ink,#17150f);color:var(--sun,#f5c518)}'+
  '.wayfind a.wf-btn:focus-visible{outline:3px solid var(--ink,#17150f);outline-offset:2px}'+
  '.wayfind .wf-here{margin-left:auto;font:500 13px/1.4 var(--mono,ui-monospace,monospace);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2,#4a4638)}'+
  '.wayfind .wf-here a{color:var(--ink,#17150f);text-decoration:underline;text-underline-offset:3px}'+
  '.wf-float{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:8px;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .2s,transform .2s}'+
  '.wf-float.on{opacity:1;pointer-events:auto;transform:none}'+
  '.wf-float a{display:inline-flex;align-items:center;min-height:48px;padding:10px 16px;border-radius:999px;background:#fff;color:var(--ink,#17150f);border:2px solid var(--ink,#17150f);font:600 15px/1 var(--sans,inherit);text-decoration:none;box-shadow:0 1px 2px rgba(23,21,15,.25),0 10px 24px rgba(23,21,15,.12)}'+
  '.wf-float a:hover{background:var(--sun,#f5c518);color:var(--ink,#17150f)}'+
  'a[data-ext]::after{content:"\\00a0\\2197";font-weight:700;text-decoration:none;display:inline-block}'+
  '@media(max-width:600px){.wayfind .wf-here{display:none}.wayfind .wf-in{padding:6px 16px}}'+
  '@media print{.wayfind,.wf-float{display:none!important}a[data-ext]::after{content:none}}';
  /* Pages that do not load style.css (for example the civic voting tool) get the light flag theme here. */
  var light=':root{--paper:#fffdf4;--wash:#fdf6d8}header{background:#fbf0b8!important;border-bottom:3px solid var(--ink,#17150f)}'+
  'button{background:var(--sun,#f5c518);color:var(--ink,#17150f);border-color:var(--ink,#17150f)}button:hover{background:var(--ink,#17150f);color:var(--sun,#f5c518)}'+
  'button.line{background:#fff;color:var(--ink,#17150f)}button.line:hover{background:var(--sun,#f5c518);color:var(--ink,#17150f)}'+
  'footer{background:#fbf0b8;border-top:3px solid var(--ink,#17150f);color:var(--ink,#17150f)}';
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
  ready(function(){
    var body=document.body,st=document.createElement('style');
    var hasShared=!!document.querySelector('link[href$="style.css"]');
    st.id='ark-nav-css';st.textContent=css+(!hasShared&&!isHome?light:'');document.head.appendChild(st);
    [].forEach.call(document.querySelectorAll('a[href^="http"]'),function(a){
      var h=a.hostname||'';
      if(h&&h!==location.hostname&&!/(^|\.)arklearninglab\.com$/.test(h)){
        a.target='_blank';a.rel='noopener';
        if(!a.querySelector('img,svg'))a.setAttribute('data-ext','');
        if(!a.title)a.title='Opens in a new tab';
      }
    });
    if(isHome)return;
    var title=(document.title||'').split('|')[0].trim()||'This page';
    var crumbs='<a href="'+home+'">Home</a>';
    if(/\/meritum\/[^\/]+\.html$/.test(location.pathname)&&!/\/meritum\/index\.html$/.test(location.pathname))crumbs+=' &rsaquo; <a href="./">Meritum College</a>';
    var bar=document.createElement('div');
    bar.className='wayfind noprint';bar.id='ark-top';
    bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Back and home');
    bar.innerHTML='<div class="wf-in"><a class="wf-btn wf-back" href="'+home+'">&larr; Back</a><a class="wf-btn wf-home" href="'+home+'">&#8962; Home</a><span class="wf-here">You are here: '+crumbs+' &rsaquo; '+esc(title)+'</span></div>';
    var skip=body.querySelector('.skip');
    body.insertBefore(bar,skip?skip.nextSibling:body.firstChild);
    var back=bar.querySelector('.wf-back');
    back.title='Go back to the previous page';
    back.addEventListener('click',function(e){if(history.length>1){e.preventDefault();history.back();}});
    var fl=document.createElement('div');
    fl.className='wf-float noprint';
    fl.innerHTML='<a href="#ark-top" aria-label="Back to top of page">&uarr; Top</a><a href="'+home+'" aria-label="ARK Learning Lab home">&#8962; Home</a>';
    body.appendChild(fl);
    function tick(){fl.classList.toggle('on',(window.scrollY||document.documentElement.scrollTop)>600);}
    window.addEventListener('scroll',tick,{passive:true});tick();
  });
})();
