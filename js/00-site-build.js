/* Builds the page from data/site.js and data/projects.js. You normally never edit this file. */
(function(){
var S=window.SITE||{},P=window.PROJECTS||{},$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var fmt=function(s,tag){tag=tag||'em';return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<'+tag+'>$1</'+tag+'>').replace(/\|/g,'<br> ')};
var pad=function(n){return n<10?'0'+n:''+n};
var ARROW='<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
function safe(name,fn){try{fn()}catch(e){console.warn('[site-build] '+name+':',e)}}

/* ---- links ---- */
safe('links',function(){var L=S.links||{};
 $$('a[href*="behance.net"]').forEach(function(a){if(L.behance&&a.closest('nav,footer'))a.href=L.behance});
 $$('a[href*="linkedin.com"]').forEach(function(a){if(L.linkedin)a.href=L.linkedin});
 $$('a[href$=".pdf"]').forEach(function(a){if(L.cv)a.href=L.cv});
 $$('a[href^="mailto:"]').forEach(function(a){if(L.email){a.href='mailto:'+L.email;if(a.textContent.indexOf('@')>-1)a.textContent=L.email}});
 $$('a[href^="tel:"]').forEach(function(a){if(L.phone){a.href='tel:'+L.phone;if(L.phoneText)a.textContent=L.phoneText}});
 $$('.fc > div').forEach(function(d){var sm=$('small',d);if(sm&&/Location/i.test(sm.textContent)&&L.location){var n=d.lastChild;if(n&&n.nodeType===3)n.nodeValue=L.location;else d.appendChild(document.createTextNode(L.location))}});
 if(L.behance){var bb=$('.behbar');if(bb)bb.href=L.behance}
});

/* ---- hero ---- */
safe('hero',function(){var H=S.hero||{};
 if(H.headline)$('.hero .mk').innerHTML=fmt(H.headline);
 if(H.sub)$('.hero .sub').innerHTML=fmt(H.sub);
 if(H.name)$('.hero .name').innerHTML=fmt(H.name);
 if(H.designation)$('.hero .des').textContent=H.designation;
});

/* ---- skills ---- */
safe('skills',function(){var K=S.skills;if(!K)return;
 if(K.title)$$('.sk-top b').forEach(function(b){b.textContent=K.title});
 if(K.subtitle)$$('.sk-top em').forEach(function(b){b.textContent=K.subtitle});
 var it=K.items||[];
 var ul=$('.sk-static');if(ul)ul.innerHTML=it.map(function(k){return '<li><b>'+esc(k.title)+'</b><span>'+esc(k.text)+'</span><em>'+(k.tags||[]).map(esc).join(' · ')+'</em></li>'}).join('');
 var ol=$('#skl .stops');if(ol)ol.innerHTML=it.map(function(k,i){return '<li data-t="'+esc(k.title)+'" data-d="'+esc(k.text)+'" data-g="'+(k.tags||[]).map(esc).join('|')+'"><i class="nd"></i><span>'+pad(i+1)+'</span></li>'}).join('');
});

/* ---- work cards ---- */
safe('work',function(){var W=S.work||{};
 if(W.title)$('#work .wh').textContent=W.title;
 if(W.subtitle)$('#work .wsub').textContent=W.subtitle;
 var order=(W.order||Object.keys(P)).filter(function(k){return P[k]});
 window.__ORDER=order.slice();
 var html=order.map(function(slug){var p=P[slug],img=!!p.thumb,g=p.grad||['#17306b','#0a0f24'],tags=p.tags||[];
  var ph='<div class="ph" style="--a:'+esc(g[0])+';--b:'+esc(g[1])+'"><b>'+esc(p.mono||'')+'</b><ul>'+tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div>';
  var shot='<div class="shot">'+ph+(img?'<img class="cover" src="'+esc(p.thumb)+'" alt="'+esc(p.cardTitle||p.t)+'" loading="eager" decoding="async" style="--focus:'+esc(p.focus||'50% 50%')+'" onerror="this.remove()">':'')+'</div>';
  return '<a class="wc '+(img?'v3':'vx')+'" href="#" data-behance-url="'+esc(p.behance||'')+'" data-project="'+esc(slug)+'" data-tone="'+esc(p.tone||'dark')+'"><div class="wt"><span class="k">'+esc(p.cardLabel||p.k||'')+'</span><span class="t">'+esc(p.cardTitle||p.t)+'</span><span class="d">'+esc(p.card||p.d||'')+'</span></div>'+shot+'<span class="rm">Read more '+ARROW+'</span></a>'}).join('');
 var url=(S.links||{}).behance||'#',b=W.behbar;
 var bar=(b&&b.show===false)?'':'<a class="behbar" href="'+esc(url)+'" target="_blank" rel="noopener"><span>'+esc((b&&b.text)||'More projects on Behance')+'</span>'+ARROW+'</a>';
 $('#work .wgrid').innerHTML='<div class="wcol l">'+html+'</div><div class="wcol r" aria-hidden="true"></div>'+bar;
});

/* ---- flying cards ---- */
function pic(c){var im=c.image||'',p=P[c.project]||{};
 if(im==='cover')return p.thumb||'';
 var m=/^screen:(\d+)$/.exec(im);if(m){var x=(p.imgs||[])[+m[1]];return x?x[0]:(p.thumb||'')}
 return im}
window.__FLYING=function(){return (S.flying||[]).map(function(c,i){var p=P[c.project]||{},v=!!c.video;
 return {id:i+1,type:v?'reel':'project',aspect:v?'reel':(c.shape||'landscape'),mediaUrl:pic(c),reelVideoUrl:c.video||'',title:p.t||('Project '+(i+1)),category:p.k||'',caseStudyUrl:c.project||''}})};

/* ---- about ---- */
safe('about',function(){var A=S.about;if(!A)return;
 if(A.label)$('.ab-h').textContent=A.label;
 if(A.lead)$('.ab-lead').textContent=A.lead;
 if(A.role)$('.ab-role').textContent=A.role;
 var p=$('.ab-role');if(A.text&&p&&p.nextElementSibling&&p.nextElementSibling.tagName==='P')p.nextElementSibling.textContent=A.text;
 if(A.stats)$('.stats').innerHTML=A.stats.map(function(s){return '<div><b data-n="'+esc(s.n)+'" data-s="'+esc(s.suffix||'')+'">'+esc(s.text||(s.n+(s.suffix||'')))+'</b><small>'+esc(s.label)+'</small></div>'}).join('');
});

/* ---- experience tree ---- */
safe('experience',function(){var X=S.experience;if(!X)return;var tree=$('#tree');if(!tree)return;
 var th='<div class="th"><span>'+esc(X.title||'~/experience')+'</span><span>'+esc(X.range||'')+'</span></div>';
 var items=X.items||[];
 var rows=items.map(function(it,i){var id='x'+i,last=i===items.length-1;
  var ents=(it.entries||[]).map(function(e){return '<div class="xe"><div class="xh"><b>'+esc(e.title)+'</b><span>'+esc(e.meta||'')+'</span></div>'+(e.role?'<div class="xrl">'+esc(e.role)+'</div>':'')+((e.bullets||[]).length?'<ul>'+e.bullets.map(function(b){return '<li>'+esc(b)+'</li>'}).join('')+'</ul>':'')+'</div>'}).join('');
  return '<div class="xr'+(last?' last':'')+'" id="x-'+id+'"><button class="xb" type="button" aria-expanded="false" aria-controls="xp-'+id+'"><span class="pf">'+(last?'└── ':'├── ')+'</span><span class="xn">'+esc(it.folder)+'</span><span class="pm">+</span></button><div class="xp" id="xp-'+id+'"><div class="xi"><div class="xd">'+ents+'</div></div></div></div>'}).join('');
 var cv=$('.cv',tree);var cvHtml=cv?cv.outerHTML:'';
 var xall=$('.xall',tree);var xallHtml=xall?xall.outerHTML:'<div class="xall"><button type="button">[ expand all ]</button></div>';
 tree.innerHTML=th+rows+xallHtml+cvHtml;
 if(X.cvLabel){var a=$('.cvb',tree);if(a&&a.firstChild&&a.firstChild.nodeType===3)a.firstChild.nodeValue=X.cvLabel+' '}
 var l=(S.links||{}).cv;if(l){var b=$('.cvb',tree);if(b)b.href=l}
});

/* ---- footer ---- */
safe('footer',function(){var F=S.footer;if(!F)return;
 if(F.heading)$('.fh h2').innerHTML=fmt(F.heading,'mark');
 if(F.ticker&&F.ticker.length){var t=(F.ticker.join(' ✦ ')+' ✦ ');$('.tick > div').textContent=t+t}
 if(F.name)$('.fn p').textContent=F.name;
});
})();
