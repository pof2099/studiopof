window.pofIntro=function(targets,key){
  var app=key==='app',halt=app?420:1350,flug=app?560:700;key='pofIntro_'+(key||'x');
  try{
    if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  }catch(e){return}
  var hell=false;try{hell=!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: light)').matches}catch(e){}
  var FILM=hell?'#f4f4f1':'#000',TINTE=hell?'#121212':'#f4f2ee';
  var ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;z-index:99998;background:'+FILM+';display:grid;place-items:center;transition:background '+(app?.42:.55)+'s ease .1s;pointer-events:none';
  var lg=document.createElement('div');
  lg.style.cssText='width:min(42vw,240px);color:'+TINTE+';opacity:0;transform:scale(.94);transition:opacity '+(app?.28:.45)+'s ease,transform .6s cubic-bezier(.2,.8,.2,1);transform-origin:0 0;text-align:left;line-height:1';
  ov.appendChild(lg);
  var nm=null;if(!app){nm=document.createElement('div');nm.style.cssText='position:absolute;left:0;right:0;top:calc(50% + min(23vw,131px) + 30px);text-align:center;color:'+TINTE+';font:500 17px/1.4 Geist,-apple-system,system-ui,sans-serif;letter-spacing:-.01em;opacity:0;transition:opacity .4s ease';nm.innerHTML='Peer Otto Friedrich<br><span style="font-weight:400;font-size:14px;color:'+(hell?'#64635e':'#8e8e89')+'">'+(document.documentElement.lang==='en'?'Photography and architecture':'Fotografie und Architektur')+'</span>';ov.appendChild(nm)}document.documentElement.appendChild(ov);
  function find(){for(var i=0;i<targets.length;i++){var el=document.querySelector(targets[i]);if(!el)continue;var r=el.getBoundingClientRect();if(r.width>4&&r.height>4&&r.top<innerHeight)return el}return null}
  var t0=Date.now();
  (function wait(){var el=find();
    if(!el&&Date.now()-t0<(app?500:1500)){return setTimeout(wait,30)}
    if(!el){ov.remove();return}
    var svg=el.tagName.toLowerCase()==='svg'?el:(el.querySelector&&el.querySelector('svg'))||el.closest('svg');
    var er=el.getBoundingClientRect();
    if(svg){lg.innerHTML=svg.outerHTML;var s=lg.firstChild;if(s&&s.style){s.style.width='100%';s.style.height='auto';s.style.display='block'}}
    else{
      var cs=getComputedStyle(el),c=el.cloneNode(true);c.removeAttribute('id');c.style.cssText='font-family:'+cs.fontFamily+';font-weight:'+cs.fontWeight+';font-size:'+(parseFloat(cs.fontSize)*240/Math.max(10,er.width))+'px;display:inline-block;transform:'+cs.transform+';color:'+TINTE+';text-decoration:none';
      lg.appendChild(c);lg.style.width='auto'}
    el.style.visibility='hidden';
    requestAnimationFrame(function(){lg.style.opacity='1';if(nm)nm.style.opacity='1';lg.style.transform='scale(1)'});
    setTimeout(function(){
      var a=lg.getBoundingClientRect(),b=el.getBoundingClientRect(),k=b.width/a.width;
      lg.style.transition='transform '+flug+'ms cubic-bezier(.65,0,.25,1),color '+flug+'ms ease';lg.style.color=getComputedStyle(el).color;
      lg.style.transform='translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale('+k+')';
      if(nm){nm.style.transitionDuration='.2s';nm.style.opacity='0'}
      ov.style.background='rgba(0,0,0,0)';
      setTimeout(function(){el.style.visibility='';ov.remove()},flug+40);
    },halt);
  })();
};
