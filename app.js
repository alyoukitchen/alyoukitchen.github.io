const WA='201114184259';
const $=i=>document.getElementById(i);
const f=n=>Math.round(n).toLocaleString('en-US');
const ic=n=>'<svg class="i"><use href="#ic-'+n+'"/></svg>';
function waUrl(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
function bookMsg(){
  const n=$('cn').value.trim(),p=$('cp').value.trim(),a=$('ca').value.trim();
  if(!n||!p)return null;
  return 'طلب معاينة - اليو كيتشن\nالاسم: '+n+'\nالتليفون: '+p+(a?'\nالمنطقة / المقاس: '+a:'');
}
function book(){
  const n=$('cn').value.trim(),p=$('cp').value.trim();
  if(!n){alert('اكتب اسمك');$('cn').focus();return}
  if(!p){alert('اكتب رقم التليفون');$('cp').focus();return}
  location.href=waUrl(bookMsg());
}
let PF='all',VF='all';
const BR={combeen:['Combeen','w'],craftline:['Craftline','b']};
function bd(b){return b&&BR[b]?'<b class="bd '+BR[b][1]+'">'+BR[b][0]+'</b>':'<b class="bd n">بروفايل غير محدد</b>'}
function chips(id,cur,set){const el=$(id);if(!el)return;el.innerHTML=[['all','الكل'],['combeen','Combeen أبيض'],['craftline','Craftline بيج']].map(c=>`<button class="${cur===c[0]?'on':''}" onclick="${set}('${c[0]}')">${c[1]}</button>`).join('')}
function gPhotos(){chips('c-photo',PF,'setPF');const g=$('g-photo');if(!g)return;
 g.innerHTML=MEDIA.photos.filter(p=>PF==='all'||p.brand===PF).map(p=>`<figure class="tile"><img loading="lazy" src="${p.src}" alt="" onclick="lb(this.src)"></figure>`).join('')||'<div class="note">مفيش صور في الفلتر ده.</div>'}
function gVideos(){chips('c-video',VF,'setVF');const g=$('g-video');if(!g)return;
 g.innerHTML=MEDIA.videos.filter(v=>VF==='all'||v.brand===VF).map(v=>`<div class="vt"><div class="vw" data-src="${v.src}" onclick="playV(this)"><img loading="lazy" src="${v.poster}" alt=""><span class="pl">▶</span></div></div>`).join('')||'<div class="note">مفيش فيديوهات في الفلتر ده.</div>'}
function gRev(){const g=$('g-rev');if(!g)return;const T=MEDIA.testimonials||[];g.innerHTML=T.map(t=>'<div class="vt"><div class="vw" data-src="'+t.src+'" data-audio="1" onclick="playV(this)"><img loading="lazy" src="'+t.poster+'" alt=""><span class="pl">▶</span></div></div>').join('');const s=g.closest('section');if(s)s.hidden=!T.length}
function setPF(v){PF=v;gPhotos()}function setVF(v){VF=v;gVideos()}
function gDeliv(){const g=$('g-deliv');if(!g)return;const D=(window.MEDIA&&MEDIA.deliveries)||[];g.innerHTML=D.map(d=>'<div class="vt"><div class="vw" data-src="'+d.src+'"'+(d.alt?' data-alt="'+d.alt+'"':'')+' data-audio="1" onclick="playV(this)"><img loading="lazy" src="'+d.poster+'" alt="'+(d.label||'')+'"><span class="pl">▶</span></div></div>').join('')}
function playV(el){const s=el.dataset.src;if(!s)return;const au=el.dataset.audio==='1';const alt=el.dataset.alt;const src=alt?'<source src="'+s+'" type=\'video/mp4; codecs="hvc1"\'><source src="'+alt+'" type="video/mp4">':'<source src="'+s+'">';el.innerHTML='<video controls autoplay playsinline preload="auto"'+(au?'':' muted')+'>'+src+'</video>';el.onclick=null;const v=el.querySelector('video');if(v)v.play().catch(()=>{})}
function lb(s){$('lbi').src=s;$('lb').style.display='flex'}
function wtab(k){
 const v=$('wp-v'),p=$('wp-p'),bv=$('wtb-v'),bp=$('wtb-p');if(!v||!p)return;
 const on=k==='v';
 v.hidden=!on;p.hidden=on;
 if(bv)bv.classList.toggle('on',on);if(bp)bp.classList.toggle('on',!on);
}
if($('g-photo')){gPhotos();gVideos();gRev()}
gDeliv()
