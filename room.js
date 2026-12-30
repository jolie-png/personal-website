{
const $=i=>document.getElementById(i),c=['#1d2b53','#2f5bea','#0f1524','#7fa6d9','#e9e2cf','#c9502f','#1d2b53','#40597f','#e0b04a'];
// needle drop: a soft thump, then a few seconds of vinyl crackle
// the bassline waits for the needle: window.needle is when it may come in
let audio,drop=null;const lift=()=>{try{drop?.gain.setTargetAtTime(0,audio.currentTime,.08)}catch{}drop=null},crackle=(vol=.5,bassIn=2300)=>{lift();window.needle=performance.now()+bassIn;if(!sound.on)return;try{audio??=new AudioContext;audio.resume();const r=audio.sampleRate,n=r*3.2|0,b=audio.createBuffer(1,n,r),d=b.getChannelData(0);
 for(let i=0;i<n;i++){d[i]=(Math.random()*2-1)*.012;if(i<r*.09)d[i]+=Math.sin(i/r*2*Math.PI*70)*Math.exp(-i/r*38)*.7}
 for(let p=0;p<70;p++){const at=(.12+Math.random()*3)*r|0,v=(Math.random()**3)*.5+.04;for(let j=0;j<60&&at+j<n;j++)d[at+j]+=(Math.random()*2-1)*v*Math.exp(-j/9)}
 for(let i=0;i<r*.7;i++)d[n-1-i]*=i/(r*.7);
 const src=audio.createBufferSource(),g=audio.createGain();src.buffer=b;g.gain.value=vol;drop=g;src.connect(g).connect(sound.out(audio));src.start()}catch{}};
// on the live site, spotify's own player starts the song from the same click
const live=!/claudeusercontent\.com$/.test(location.hostname)&&location.protocol==='https:';let spot=null;
if(live){window.onSpotifyIframeApiReady=api=>{spot=api};const t=document.createElement('script');t.src='https://open.spotify.com/embed/iframe-api/v1';t.async=true;document.body.append(t)}
// the bassline steps aside while the real song plays
const watchSong=(c,box)=>{const el=document.createElement('div');box.append(el);spot.createController(el,{uri:'spotify:'+c.spotify.replace('/',':'),width:'100%',height:152},ctl=>ctl.addListener('playback_update',e=>{window.songOn=!e.data.isPaused}))};
addEventListener('blur',()=>setTimeout(()=>{if(!spot&&document.activeElement?.closest?.('#deck'))window.songOn=true}));
const key=$('key');
// the nudge under the top switch: only in this room, and gone after the first click on either switch
const vol=$('vol'),noise=()=>{vol.hidden=location.hash!=='#corner';vol.setAttribute('aria-checked',sound.on)};vol.onclick=()=>{sound.set(!sound.on);flipped=true;noise();psst()};addEventListener('hashchange',noise);noise();
let flipped=false;/* the arrows measure where the two icons are, so each tip sits right under the middle of its own */
const aim=()=>{const box=$('both'),v=box.querySelector('svg'),p=v.querySelectorAll('path');if(box.hidden)return;box.style.visibility='';const r=v.getBoundingClientRect(),q=vol.firstElementChild.getBoundingClientRect(),k=key.firstElementChild.getBoundingClientRect(),w=r.width,h=r.height;if(!w)return;
 if(Math.abs(q.top+q.height/2-k.top-k.height/2)>12){box.style.visibility='hidden';return}
 const f=n=>+n.toFixed(1),a=f(q.left+q.width*.43-r.left),b=f(k.left+k.width/2-r.left),m=f((a+b)/2),y=f(h*.84),c=f(h*.56),t=4,e=f(w*.075);v.setAttribute('viewBox',`0 0 ${f(w)} ${f(h)}`);v.setAttribute('stroke-width',f(w*.018));
 const stem=`M4 ${y}C${f(m*.6)} ${f(y+3)} ${m} ${f(y-3)} ${m} ${c}`,arm=x=>`C${m} ${f(h*.34)} ${x} ${f(h*.46)} ${x} ${t}`,tip=x=>`M${f(x-e)} ${f(t+e)}L${x} ${t}L${f(x+e)} ${f(t+e)}`;
 [stem+arm(a),stem+arm(b),tip(a),tip(b)].forEach((d,n)=>p[n].setAttribute('d',d))};
const psst=()=>{$('both').hidden=flipped||location.hash!=='#corner'||!sound.on;aim()};
addEventListener('resize',aim);document.fonts?.ready.then(aim);
key.addEventListener('click',()=>{if(!$('tab-corner').hidden){if(key.getAttribute('aria-checked')==='false')find($('turrell'))}psst()});
const sync=()=>{const n=key.getAttribute('aria-checked')==='false';$('den').classList.toggle('night',n);$('roomart').style.setProperty('--p',n?1:0);$('say').textContent=n?'i’m always in awe of how james turrell is able to capture light and show it in its most diverse forms.':'';psst();$('den').querySelector('.live[data-live="the sundays"]').again?.()};
new MutationObserver(sync).observe(key,{attributes:true,attributeFilter:['aria-checked']});sync();
addEventListener('hashchange',()=>{if($('card').open)$('card').close();sync()});
const act={sade:()=>{$('sade').classList.add('playing');crackle()}};
let typing=0,stopArt=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('card').addEventListener('close',()=>{clearInterval(typing);stopArt?.();stopArt=null;lift();$('deck').replaceChildren();$('shot').replaceChildren();$('sade').classList.remove('playing')});
// joan didion: any key types the next letter of her sentence, whichever key it is. a tap types a few.
// stop for a while and it carries on by itself, so nobody misses the end
const retype=(line,shot)=>{let k=0,idle=0,auto=0,over=false;const ls=[...line].map(ch=>{const e=document.createElement('span');e.textContent=ch;e.style.opacity=0;return e}),at=document.createElement('i'),page=document.createElement('p'),desk=document.createElement('div'),keys={};let word=null;for(const e of ls){if(e.textContent===' '){page.append(e);word=null}else{if(!word){word=document.createElement('u');page.append(word)}word.append(e)}}desk.setAttribute('aria-hidden','true');for(const row of ['qwertyuiop','asdfghjkl','zxcvbnm']){const l=document.createElement('div');for(const ch of row){const e=document.createElement('b');e.textContent=ch;keys[ch]=e;l.append(e)}desk.append(l)}shot.append(page,desk);const down=ch=>{const e=keys[ch];if(!e)return;e.classList.add('down');setTimeout(()=>e.classList.remove('down'),110)};shot.setAttribute('role','group');shot.setAttribute('aria-label',line);shot.tabIndex=0;
 const put=()=>{if(k<ls.length)ls[k].before(at);else at.remove()};
 const hit=(n,hand)=>{if(k>=ls.length)return;for(let i=0;i<n&&k<ls.length;i++){if(ls[k].textContent===' ')ls[k++].style.opacity=1;if(!hand)down(ls[k].textContent);ls[k++].style.opacity=1}put();sound.key(k===ls.length);if(k===ls.length)typeOut.done()};
 const rest=ms=>{clearTimeout(idle);clearInterval(auto);if(k<ls.length&&!over)idle=setTimeout(()=>{if(calm)return hit(ls.length);auto=setInterval(()=>{hit(1);if(k>=ls.length)clearInterval(auto)},150)},ms)};
 const press=(n,ch)=>{if(ch)down(ch);hit(n,!!ch);rest(4000)};
 const key=e=>{if(!$('card').open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(Tab|Escape|Shift|Arrow|Page|Home|End|CapsLock|F\d)/.test(e.key))return;if(/^(Enter| )$/.test(e.key)&&document.activeElement?.closest('button,a'))return;if(k<ls.length)e.preventDefault();press(1,keys[e.key.toLowerCase()]?e.key.toLowerCase():'')};
 const tap=e=>{e.preventDefault();shot.focus({preventScroll:true});press(e.pointerType==='mouse'?1:3,e.target.closest('b')?.textContent||'')};
 addEventListener('keydown',key);shot.addEventListener('pointerdown',tap);put();rest(5000);setTimeout(()=>{if(!over)shot.focus({preventScroll:true})},60);
 return()=>{over=true;clearTimeout(idle);clearInterval(auto);removeEventListener('keydown',key);shot.removeEventListener('pointerdown',tap);shot.removeAttribute('tabindex');shot.removeAttribute('role')}};
const open=g=>{const n=g.dataset.n,c=cards[n],all=hots,nx=all[(all.indexOf(g)+1)%all.length],shot=$('shot');
 $('cwho').textContent=n;$('ttl').textContent=c.fav;$('cap').textContent=c.toy;$('swap').hidden=!c.real;$('swap').textContent='see the painting';const own=live,vid=c.spotify&&own;
 clearInterval(typing);stopArt?.();stopArt=null;window.songOn=false;shot.replaceChildren();$('deck').replaceChildren();shot.removeAttribute('aria-label');
 shot.className=c.quote?'paper':'nod';
 $('play').hidden=!(c.link||c.spotify&&!vid);if(c.link){$('play').href=c.link[1];$('play').textContent=c.link[0]}else if(c.spotify){$('play').href='https://open.spotify.com/'+c.spotify;$('play').textContent='play '+c.song+' on spotify'}
 if(c.quote)stopArt=retype(c.quote,shot);
 else{stopArt=abstract(n,shot);shot.firstChild.setAttribute('role','img');shot.firstChild.setAttribute('aria-label',c.toy)}
 $('swap').onclick=()=>{const on=shot.className==='nod';stopArt?.();stopArt=null;shot.replaceChildren();shot.className=on?'real':'nod';if(on){const i=new Image;i.src='photos/'+c.real;i.alt=c.alt;shot.append(i)}else stopArt=abstract(n,shot);$('cap').textContent=on?'this one is the actual painting, by claude monet.':c.toy;$('swap').textContent=on?'back to the little something':'see the painting'};
 if(vid&&c.groove&&spot)watchSong(c,$('deck'));else if(vid){const f=document.createElement('iframe');f.src='https://open.spotify.com/embed/'+c.spotify;f.allow='autoplay; clipboard-write; encrypted-media; fullscreen';f.title=n+' on spotify';$('deck').append(f)}
 $('next').textContent='next: '+nx.dataset.n;$('next').onclick=()=>{find(nx);act[nx.id]?.();open(nx)};if(!$('card').open)$('card').showModal()};
// the moving pieces on the walls: only run while the room is on screen and no card is open
let walls=[];const run=()=>{const on=!$('tab-corner').hidden&&!$('card').open&&!document.hidden;
 if(on&&!walls.length)walls=[...$('den').querySelectorAll('.live')].map(b=>{b.replaceChildren();return abstract(b.dataset.live,b,true)});
 if(!on&&walls.length){walls.forEach(f=>f?.());walls=[]}};
new MutationObserver(run).observe($('tab-corner'),{attributes:true,attributeFilter:['hidden']});new MutationObserver(run).observe($('card'),{attributes:true,attributeFilter:['open']});document.addEventListener('visibilitychange',run);run();
$('shut').onclick=()=>$('card').close();$('card').onclick=e=>{if(e.target===$('card'))$('card').close()};
const found=new Set(),tip=$('tip'),hots=[...$('den').querySelectorAll('.hot')];let dwell=0;
$('marks').innerHTML=hots.map(g=>`<g class="mark" data-n="${g.dataset.n}" transform="translate(${g.dataset.x} ${g.dataset.y})"><circle r="10" opacity=".18"/><circle r="5"/></g>`).join('');
const find=g=>{const n=g.dataset.n;if(found.has(n))return;found.add(n);document.querySelector(`.mark[data-n="${n}"]`).classList.add('got');
 $('count').textContent=found.size===8?'8 of 8. you know me now.':found.size+' of 8 found';if(found.size===8&&!$('den').classList.contains('night'))$('say').textContent='one more thing: hit the light switch up top.'};
const todo={'the sundays':'strum the wires','claude monet':'add some sunlight','jack whitten':'flip or pull them','james turrell':'step into it','joan didion':'finish her sentence','sade':'spin the record','yoshitomo nara':'rub through them','kelela':'play with the layers'};
const show=g=>{const x=+(g.dataset.tx||g.dataset.x),y=+(g.dataset.ty||g.dataset.y);tip.children[0].textContent=g.dataset.n;tip.children[1].textContent=g.dataset.d+'\n('+(g.id==='turrell'&&key.getAttribute('aria-checked')!=='false'?'turn the lights off!':todo[g.dataset.n])+')';tip.style.left=x/12+'%';tip.style.top=`calc(${y/7}% - 18px)`;tip.style.setProperty('--tx',x>900?'-100%':x>330?'-50%':'0');const low={'the sundays':352,'claude monet':256,'jack whitten':254,'james turrell':264}[g.dataset.n];tip.style.setProperty('--ty',low?'0':'-100%');if(low)tip.style.top=`calc(${low/7}% + 8px)`;
 // the sundays' label sits to the left of the typewriter, and wraps when there isn't much room there
 const left=g.id==='sundays',R=$('den').querySelector('.room'),a=$('roomart').getBoundingClientRect();tip.style.whiteSpace=left?'pre-line':'pre';tip.style.width=left?'max-content':'';tip.style.maxWidth=left?a.left-R.getBoundingClientRect().left+R.scrollLeft+a.width*.208-10+'px':'';if(left){tip.style.left='20.8%';tip.style.setProperty('--tx','-100%')}
 tip.classList.add('up');clearTimeout(dwell);dwell=setTimeout(find,350,g)};
const hide=()=>{tip.classList.remove('up');clearTimeout(dwell)};
for(const g of hots){g.setAttribute('aria-label',g.dataset.n+', '+g.dataset.d+' ('+todo[g.dataset.n]+')');g.addEventListener('pointerdown',e=>e.preventDefault());g.onpointerenter=()=>show(g);g.onpointerleave=hide;g.onfocus=()=>show(g);g.onblur=hide;
 g.onclick=()=>{show(g);find(g);act[g.id]?.();{hide();setTimeout(open,g.id==='sade'?650:0,g)}};
 g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick()}}}
// joan's typewriter: only the start of her line, so there's something to finish. once you've typed it all, it stays on the page
const typeOut=(()=>{const box=$('den').querySelector('.typed'),start=['we tell','ourselves','stories...'],whole=['we tell','ourselves','stories in','order to','live.'],put=(x,y,c,t,s,k)=>`<text class="${k}" x="${x.toFixed(1)}" y="${y}" fill="${c}" font-size="${s}">${t}</text>`;
 let keys='',ink,all;const write=(lines,y)=>{let t='';lines.forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch!==' ')t+=put(300+i*26.4,y+j*38,'#5a3fa0',ch,44,'ink')}));box.querySelector('.line').innerHTML=t;ink=[...box.querySelectorAll('.ink')];all=[...lines.join(' ')]};
 [['qwertyuiop',346],['asdfghjkl',400],['zxcvbnm',454]].forEach(([r,y])=>[...r].forEach((ch,i)=>{const x=420+(i-(r.length-1)/2)*46;keys+=`<g class="k" data-k="${ch}"><circle cx="${x}" cy="${y}" r="20" fill="#fffdf6"/>${put(x,y+11,'#23104a',ch,34,'')}</g>`}));
 box.setAttribute('transform','rotate(-3 338 530) translate(227.800 383.800) scale(.26125)');
 box.innerHTML='<path d="M268 8L568 2 574 250 274 252z" fill="#fff"/><path d="M176 214L664 210 665 262 178 265z" fill="#a795d6"/><ellipse cx="156" cy="239" rx="22" ry="29" fill="#23104a"/><ellipse cx="686" cy="236" rx="22" ry="29" fill="#23104a"/><path d="M190 300Q200 262 222 262L618 262Q648 270 668 380L716 520Q716 566 660 566H176Q118 566 124 520L172 380z" fill="#5b4696"/><path d="M250 286H590" stroke="#3a2a6b" stroke-width="10" stroke-linecap="round"/><g class="line"></g>'+keys+'<g class="k" data-k=" "><rect x="290" y="500" width="260" height="28" rx="14" fill="#fffdf6"/></g>';
 let id=0;write(start,72);
 const go=()=>{if(calm)return;clearInterval(id);ink.forEach(e=>e.style.opacity=0);let i=0,n=0;id=setInterval(()=>{if(i>=all.length){clearInterval(id);return}const word=i===0||all[i-1]===' ',end=i===all.length-1;if(all[i++]!==' ')ink[n++].style.opacity=1;if((word||end)&&window.hovering==='joan didion'&&!$('card').open)sound.key(end&&all.length>30)},62)};go.done=()=>{clearInterval(id);write(whole,52)};return go})();
// touch a piece and it wakes up; leave and it goes still again
const wake=(g,on)=>{if(on&&g.classList.contains('didion'))typeOut();const b=$('den').querySelector(`.live[data-live="${g.dataset.n}"]`);g.classList.toggle('near',on);b?.classList.toggle('near',on);b?.wake?.(on)};
for(const g of hots){g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){window.hovering=g.dataset.n;if(g.id==='sade'&&navigator.userActivation?.hasBeenActive!==false)crackle(.22,1300);wake(g,true)}});g.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){window.hovering='';if(g.id==='sade'&&!$('sade').classList.contains('playing'))lift();wake(g,false)}});g.addEventListener('focus',()=>wake(g,true));g.addEventListener('blur',()=>wake(g,false))}
// no hovering on a phone, so whatever is on screen takes turns
if(matchMedia('(hover:none)').matches){let k=-1,cur=null;setInterval(()=>{if(cur)wake(cur,false);cur=null;if($('tab-corner').hidden||$('card').open||document.hidden)return;
 for(let i=0;i<hots.length&&!cur;i++){k=(k+1)%hots.length;const q=hots[k].getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;if(x>0&&x<innerWidth&&y>0&&y<innerHeight)cur=hots[k]}if(cur)wake(cur,true)},2800)}
}
