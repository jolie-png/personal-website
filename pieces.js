// one switch for every sound in the room
window.sound=(()=>{let on=true;try{on=localStorage.getItem('sound')!=='off'}catch{}const outs=new Map;const away=()=>{for(const c of outs.keys())try{document.hidden?c.suspend():c.resume()}catch{}};document.addEventListener('visibilitychange',away);addEventListener('pagehide',()=>{for(const c of outs.keys())try{c.suspend()}catch{}});addEventListener('pageshow',e=>{if(e.persisted)away()});return {wake(){if(!document.hidden)for(const c of outs.keys())if(c.state!=='running')try{c.resume()}catch{}},get on(){return on},set(v){on=v;try{localStorage.setItem('sound',v?'on':'off')}catch{}for(const [c,g] of outs)g.gain.setTargetAtTime(v?1:0,c.currentTime,.03)},out(c){let g=outs.get(c);if(!g){g=c.createGain();g.gain.value=on?1:0;g.connect(c.destination);outs.set(c,g)}return g}}})();
// The view out the window: a hazy morning and a soft evening, painted once. The wires and birds are drawn live on top.
window.sundayView=(()=>{
let seed=7,made=null;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+R()*(b-a);
const W=840,H=630,cvs=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const spline=(P,n=14,closed=true)=>{const o=[],N=P.length;for(let i=0;i<(closed?N:N-1);i++){const g=k=>closed?P[(k+N)%N]:P[Math.max(0,Math.min(N-1,k))],[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3)))}}if(!closed)o.push(P[N-1]);return o};
const circle=(x,y,r,n=60,sq=1)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*r*sq]);
const grain=(a,b,sc=1)=>{const c=cvs(),g=c.getContext('2d'),im=g.createImageData(W,H),n=new Float32Array(W*H).map(()=>R());for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,v=(n[i]+n[y*W+(x+1)%W]+n[((y+1)%H)*W+x]+n[(y>>1)*W+(x>>1)]*1.4)/4.4;im.data[i*4+3]=255*Math.max(0,Math.min(1,(v-a)/(b-a)))}g.putImageData(im,0,0);return c};
const pathOf=p=>{const q=new Path2D;p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.closePath();return q};
const washes=(g,shape,cols,n=420,r0=26,r1=95,al=.13,box=[0,0,W,H])=>{g.save();if(shape)g.clip(shape);for(let i=0;i<n;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),r=rr(r0,r1),a=rr(-.5,.5);g.save();g.translate(x,y);g.rotate(a);g.scale(1,rr(.28,.6));const q=g.createRadialGradient(0,0,r*.2,0,0,r),c=cols[R()*cols.length|0];q.addColorStop(0,c);q.addColorStop(.75,c);q.addColorStop(1,c+'00');g.globalAlpha=al*rr(.5,1.5);g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}
 g.lineCap='round';for(let i=0;i<n*1.6;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),L=rr(20,70),a=rr(-.25,.25);g.globalAlpha=al*.8;g.strokeStyle=cols[R()*cols.length|0];g.lineWidth=rr(2,9);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+L/2,y+rr(-6,6),x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke()}g.restore();g.globalAlpha=1};
const band=(g,y0,y1,cols,n,al)=>washes(g,null,cols,n,40,150,al,[0,y0,W,y1]);
const pencilOver=(g,cols,al,ang,gap=9,clip)=>{const l=cvs(),k=l.getContext('2d');k.lineCap='round';if(clip){k.clip(clip)}const c=Math.cos(ang),s=Math.sin(ang);for(let y=-420;y<420;y+=gap)for(let x=-560;x<560;x+=90){const X=x+rr(-20,20),Y=y+rr(-4,4),L=rr(80,130),r=(a,b)=>[420+a*c-b*s,315+a*s+b*c];k.strokeStyle=cols[R()*cols.length|0];k.globalAlpha=rr(.4,1);k.lineWidth=rr(2.5,5.5);k.beginPath();k.moveTo(...r(X,Y));k.quadraticCurveTo(...r(X+L/2,Y+rr(-5,5)),...r(X+L,Y+rr(-3,3)));k.stroke()}k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='destination-in';k.drawImage(grain(.3,.62),0,0);g.globalAlpha=al;g.drawImage(l,0,0);g.globalAlpha=1};
const sky=(pal,o)=>{const c=cvs(),g=c.getContext('2d');g.fillStyle=pal.base;g.fillRect(0,0,W,H);band(g,-40,270,pal.top,260,.2);band(g,200,440,pal.mid,260,.2);band(g,390,660,pal.low,240,.22);
 const q=g.createRadialGradient(...pal.sun,10,...pal.sun,380);q.addColorStop(0,pal.glow+'e0');q.addColorStop(.35,pal.glow+'70');q.addColorStop(1,pal.glow+'00');g.fillStyle=q;g.fillRect(0,0,W,H);if(o.disc)washes(g,pathOf(circle(...pal.sun,o.disc)),pal.disc,50,12,40,.3,[pal.sun[0]-60,pal.sun[1]-60,pal.sun[0]+60,pal.sun[1]+60]);
 pencilOver(g,pal.pen,.2,-.08,11);
 (o.hills||[]).forEach(([y,cols,al],k)=>{const p=pathOf([...spline([[-20,y+18],[120,y-16-k*6],[290,y+12],[450,y-20],[620,y+8],[760,y-14],[860,y+10]],12,false),[860,650],[-20,650]]);washes(g,p,cols,230,26,90,al,[0,y-40,W,640]);pencilOver(g,cols,.18,.1,10,p)});
 return c};
// one bird in three poses: sitting, wings up, wings down
const pose=(col,p)=>{seed=41;const c=cvs(240,260),g=c.getContext('2d');g.translate(125,170);g.scale(2,2);const b=pathOf(spline([[-24,-10],[-20,-26],[-6,-38],[9,-40],[19,-32],[21,-20],[14,-6],[0,0],[-14,-1]],8));g.fillStyle=col[1];g.beginPath();g.moveTo(-18,-14);g.lineTo(-46,-1);g.lineTo(-41,6);g.lineTo(-13,-4);g.fill();g.fillStyle=col[0];g.fill(b);g.save();g.clip(b);for(let i=0;i<46;i++){g.strokeStyle=col[1+(R()*2|0)];g.globalAlpha=rr(.35,.8);g.lineWidth=rr(1.2,2.6);const X=rr(-26,20),Y=rr(-40,0);g.beginPath();g.moveTo(X,Y);g.lineTo(X+rr(5,11),Y+rr(4,9));g.stroke()}g.globalAlpha=1;g.fillStyle=col[3];g.beginPath();g.ellipse(9,-12,10,11,.3,0,7);g.fill();g.restore();
 g.fillStyle=col[2];g.beginPath();p===1?g.ellipse(-12,-42,10,26,-.45,0,7):p===2?g.ellipse(-12,2,9,22,.55,0,7):g.ellipse(-8,-17,14,8,.5,0,7);g.fill();g.fillStyle='#e8a04c';g.beginPath();g.moveTo(19,-32);g.lineTo(31,-27);g.lineTo(19,-24);g.fill();g.fillStyle='#2b2030';g.beginPath();g.arc(12,-31,2.6,0,7);g.fill();if(!p){g.strokeStyle='#5a4038';g.lineWidth=2;for(const x of [-3,4]){g.beginPath();g.moveTo(x,-2);g.lineTo(x,4);g.stroke()}}return c};
const flock=l=>l.map(k=>[0,1,2].map(p=>pose(k,p)));
return ()=>made??=(()=>{const o=(a,b)=>({disc:42,hills:[[508,a,.24],[566,b,.3]]});seed=7;
 const day=sky({base:'#f3e8dc',top:['#cbdcea','#d8e4ea','#d2deee'],mid:['#f1e2d8','#f5e8da','#ecdfe4'],low:['#f7ead2','#f7e2cb','#f3e6da'],glow:'#fff6dc',sun:[560,392],disc:['#fff0c0','#ffe9ad'],pen:['#ffffff','#c4d6e6','#f3dccb']},o(['#cdd3de','#d6dae2','#c6cdda'],['#b3bccb','#bcc4d1','#a9b3c4']));seed=7;
 const night=sky({base:'#d8bccd',top:['#a7a5d2','#b4aed8','#9f9fce'],mid:['#d8b2c8','#e4bfc8','#ccaccd'],low:['#f3c8ac','#f5d3b4','#ecbcb0'],glow:'#ffe2bc',sun:[560,420],disc:['#ffd09a','#ffc58c'],pen:['#c3bbe2','#f6d9cc','#e2b2c4']},o(['#a097c0','#aaa1c8','#978eb8'],['#7f76a2','#8a81ac','#756c98']));
 return {day,night,birds:[flock([['#7f9fc4','#6b8bb2','#9bb7d6','#f3e8da'],['#d99a86','#c98672','#e8b3a2','#f8eadb']]),flock([['#5d6c9e','#4e5c8c','#7484b6','#e6cfd0'],['#a8687e','#94566c','#c08498','#f0d2c8']])]}})()})();
// Three coats of paint on stitched canvas squares, each made of hundreds of thin washes. Painted once, then rubbed through.
window.naraPaint=(()=>{
let seed=9,made=null;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+R()*(b-a);
const W=840,H=630,cvs=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const grain=(a,b,sc=1)=>{const c=cvs(),g=c.getContext('2d'),im=g.createImageData(W,H),n=new Float32Array(W*H).map(()=>R());for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,v=(n[i]+n[y*W+(x+1)%W]+n[((y+1)%H)*W+x]+n[(y>>1)*W+(x>>1)]*1.4)/4.4;im.data[i*4+3]=255*Math.max(0,Math.min(1,(v-a)/(b-a)))}g.putImageData(im,0,0);return c};
const washes=(g,shape,cols,n=420,r0=26,r1=95,al=.13,box=[0,0,W,H])=>{g.save();if(shape)g.clip(shape);for(let i=0;i<n;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),r=rr(r0,r1),a=rr(-.5,.5);g.save();g.translate(x,y);g.rotate(a);g.scale(1,rr(.28,.6));const q=g.createRadialGradient(0,0,r*.2,0,0,r),c=cols[R()*cols.length|0];q.addColorStop(0,c);q.addColorStop(.75,c);q.addColorStop(1,c+'00');g.globalAlpha=al*rr(.5,1.5);g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}
 g.lineCap='round';for(let i=0;i<n*1.6;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),L=rr(20,70),a=rr(-.25,.25);g.globalAlpha=al*.8;g.strokeStyle=cols[R()*cols.length|0];g.lineWidth=rr(2,9);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+L/2,y+rr(-6,6),x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke()}g.restore();g.globalAlpha=1};
const patches=(g,base='#efe6d3')=>{g.fillStyle=base;g.fillRect(0,0,W,H);const xs=[0,118,232,356,470,596,714,840],ys=[0,122,240,366,488,630];for(let i=0;i<7;i++)for(let j=0;j<5;j++){g.fillStyle=['#e8dcc4','#f3ecdc','#e4d8c2','#eee3cf'][R()*4|0];g.globalAlpha=.9;g.fillRect(xs[i],ys[j],xs[i+1]-xs[i],ys[j+1]-ys[j])}g.globalAlpha=1;return [xs,ys]};
const seams=(g,[xs,ys],a=.2)=>{g.globalAlpha=a;for(const [d,o] of [[0,'#5a4636'],[2.4,'#ffffff']]){g.strokeStyle=o;g.lineWidth=2;for(const x of xs.slice(1,-1)){g.beginPath();for(let y=0;y<=H;y+=30)g.lineTo(x+d+Math.sin(y*.03+x)*2,y);g.stroke()}for(const y of ys.slice(1,-1)){g.beginPath();for(let x=0;x<=W;x+=30)g.lineTo(x,y+d+Math.sin(x*.03+y)*2);g.stroke()}}g.globalAlpha=1;const G=grain(.45,.9);g.globalAlpha=.1;g.globalCompositeOperation='multiply';g.drawImage(G,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1};
const coat=(base,cols,n,r0,r1,al)=>{const c=cvs(),g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,W,H);washes(g,null,cols,n,r0,r1,al);return c};
return ()=>made??=(()=>{const cloth=cvs(),X=patches(cloth.getContext('2d'));const c=cloth.getContext('2d');c.clearRect(0,0,W,H);seams(c,X,.26);
 return {deep:coat('#f0b2a0',['#f0776f','#ffb63e','#35b58e','#4a86e8','#b06be0','#ff8d6a','#f5d23f','#2fb3c4'],620,30,100,.5),soft:coat('#dcc8c4',['#e6b3ae','#ecd0a0','#a9ccb9','#a7bbdc','#d0b4d8','#efc6b4','#e4dba4','#a4ccce'],560,34,110,.42),top:coat('#dad5c7',['#dcd6c8','#cfcabd','#e6dfd1','#d3cfc6','#dcd2cb'],420,40,120,.3),cloth}})()})();
// Hand-made tributes for the room: each one behaves the way the artist works, and copies none of their pieces.
// paint(g,W,H,t,m,S,small): m = cursor (px,py in canvas pixels, on, down, e = recent movement), S = this piece's memory.
window.pieces=(()=>{
const R=Math.random,P=Math.PI,L=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),rgb=(c,a=1)=>`rgb(${c[0]|0} ${c[1]|0} ${c[2]|0}/${a})`;
// the instruments. everything is made here from plain waves and noise: no samples, and original parts, not anyone's songs
const hz=m=>440*2**((m-69)/12);
const noise=(c,s)=>{const b=c.createBuffer(1,c.sampleRate*s|0,c.sampleRate);b.getChannelData(0).forEach((_,i,a)=>a[i]=R()*2-1);return b};
const room=(c,s,tone)=>{const n=c.sampleRate*s|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let l=0;for(let i=0;i<n;i++){l+=(R()*2-1-l)*tone;d[i]=l*(1-i/n)**2.6*Math.min(1,i/600)}}const v=c.createConvolver();v.buffer=b;return v};
const band=c=>{
 const nb=noise(c,.5),G=v=>{const g=c.createGain();g.gain.value=v;return g},F=(t,f,q=.7,g=0)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=g;return b};
 const env=(t,v,a,len,to)=>{const e=c.createGain();e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.exponentialRampToValueAtTime(.0006,t+Math.max(a+.03,len));e.connect(to);return e};
 const osc=(ty,f,t,len,to,det=0)=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);o.detune.value=det;o.connect(to);o.start(t);o.stop(t+len+.05);return o};
 const hiss=(t,f,q,v,len,to,a=.003)=>{const s=c.createBufferSource(),b=F('bandpass',f,q);s.buffer=nb;s.connect(b).connect(env(t,v,a,len,to));s.start(t,R()*.1);s.stop(t+len+.05)};
 const kitS=to=>{
  const out=G(1),wet=G(.34),rv=room(c,2.1,.32),bus=F('peaking',260,.7,9),cut=F('lowshelf',95,.7,-8),sat=c.createWaveShaper(),k=new Float32Array(1024);for(let i=0;i<1024;i++)k[i]=Math.tanh((i/512-1)*1.7)/Math.tanh(1.7);sat.curve=k;bus.connect(cut).connect(sat).connect(out);wet.connect(rv).connect(out);out.connect(to);
  return {
   // round, fretless: slides up into the note, blooms, sings a little at the end
   bass(m,t,len,v,slide=0){const e=env(t,v*.62,.028,len+.18,bus),lp=F('lowpass',300,1.6);lp.frequency.setValueAtTime(320,t);lp.frequency.linearRampToValueAtTime(1050,t+.09);lp.frequency.exponentialRampToValueAtTime(480,t+Math.max(.3,len*.8));lp.connect(e);const a=G(.8),b=G(.6),d=G(.3);[a,b,d].forEach(g=>g.connect(lp));const f=hz(m),v0=c.createOscillator(),vd=G(0);v0.frequency.value=5;v0.connect(vd);vd.gain.setValueAtTime(0,t);vd.gain.linearRampToValueAtTime(len>.7?f*.006:0,t+len*.8);v0.start(t);v0.stop(t+len+.3);
    for(const [ty,r,g] of [['sine',1,a],['triangle',1,b],['sawtooth',1,d],['sine',2,d]]){const o=osc(ty,f*r,t,len+.2,g);vd.connect(o.frequency);if(slide){o.frequency.setValueAtTime(f*r*2**(slide/12),t);o.frequency.exponentialRampToValueAtTime(f*r,t+.13)}}},
   kick(t,v=.5){const o=osc('sine',86,t,.3,env(t,v,.004,.28,out));o.frequency.exponentialRampToValueAtTime(43,t+.1)},
   rim(t,v=.2){const e=env(t,v,.001,.06,out);e.connect(wet);osc('triangle',1720,t,.06,e);osc('sine',830,t,.06,e);hiss(t,2600,1.2,v*.5,.03,wet)},
   shake(t,v=.02){hiss(t,7600,1.1,v,.06,out,.014)},
   // a wide, breathing pad
   pad(ms,t,len,v=.075){const lp=F('lowpass',520,.5);lp.frequency.setValueAtTime(380,t);lp.frequency.linearRampToValueAtTime(980,t+len*.55);lp.frequency.linearRampToValueAtTime(420,t+len);const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+len*.3);e.gain.setValueAtTime(v,t+len*.7);e.gain.linearRampToValueAtTime(0,t+len*1.12);lp.connect(e);e.connect(out);e.connect(wet);ms.forEach((m,i)=>{for(const d of [-9,8]){const p=c.createStereoPanner();p.pan.value=d/12;p.connect(lp);osc('sawtooth',hz(m),t,len*1.12,p,d+i)}})},
   // clean guitar, two soft notes far back in the room
   gtr(m,t,v=.13){const e=env(t,v,.004,1.1,wet);e.connect(out);const lp=F('lowpass',2100);lp.connect(e);osc('triangle',hz(m),t,1.1,lp);osc('sawtooth',hz(m),t,1.1,lp,5)}}};
 // chiming electric guitar: a bright pick near the bridge, chorus, an echo and a hazy room
 const kitG=to=>{
  const dry=G(.8),inp=G(1),hp=F('highpass',150),tw=F('highshelf',2600,.7,2.5),body=F('peaking',380,.7,3),rv=room(c,3,.55),wet=G(.5),dl=c.createDelay(1),fb=G(.3),dg=G(.26),cache={};
  inp.connect(hp).connect(body).connect(tw);tw.connect(dry).connect(to);[[-.8,.013,.55],[.8,.019,.43]].forEach(([p,d,r])=>{const l=c.createDelay(.1),o=c.createOscillator(),g=G(.0026),pn=c.createStereoPanner(),v=G(.6);l.delayTime.value=d;o.frequency.value=r;o.connect(g).connect(l.delayTime);o.start();pn.pan.value=p;tw.connect(l).connect(pn).connect(v);v.connect(to);v.connect(wet)});
  dl.delayTime.value=.39;tw.connect(dl);dl.connect(fb).connect(dl);dl.connect(dg).connect(to);dg.connect(wet);tw.connect(wet);wet.connect(rv).connect(G(.5)).connect(to);
  return {pluck(f,t,v){const r=c.sampleRate,key=f.toFixed(1);if(!cache[key]){const n=r*3|0,b=c.createBuffer(1,n,r),d=b.getChannelData(0),P=r/f,p=Math.floor(P),k=new Float32Array(p).map(()=>R()*2-1);for(let j=1;j<p;j++)k[j]=k[j]*.72+k[j-1]*.28;const h=p*.13|0,q=k.map((x,j)=>x-k[(j+p-h)%p]*.85);let y=0;for(let j=0;j<n;j++){const i=j%p,x=q[i];d[j]=x;q[i]=(q[i]*.56+q[(i+1)%p]*.44)*.9986}for(let j=0;j<r*.4;j++)d[n-1-j]*=j/(r*.4);let mx=0;for(const x of d)mx=Math.max(mx,Math.abs(x));for(let j=0;j<n;j++)d[j]/=mx;b.rate=f/(r/p);cache[key]=b}
   const s=c.createBufferSource(),g=G(v);s.buffer=cache[key];s.playbackRate.value=cache[key].rate;s.connect(g).connect(inp);s.start(t)}}};
 return {kitS,kitG}};
// the window's guitar: open, ringing chords, one string per wire. each strum moves on to the next chord
let au,git=null,chord=0;const chords=[[196,293.66,392,440,587.33,739.99],[164.81,246.94,369.99,440,587.33,659.25],[146.83,220,329.63,440,554.37,739.99],[196,293.66,369.99,493.88,587.33,880]],picks=[0,2,4,3,5,2,4,3];
const pluck=(i,v,late=0)=>{try{au??=new AudioContext;au.resume();if(!git){const o=au.createGain();o.gain.value=.4;o.connect(sound.out(au));git=band(au).kitG(o)}git.pluck(chords[chord%4][i],au.currentTime+late,v*1.56)}catch{}};
// leaving for another tab or page pauses every sound; coming back lets it carry on
// hovering plays things softly. browsers keep a page silent until its first click, so check before making a sound
/* phones only start or restart sound from inside a real tap, so every tap in the room does that */for(const ev of ['pointerup','touchend','click','keydown'])addEventListener(ev,()=>{if(!sound.on)return;sound.wake();if(location.hash==='#corner')try{au??=new AudioContext;if(au.state!=='running')au.resume()}catch{}},{capture:true,passive:true});
const ready=()=>{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return false;au??=new AudioContext;if(au.state!=='running'){au.resume();return false}return true},near=n=>window.hovering===n&&sound.on&&ready();
let clack=null;sound.key=()=>{try{if(!sound.on||!ready())return;const t=au.currentTime,e=au.createGain(),f=au.createBiquadFilter(),s=au.createBufferSource();if(!clack){clack=au.createBuffer(1,au.sampleRate*.05|0,au.sampleRate);clack.getChannelData(0).forEach((_,i,a)=>a[i]=(R()*2-1)*Math.exp(-i/au.sampleRate*150))}
 s.buffer=clack;s.playbackRate.value=.7;f.type='lowpass';f.frequency.value=900;f.Q.value=.5;e.gain.value=.11;s.connect(f).connect(e).connect(sound.out(au));s.start(t);
}catch{}};
// kelela: a stack of voices made from plain waves. three hold a chord, the top one follows your hand. go fast and distorted guitar crashes in. no samples, not her songs or her voice
let choir=null;const synth={
 start(){au??=new AudioContext;au.resume();if(choir)return choir;const c=au,G=(v,d)=>{const g=c.createGain();g.gain.value=v;if(d)g.connect(d);return g},F=(t,f,q=.7,g=0,d)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=g;if(d)b.connect(d);return b};
  const root=164.81,out=G(0),comp=c.createDynamicsCompressor();out.connect(comp);
  // a tall, cold room
  const n=c.sampleRate*3.4|0,ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let l=0;for(let i=0;i<n;i++){l+=(R()*2-1-l)*(.7-.45*i/n);d[i]=l*(1-i/n)**2.2*Math.min(1,i/900)}}const rv=c.createConvolver();rv.buffer=ir;rv.connect(G(.55,out));const wet=G(1,rv);
  // the vowel: opens from "oo" to "ah" as you go right
  const vb=G(0),sing=G(0,vb),vowel=[[320,800,8,1],[850,1250,9,.55],[2300,2800,9,.2]].map(([a,b,q,g])=>{const f=F('bandpass',a,q);vb.connect(f);f.connect(G(g*2.6,out));f.connect(G(g*1.6,wet));return [f,a,b]});
  const voices=[0,1,2,3].map(i=>[-7,6].map(d=>{const o=c.createOscillator(),l=c.createOscillator(),lg=G(1.6+i,o.frequency);o.type='sawtooth';o.detune.value=d;l.frequency.value=4.6+i*.31;l.connect(lg);o.connect(G(.17,vb));if(i===3)o.connect(sing);o.frequency.value=root;o.start();l.start();return o}));
  const br=c.createBufferSource();br.buffer=noise(c,1);br.loop=true;br.connect(F('bandpass',3400,.8,0,G(.12,vb)));br.start();
  // guitar: five thick strings into far too much gain, smeared across the room
  const sh=c.createWaveShaper(),k=new Float32Array(2048);for(let i=0;i<2048;i++)k[i]=Math.tanh((i/1024-1)*9);sh.curve=k;sh.oversample='2x';const gt=G(0),gl=F('lowpass',2900,.6,0,gt),gb=F('peaking',700,.8,5,gl);sh.connect(F('highpass',140,.7,0,gb));gt.connect(G(.5,out));gt.connect(G(.9,wet));
  for(const [d,p] of [[.011,-.9],[.017,.9]]){const l=c.createDelay(.1),o=c.createOscillator(),pn=c.createStereoPanner();l.delayTime.value=d;o.frequency.value=.7+p*.2;o.connect(G(.004,l.delayTime));o.start();pn.pan.value=p;gt.connect(l);l.connect(pn);pn.connect(G(.6,out))}
  const strings=[0,7,12,19,12.08].map(s=>{const o=c.createOscillator();o.type='sawtooth';o.connect(G(.16,sh));o.frequency.value=root/2*2**(s/12);o.start();return [o,s]});
  return choir={root,out,comp,vb,sing,vowel,voices,gt,gl,strings,last:0,n:-1,k:0,ch:0,live:false}},
 play(x,y,snag,vol=.42){try{const q=this.start(),t=au.currentTime,to=(p,v,k,at=t)=>p.setTargetAtTime(v,at,k),scale=[0,3,5,7,10],CH=[[0,7,15],[-4,8,12],[-2,5,14],[-5,7,10]];clearTimeout(q.nap);if(!q.live){q.comp.connect(sound.out(au));q.live=true}
  // she holds the note a moment after you stop, then lets go
  q.out.gain.cancelScheduledValues(t);to(q.out.gain,vol,.03);to(q.out.gain,0,.5,t+.5);q.nap=setTimeout(()=>{q.comp.disconnect();q.live=false},6000);
  to(q.vb.gain,.36*(1-snag*.45),.18);q.vowel.forEach(([f,a,b])=>to(f.frequency,a+(b-a)*x,.12));to(q.gt.gain,.02+snag*.34,snag>.3?.05:.3);to(q.gl.frequency,1500+x*2400,.08);to(q.sing.gain,.5*(1-snag*.5),.08);
  const n=Math.max(0,Math.min(11,Math.round((1-y)*11)));if(t-q.last<(n===q.n?.29:.15))return;q.last=t;q.n=n;q.voices[3].forEach(o=>to(o.frequency,q.root*2**((scale[n%5]+12*(n/5|0))/12),.055));
  if(++q.k%9===0){q.ch=(q.ch+1)%4;CH[q.ch].forEach((s,i)=>q.voices[i].forEach(o=>to(o.frequency,q.root*2**(s/12),.05+i*.03)));q.strings.forEach(([o,s])=>to(o.frequency,q.root/2*2**((s+CH[q.ch][0])/12),.03))}}catch{}},
 hush(){if(choir){const g=choir.out.gain,t=au.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.12)}}};
// the record's groove: slow and deep. long bass notes that slide into place, a soft pad, a far-off guitar. four bars, then around again.
// bass notes are [step, pitch, length, weight, slide]; there are 16 steps in a bar
const line=[[0,36,7,1,-2],[8.2,43,1.4,.5],[10,46,3.4,.8,-1],[14.2,48,1.6,.55],[16,41,8,1,-2],[26,48,1.5,.55],[28,51,3.4,.75,-1],[32,32,7,1,-1],[40.2,39,1.3,.5],[42,43,4,.8,-2],[47,41,1,.5],[48,43,6,1,-2],[56,38,1.4,.55],[58,41,2.2,.7],[61,35,2.6,.75,1]],
 pads=[[0,[60,63,67,70,74]],[16,[56,60,63,67]],[32,[55,60,63,67,70]],[48,[53,57,60,65]]],far=[[6,79],[7.2,75],[38,74],[39.2,79]],
 score=[...line.map(n=>[n[0],'b',n]),...pads.map(n=>[n[0],'p',n]),...far.map(n=>[n[0],'g',n]),...[0,10,16,26,32,42,48,58].map(x=>[x,'k']),...[0,1,2,3].flatMap(b=>[[b*16+4,'r'],[b*16+12,'r'],...Array.from({length:16},(_,h)=>[b*16+h,'s',h%4===2?.075:.034])])].sort((a,b)=>a[0]-b[0]);
let deck=null;const groove={
 start(){au??=new AudioContext;au.resume();if(deck)return deck;const r=au.sampleRate,out=au.createGain(),comp=au.createDynamicsCompressor(),n=r*3|0,b=au.createBuffer(1,n,r),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(R()*2-1)*.008;for(let p=0;p<44;p++){const at=R()*(n-80)|0,v=R()**3*.4+.03;for(let j=0;j<50;j++)d[at+j]+=(R()*2-1)*v*Math.exp(-j/8)}
  out.gain.value=0;out.connect(comp).connect(sound.out(au));const cr=au.createBufferSource(),cg=au.createGain();cr.buffer=b;cr.loop=true;cg.gain.value=.3;cr.connect(cg).connect(out);cr.start();const mix=au.createGain();mix.gain.value=1.28;mix.connect(out);return deck={out,cr,kit:band(au).kitS(mix)}},
 play([,k,n],t,rate){const p=Math.max(.4,Math.min(2.2,Math.abs(rate))),up=12*Math.log2(p),u=1/5.4/p,K=deck.kit;
  if(k==='b'){K.bass(n[1]+up,t,n[2]*u*1.05,n[3],n[4]||0);return n[3]}
  if(k==='p')K.pad(n[1].map(m=>m+up),t,16*u);else if(k==='g')K.gtr(n[1]+up,t);else if(k==='k')K.kick(t,.42);else if(k==='r')K.rim(t,.24);else K.shake(t,n);return 0},
 stop(){if(deck)deck.out.gain.setTargetAtTime(0,au.currentTime,.09)}};
return {
'sade':{size:[720,300],stop(){groove.stop()},paint(g,W,H,t,m,S,small){
 S.a??=0;S.v??=.012;const cx=W/2,cy=H/2,ang=Math.atan2(m.py-cy,m.px-cx);
 if(m.down&&S.pa!=null){let d=ang-S.pa;d-=Math.round(d/(2*P))*2*P;S.v=S.v*.5+d*.5}S.pa=m.down?ang:null;if(!m.down)S.v+=(.012-S.v)*.04;S.a+=S.v;
 // the music sits on the record: turn it faster, slower or backwards and the bassline goes with you
 const wall=small&&near('sade');if(!small||wall){const dt=Math.min(.1,t-(S.lt??t));S.lt=t;S.t0??=small?t-1:t;S.r=(S.r??1)+(Math.max(-3,Math.min(3,S.v/.012))-(S.r??1))*.35;if(t-S.t0>.7)try{const q=groove.start(),bps=5.4*S.r,now=au.currentTime,on=!window.songOn&&au.state==='running'&&performance.now()>(window.needle??0);if(performance.now()<(window.needle??0)){S.pos=-.01;S.done=null}else S.pos=(S.pos??-.01)+bps*dt;q.out.gain.setTargetAtTime(on?(small?.032:.19)*Math.min(1,Math.abs(S.r)*1.6):0,now,.05);clearTimeout(q.nap);q.nap=setTimeout(()=>groove.stop(),600);/* if the picture ever freezes, the crackle stops too */q.cr.playbackRate.value=Math.max(.05,Math.min(3,Math.abs(S.r)));
  const dir=Math.sign(S.r),aim=S.pos+bps*.09;if(dir!==S.dir||S.done==null){S.dir=dir;S.done=S.pos}
  if(on&&Math.abs(S.r)>.12&&(aim-S.done)*dir>0){const lo=Math.min(S.done,aim),hi=Math.max(S.done,aim);for(let b=Math.floor(lo/64);b<=Math.floor(hi/64);b++)for(const n of score){const at=b*64+n[0]+(n[0]%2===1?.14:0);if(at>lo&&at<=hi){const w=Math.max(0,(at-S.pos)/bps),v=groove.play(n,now+w,S.r);if(v)S.hit=[t+w,v]}}S.done=aim}else if((aim-S.done)*dir>0)S.done=aim}catch{}}
 g.fillStyle='#14070d';g.fillRect(0,0,W,H);
 const cg=g.createConicGradient(S.a*.6-.6,cx,cy),st=[[0,'#3b121d'],[.1,'#c4573a'],[.16,'#f2c274'],[.22,'#b0482f'],[.36,'#3b121d'],[.5,'#4a1722'],[.6,'#b04a33'],[.66,'#e9b063'],[.72,'#8c3429'],[.86,'#33101a'],[1,'#3b121d']];st.forEach(s=>cg.addColorStop(...s));
 g.strokeStyle=cg;const max=Math.hypot(W,H)/2,gap=small?9:13,r0=small?32:54,beat=S.hit?Math.max(0,t-S.hit[0])*1.5:(t*1.15)%2,bass=S.hit?Math.exp(-beat*2.2)*S.hit[1]*1.3:Math.exp(-beat*2.4)+.75*Math.exp(-Math.max(0,beat-.75)*3)*(beat>.75),N=small?54:96;
 for(let r=r0;r<max;r+=gap){const k=(r-r0)/max,late=Math.exp(-(((beat*.62-k)*5)**2))*bass;g.lineWidth=(small?2.6:4.6)+late*4;g.beginPath();
  for(let i=0;i<=N;i++){const a=i/N*2*P,x0=Math.cos(a),y0=Math.sin(a);let q=r+Math.sin(a*3+t*.5+r*.02)*(2+k*8)+Math.sin(a*2-t*.35)*k*9+late*7;
   const dx=cx+x0*r-m.px,dy=cy+y0*r-m.py,D=(dx*dx+dy*dy)/(W*W*.012);if(m.near>.02&&D<6)q+=Math.exp(-D)*W*.03*m.near*Math.tanh((dx*x0+dy*y0)/(W*.05));
   i?g.lineTo(cx+x0*q,cy+y0*q):g.moveTo(cx+x0*q,cy+y0*q)}g.stroke()}
 g.fillStyle='#e8ae5c';g.beginPath();g.arc(cx,cy,r0*.86+bass*3,0,7);g.fill();g.fillStyle='#7c2530';g.beginPath();g.arc(cx+Math.cos(S.a)*r0*.42,cy+Math.sin(S.a)*r0*.42,r0*.16,0,7);g.fill();g.fillStyle='#14070d';g.beginPath();g.arc(cx,cy,r0*.12,0,7);g.fill()}},
'the sundays':{size:[840,480],rest(S){S.b.forEach(o=>o.t=-9);S.s.forEach(s=>s.a=0);S.f=[]},paint(g,W,H,t,m,S,small){
 const k=W/840,V=sundayView(),Y=(i,x)=>190+i*40+(i-2.5)*(x/840)*8+Math.sin(x/840*Math.PI)*(16+i*2),mx=m.px/k,my=m.py/k,dark=document.getElementById('den').classList.contains('night')?1:0;
 S.s??=Array.from({length:6},()=>({a:0,t:0}));S.b??=[[1,292,1.08,0,0],[1,353,1,1,1],[4,556,1.05,0,1]].map(b=>({b,t:-9}));S.f??=[];S.next??=t+(small?.15:1.2);S.n=S.n==null||small?dark:Math.abs(dark-S.n)<.01?dark:S.n+(dark-S.n)*.07;
 const off=(i,x)=>{const s=S.s[i],d=t-s.t,f=9+i*1.7;return Math.sin(x/840*Math.PI)*Math.sin(d*f*4)*s.a*10+Math.sin(x/840*Math.PI*3)*Math.sin(d*f*7)*s.a*2.5};
 // a plucked wire sends its birds up for a moment. they always come back to the same spot
 const fly=(o,late)=>{if(t-o.t>2.5){o.t=t+late;for(let j=0;j<2;j++)S.f.push({x:o.b[1]+(R()-.5)*20,y:Y(o.b[0],o.b[1])-24,p:R()*6,a:1,s:.7+R()*.5,k:o.b[3],t:t+late+.1})}};
 const hit=(i,v,loud)=>{const s=S.s[i];s.a=Math.min(1,.4+v);s.t=t;if(loud)pluck(i,.09+v*.11);S.b.forEach((o,j)=>{if(o.b[0]===i&&(loud||small))fly(o,j*.09)})};
 if(m.on&&S.py!=null){const v=Math.min(.5,Math.abs(my-S.py)/630*3);let c=0;for(let i=0;i<6;i++)if((S.py-Y(i,S.px))*(my-Y(i,mx))<0){hit(i,v,!small);c++}if(c>2){chord++;S.c=t}if(c>2)S.b.forEach((o,j)=>fly(o,j*.12));S.next=t+4}S.py=m.on?my:null;S.px=mx;

 if(small&&near('the sundays')){if(!S.arp||t-S.arp>.6){S.arp=t;S.g=0}while(S.arp<t+.06){const i=picks[S.g%8];pluck(i,.05+(S.g%4===0?.02:0),Math.max(0,S.arp-t));S.s[i].a=Math.max(S.s[i].a,.3);S.s[i].t=t;if(++S.g%12===0)chord++;S.arp+=.26}}
 if(t>S.next){S.k=((S.k??-1)+1)%6;hit([1,3,4,2,5,0][S.k],.08);S.next=t+(small?.8:1.5)}
 g.setTransform(k,0,0,k,0,0);if(S.n<1)g.drawImage(V.day,0,0);if(S.n>.01){g.globalAlpha=S.n;g.drawImage(V.night,0,0);g.globalAlpha=1}
 g.lineCap=g.lineJoin='round';S.s.forEach((s,i)=>{s.a*=.978;for(const [d,a,w] of [[0,.82,(small?4.2:2.8)-i*.1],[1,.35,1.6]]){g.strokeStyle=S.n>.5?'#54486f':'#857a92';g.globalAlpha=a;g.lineWidth=w;g.beginPath();for(let x=-10;x<=850;x+=10)g.lineTo(x,Y(i,x)+off(i,x)+d+Math.sin(x*.05+i*2)*.5);g.stroke()}});g.globalAlpha=1;
 S.b.forEach((o,j)=>{const [i,x,s,c,flip]=o.b,d=t-o.t,T=2.3;let X=x,Z=Y(i,x)+off(i,x),p=0,r=0;
  if(d>0&&d<T){const u=d/T,e=Math.sin(u*Math.PI)**.8;Z-=e*(92+j*16);X+=e*(flip?38:-38);p=Math.sin(d*34)>0?1:2;r=Math.cos(u*Math.PI)*-.22}else Z-=Math.max(0,Math.sin(t*1.1+j*2.4)-.985)*260;
  const z=s*(small?1.2:1);for(const [q,al] of [[0,S.n<1?1:0],[1,S.n]])if(al>.01){g.save();g.globalAlpha=al;g.translate(X,Z);g.scale((flip?-z:z)/2,z/2);g.rotate(r);g.drawImage(V.birds[q][c][p],-125,-170);g.restore()}});
 S.f=S.f.filter(f=>(f.a-=t>f.t?.007:0)>0);for(const f of S.f)if(t>f.t){f.y+=.75;const X=f.x+Math.sin((t-f.t)*2.4+f.p)*22;g.save();g.translate(X,f.y);g.rotate(Math.cos((t-f.t)*2.4+f.p)*.7);g.scale(f.s,f.s);g.globalAlpha=Math.min(1,f.a*1.6);g.fillStyle=f.k?'#e8b3a2':'#9bb7d6';g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(0,-6,10,0);g.quadraticCurveTo(0,5,-9,0);g.fill();g.restore()}
 g.globalAlpha=1;g.setTransform(1,0,0,1,0,0)}},
'kelela':{size:[840,420],stop(){synth.hush()},paint(g,W,H,t,m,S,small){
 const k=W/840,n=small?19:32,gap=small?20.5:11.6,top=small?205:215,len=small?20:14,hole=small?6.5:5,fat=small?7.2:4.3,rnd=(a,b)=>{const v=Math.sin(a*91.7+b*37.3)*43758.5;return v-Math.floor(v)};
 // dark cloth, woven once
 if(!S.cloth){const c=S.cloth=document.createElement('canvas'),q=c.getContext('2d');c.width=840;c.height=630;q.fillStyle='#1d1838';q.fillRect(0,0,840,630);const u=small?2.2:1;for(let y=0;y<630;y+=4*u)for(let x=(y/(4*u)%2)*3*u;x<840;x+=6*u){q.globalAlpha=.5+R()*.5;q.fillStyle=R()<.5?'#2f2858':'#262049';q.fillRect(x,y,4*u,2.6*u);q.fillStyle='#120e26';q.fillRect(x+4*u,y,1.4*u,3.4*u)}}
 g.setTransform(k,0,0,k,0,0);g.drawImage(S.cloth,0,0);
 // her voice is the top row. every row below repeats it a beat later
 const mx=m.px/k,my=m.py/k,ax=430+150*Math.sin((t-8)*.42),ay=88+26*Math.sin((t-8)*.9),e=m.near;S.x??=ax;S.y??=ay;S.h??=[];S.snag??=0;
 S.x+=(e*mx+(1-e)*ax-S.x)*.17;S.y+=(e*my+(1-e)*ay-S.y)*.17;const v=m.on&&S.lx!=null?Math.hypot(mx-S.lx,my-S.ly):0;S.lx=m.on?mx:null;S.ly=my;S.snag=Math.max(S.snag*.94,Math.min(1,Math.max(0,v-16)/50));if(!small&&v>1.2)synth.play(Math.max(0,Math.min(1,mx/840)),Math.max(0,Math.min(1,my/630)),S.snag);
 if(small&&near('kelela')&&t>(S.nt??0)){S.nt=t+.36;synth.play(.45+.4*Math.sin(t*.8),.52+.36*Math.sin(t*1.9)*Math.cos(t*.6),0,.24)}
 S.h.unshift([S.x,S.y,t,S.snag]);const step=small?2:4;S.h.length=Math.min(S.h.length,step*n+1);
 const C=['#fff0d2','#ffc2dc','#f794c8','#dd90f0','#b792f6','#929af8','#79b6f4','#74d6e8','#8be6c6'];g.lineCap='round';
 for(let i=n-1;i>=0;i--){const h=S.h[Math.min(i*step,S.h.length-1)],q=i/n,cx=h[0]+q*105,wd=112+q*150,base=top+i*gap,A=(h[1]-270)*(1-q*.72),tick=Math.floor(t*14);
  const f=x=>{const d=(x-cx)/wd,d2=(x-cx-215)/120;return base+A*Math.exp(-d*d)-A*.2*Math.exp(-d2*d2)+Math.sin(x/130+q*2.6+h[2]*.7)*13},runs=[];
  for(let x=-14+rnd(i,3)*12,j=0;x<856;j++){const s=(f(x+6)-f(x))/6,c=1/Math.sqrt(1+s*s),x2=x+len*(.86+rnd(i,j)*.28)*c,pull=h[3]*Math.exp(-(((x-h[0])/190)**2))*46,a=pull*(rnd(i+tick,j)-.5),b=pull*(rnd(i+tick,j+.5)-.5),r=(rnd(i,j+9)-.5)*2.2;runs.push([x,f(x)+r+a,x2,f(x2)+r+b]);x=x2+(hole+fat*.55)*c}
  const w=(i?fat:fat*1.28)*(1-q*.12),row=(dx,dy,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(const u of runs){g.moveTo(u[0]+dx,u[1]+dy);g.lineTo(u[2]+dx,u[3]+dy)}g.stroke()};
  if(small)row(1.6,w*.55,'#0b0820b0',w);row(0,0,C[Math.min(8,Math.round(q*9))],w);g.lineCap='butt';row(0,-w*.2,'#ffffff70',w*.22);if(small)row(0,w*.28,'#2a104a48',w*.17);g.lineCap='round'}
 g.setTransform(1,0,0,1,0,0)}},
'claude monet':{size:[840,360],paint(g,W,H,t,m,S,small){
 const hz=.46,sx=.36,sy=.27,u=W/840;
 const hue=(x,y)=>{const n=R();if(y<hz){let c=L([128,152,168],[232,178,132],Math.max(0,Math.min(1,1.05-Math.hypot((x-sx)*1.1,(y-sy)*1.7)*1.9)));c=L(c,[158,150,176],n<.2?.45:0);if(y>hz-.1&&Math.sin(x*23)+Math.sin(x*9+2)>.5)c=L(c,[84,110,128],.6);return c}
  const k=(y-hz)/(1-hz);let c=L([134,152,158],[56,88,104],k);c=L(c,n<.33?[176,160,160]:[88,126,132],.35);if(Math.sin(y*95+x*7+t*.9)>.55)c=L(c,[42,70,90],.5);
  if(Math.abs(x-sx-Math.sin(y*60+t*1.4)*.012)<.016+k*.03&&Math.sin(y*120-t*2)>-.25)c=[238,116-k*20,58];return c};
 const dab=(x,y,c,len,w,a)=>{const j=(R()-.5)*20;g.strokeStyle=rgb(c.map(v=>v+j),.88);g.lineWidth=w;g.beginPath();const dx=Math.cos(a)*len/2,dy=Math.sin(a)*len/2;g.moveTo(x*W-dx,y*H-dy);g.quadraticCurveTo(x*W,y*H+(R()-.5)*w,x*W+dx,y*H+dy);g.stroke()};
 g.lineCap='round';const some=()=>{const x=R(),y=R(),s=y<hz;dab(x,y,hue(x,y),(s?34:20+30*(y-hz)*2)*u*(small?1.5:1),(s?11:6+7*(y-hz))*u*(small?1.6:1),s?-.5+R()*.5:(R()-.5)*.16)};
 if(!S.i){S.i=1;g.fillStyle='#8a9aa3';g.fillRect(0,0,W,H);for(let i=0;i<(small?2600:5200);i++)some()}
 for(let i=0;i<(small?14:46);i++)some();
 if(m.on&&m.e>.3){const x0=S.lx??m.px,y0=S.ly??m.py,n=Math.min(16,2+Math.hypot(m.px-x0,m.py-y0)/9|0);for(let i=0;i<n;i++){const k=i/n;S.d=(S.d??[]);S.d.push([(x0+(m.px-x0)*k)/W+(R()-.5)*.035,(y0+(m.py-y0)*k)/H+(R()-.5)*.03,[[246,138,70],[250,190,120],[240,110,64],[252,216,164]][R()*4|0],t])}}S.lx=m.on?m.px:null;S.ly=m.on?m.py:null;
 if(S.d){S.d=S.d.filter(d=>t-d[3]<4).slice(-420);for(const d of S.d)if(!d[4]||R()<.1){d[4]=1;dab(d[0],d[1],d[2],24*u,8*u,(R()-.5)*.3)}}
 for(let i=0;i<3;i++)dab(sx+(R()-.5)*.03,sy+(R()-.5)*.036,[240,84,44],16*u*(small?1.4:1),10*u*(small?1.4:1),R()*3);
 const bx=.66+Math.sin(t*.12)*.02,by=.66+Math.sin(t*.9)*.003;if(R()<.7){const c=[30,46,62];dab(bx,by,c,88*u,9*u,.02);dab(bx+.018,by-.03,c,26*u,6*u,1.5);dab(bx-.014,by-.022,c,18*u,6*u,1.45);dab(bx,by+.03,[44,66,82],60*u,5*u,0)}}},
'yoshitomo nara':{size:[840,400],paint(g,W,H,t,m,S,small){
 const k=W/840,P=naraPaint();
 if(!S.top){for(const n of ['top','soft']){const c=S[n]=document.createElement('canvas');c.width=840;c.height=630;c.getContext('2d').drawImage(P[n],0,0)}S.w=0}
 // rubbing: lots of thin, scratchy strokes, so edges stay ragged. the second coat wears away slower than the first
 const rub=(x0,y0,x1,y1,f)=>{const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.min(14,L/16|0));for(const [c,al,r] of [[S.top,.2*f,44],[S.soft,.075*f,34]]){const q=c.getContext('2d');q.globalCompositeOperation='destination-out';q.lineCap='round';
   for(let i=0;i<n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;q.globalAlpha=al;for(const w of [1,.72,.45]){q.beginPath();q.ellipse(x+(R()-.5)*14,y+(R()-.5)*14,r*w,r*w*.8,R()*3,0,7);q.fill()}
    for(let j=0;j<5;j++){q.globalAlpha=al*2;q.lineWidth=1+R()*4;const a=R()*6.3,d=r*(.6+R()*.7),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;q.beginPath();q.moveTo(X,Y);q.lineTo(X+(x1-x0)/n*1.4+(R()-.5)*22,Y+(y1-y0)/n*1.4+(R()-.5)*22);q.stroke()}}}};
 const at=u=>[420+300*Math.cos(u*.83+2.6)+34*Math.sin(u*2.9),315+165*Math.sin(u*1.94)];
 if(!S.i){S.i=1;for(let u=0;u<(small?5.6:2.6);u+=.05){const a=at(u),b=at(u+.05);rub(...a,...b,small?1.5:1.1)}S.u=small?5.6:2.6}
 else if(small){const a=at(S.u),b=at(S.u+=.07);rub(...a,...b,1.4)}
 const x=m.px/k,y=m.py/k;if(m.on){if(S.x!=null&&(x!==S.x||y!==S.y))rub(S.x,S.y,x,y,1);S.x=x;S.y=y}else S.x=null;
 // leave it alone and the paint slowly creeps back
 if(!m.on||small)for(const n of ['top','soft']){const q=S[n].getContext('2d');q.globalCompositeOperation='source-over';for(let i=0;i<(small?3:2);i++){const r=14+R()*34,X=R()*840,Y=R()*630;q.save();q.globalAlpha=.16;q.beginPath();q.ellipse(X,Y,r*1.5,r*.7,(R()-.5)*.6,0,7);q.clip();q.drawImage(P[n],0,0);q.restore()}}
 g.setTransform(k,0,0,k,0,0);g.drawImage(P.deep,0,0);g.drawImage(S.soft,0,0);g.drawImage(S.top,0,0);g.drawImage(P.cloth,0,0);g.setTransform(1,0,0,1,0,0)}}
};
})();
