// Abstract pieces for the room cards: one mood per artist, moving, and stirred by the cursor.
// Change the colors in "looks" to change a mood.
window.abstract=(()=>{
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const looks={
 'james turrell':{c:['#fff0d8','#ffb39a','#f2659c','#9250d6','#33228f','#5a2fb8'],f:(x,y,t,m)=>{const a=Math.hypot(x-.5-m.x*.35-Math.sin(t*.21)*.12,(y-.5-m.y*.35-Math.cos(t*.17)*.1)*.8);return a*1.15+Math.sin(t*.25)*.07}},
 'jack whitten':{tiles:1,c:['#0a1330','#1c3f94','#2f6fdc','#7fb4ee','#e8f1fb','#c9dcf2'],hot:['#c7e07a','#c2432f','#f0b79a','#176b57','#e6c14c']}
};
// on the walls, pieces hold still until box.wake(true), and pick up where they left off
const still=(box,calm,one,up,down,first)=>{let id=0,t=8,last=0;first();
 const loop=now=>{id=requestAnimationFrame(loop);if(now-last<40)return;t+=last?Math.min(.1,(now-last)/1000):0;last=now;one(t)};
 box.wake=on=>{if(calm||!!on===!!id)return;if(on){up();last=0;id=requestAnimationFrame(loop)}else{cancelAnimationFrame(id);id=0;down(t)}};
 box.again=()=>{if(!id)one(t)};
 return()=>{if(id){cancelAnimationFrame(id);id=0;down(t)}box.wake=box.again=null}};
const tribute=(Q,box,small)=>{
 const cv=document.createElement('canvas'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=Q.size[small?1:0],H=W*.75,S={calm};cv.width=W;cv.height=H;box.append(cv);
 const m={px:W/2,py:H/2,on:false,down:false,near:0,e:0,path:[]};let id=0,last=0;const start=performance.now();
 const one=t=>{m.near+=((m.on?1:0)-m.near)*.08;m.e*=.94;Q.paint(g,W,H,t,m,S,small)};
 const loop=now=>{id=requestAnimationFrame(loop);if(now-last<(small?62:15))return;last=now;one((now-start)/1000+8)};
 const at=e=>{const r=cv.getBoundingClientRect();m.px=(e.clientX-r.left)/r.width*W;m.py=(e.clientY-r.top)/r.height*H;m.on=true;m.e=1;if(m.down)m.path.push([m.px,m.py]);if(calm){m.near=1;one(8)}};
 if(!small){cv.onpointerdown=e=>{m.down=true;m.path.push('new');at(e);try{cv.setPointerCapture(e.pointerId)}catch{}};cv.onpointermove=at;cv.onpointerup=cv.onpointercancel=e=>{m.down=false;if(e.pointerType!=='mouse')m.on=false};cv.onpointerleave=()=>{m.on=false}}
 if(small)return still(box,calm,t=>one(t),()=>{if(Q.tool)S.i=0;S.calm=calm},t=>{Q.stop?.();if(Q.rest){Q.rest(S);one(t)}},()=>{S.calm=true;one(8)});
 if(calm)one(8);else id=requestAnimationFrame(loop);
 return()=>{cancelAnimationFrame(id);Q.stop?.()}};
// jack whitten has two: the tiles that flip, and paint you can pull. small buttons on the picture switch between them
const pulled=box=>{
 const L=looks['jack whitten'],pal=L.c.map(hex),hot=L.hot.map(hex),W=840,H=630,T=21,NX=40,NY=30,N=NX*NY,cv=document.createElement('canvas'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 cv.width=W;cv.height=H;cv.style.touchAction='none';cv.style.cursor='grab';box.append(cv);
 const rnd=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)},rgb=c=>`rgb(${c[0]|0} ${c[1]|0} ${c[2]|0})`,lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
 const tone=v=>{v=Math.max(0,Math.min(.9999,v))*(pal.length-1);const i=v|0,k=v-i;return lerp(pal[i],pal[i+1],k*k*(3-2*k))};
 const color=(k,t)=>{if(rnd(k+900)>.965)return hot[rnd(k+33)*hot.length|0];const x=(k%NX)/NX,y=(k/NX|0)/NY;return tone(.45+Math.sin(x*3+y*2.2+t*.3)*.25+Math.sin(y*6-x*2.5-t*.22)*.14+(rnd(k)-.5)*.42)};
 const dry=new Float64Array(N),wet=document.createElement('canvas');wet.width=W;wet.height=H;const w=wet.getContext('2d');w.lineCap='round';let dir=null,side_=null,id=0,last=0,time=8,was=null,teeth=null;
// drag: a wide tool with many teeth. each one carries the paint it last touched, and bright paint sticks
 const pull=(x,y)=>{if(!was){was=[x,y];teeth=dir=side_=null;return}const dx=x-was[0],dy=y-was[1],len=Math.hypot(dx,dy);if(len<5)return;const M=30,gap=5,turn=dir?.3:1;dir=dir?[dir[0]+(dx/len-dir[0])*turn,dir[1]+(dy/len-dir[1])*turn]:[dx/len,dy/len];const dl=Math.hypot(...dir)||1,nx=-dir[1]/dl,ny=dir[0]/dl,px0=side_?side_[0]:nx,py0=side_?side_[1]:ny;const steps=Math.ceil(len/4);side_=[nx,ny];
  teeth??=Array(M).fill(null);for(let q=0;q<steps;q++){const x0=was[0]+dx*q/steps,y0=was[1]+dy*q/steps,x1=was[0]+dx*(q+1)/steps,y1=was[1]+dy*(q+1)/steps;for(let i=0;i<M;i++){const o=(i-(M-1)/2)*gap,k0=q/steps,k1=(q+1)/steps,ax=px0+(nx-px0)*k0,ay=py0+(ny-py0)*k0,bx=px0+(nx-px0)*k1,by=py0+(ny-py0)*k1,px=x1+bx*o,py=y1+by*o;if(px<0||py<0||px>=W||py>=H)continue;const k=(py/T|0)*NX+(px/T|0),c=color(k,time);teeth[i]=teeth[i]?lerp(teeth[i],c,rnd(k+900)>.965?.2:.04):c;const s=(rnd(i*7+3)-.5)*26,b=teeth[i].map(v=>Math.max(0,Math.min(255,v+s)));
    w.strokeStyle=rgb(b);w.lineWidth=gap+1.2;w.beginPath();w.moveTo(x0+ax*o,y0+ay*o);w.lineTo(px,py);w.stroke();dry[k]=time+1.5+rnd(k+41)*2.4}}was=[x,y]};
 const crack=()=>{for(let k=0;k<N;k++)if(dry[k]&&time>dry[k]){dry[k]=0;w.clearRect(k%NX*T,(k/NX|0)*T,T,T)}};
 const draw=()=>{g.fillStyle='#070c1c';g.fillRect(0,0,W,H);for(let k=0;k<N;k++){const i=k%NX,j=k/NX|0,o=rnd(k+7)*3;g.fillStyle=rgb(color(k,time));g.fillRect(i*T+1+o*.5,j*T+1+rnd(k+5)*2,T-3-o,T-3-rnd(k+11)*3)}g.drawImage(wet,0,0)};
 const loop=n=>{id=requestAnimationFrame(loop);const dt=Math.min(.04,(n-(last||n))/1000);last=n;time+=dt;crack();draw()};
 const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch{}if(calm){w.clearRect(0,0,W,H);draw()}was=null;pull(...at(e));cv.style.cursor='grabbing'};
 cv.onpointermove=e=>{if(!e.buttons)return;pull(...at(e));if(calm)draw()};cv.onpointerup=cv.onpointercancel=()=>{was=null;cv.style.cursor='grab'};
 draw();if(!calm)id=requestAnimationFrame(loop);return()=>cancelAnimationFrame(id)};
const whitten=box=>{
 const holder=document.createElement('div'),bar=document.createElement('div');holder.style.display='contents';bar.className='pair mono';box.append(holder,bar);let stop=null;
 const caps=['a little something inspired by his tiles. move across them to flip them over.','a little something inspired by the way he pulled paint. drag across it.'];
 const pick=n=>{stop?.();holder.replaceChildren();stop=n?pulled(holder):make('jack whitten',holder,false,true);document.getElementById('cap').textContent=caps[n];[...bar.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
 ['flip','pull'].forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>pick(i);bar.append(b)});pick(0);return()=>stop?.()};
const make=(name,box,small,one)=>{
 if(name==='jack whitten'&&!small&&!one)return whitten(box);
 const Q=pieces[name];if(Q)return tribute(Q,box,small);const L=looks[name];if(!L)return null;
 const pal=L.c.map(hex),cv=document.createElement('canvas'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const W=small?(L.tiles?525:L.steps?200:84):L.tiles?840:L.steps?420:160,H=small&&L.tiles?714:W*.75;cv.width=W;cv.height=H;box.append(cv);
 const m={x:0,y:0,tx:0,ty:0,e:0};let id=0,start=performance.now();
 const mix=v=>{const n=pal.length;v=L.loop?((v%1)+1)%1*n:Math.max(0,Math.min(.9999,v))*(n-1);const i=v|0,a=pal[i%n],b=pal[(i+1)%n];let k=v-i;if(L.steps)k=Math.max(0,Math.min(1,(k-.5)*24+.5));k=L.tiles||L.steps||small?k*k*(3-2*k):k*.75+k*k*(3-2*k)*.25;return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
 const img=L.tiles?null:g.createImageData(W,H),rnd=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)};
 // tiles you touch turn over to a color, wait a bit, and turn back. each one keeps when it started and when it goes home
 const T=21,NX=Math.ceil(W/T),born=new Float64Array(4000),home=new Float64Array(4000),FLIP=.38;let was=null;
 const side=(k,n)=>{if(!home[k])return 0;if(calm)return 1;const a=Math.max(0,Math.min(1,(n-born[k])/FLIP)),b=Math.max(0,Math.min(1,(n-home[k])/FLIP));if(b>=1){home[k]=0;return 0}return a-b};
 const touch=(x,y)=>{const n=performance.now()/1000,a=was&&!calm?was:[x,y],len=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/10));was=[x,y];
  for(let q=1;q<=len;q++){const px=a[0]+(x-a[0])*q/len,py=a[1]+(y-a[1])*q/len;
   for(let j=Math.max(0,(py/T|0)-2);j<=Math.min(H/T-1,(py/T|0)+2);j++)for(let i=Math.max(0,(px/T|0)-2);i<=Math.min(NX-1,(px/T|0)+2);i++){
    const k=j*NX+i,d=Math.hypot((i+.5)*T-px,(j+.5)*T-py)/T;if(d>1.15+rnd(k+61)*.9)continue;
    if(!home[k])born[k]=n+d*.07;else if(n>home[k])continue;home[k]=n+2.2+rnd(k+77)*2.2}}};
 // a tap brings the glow to your finger and lets one slow swell of light spread out from it. more taps never wash it out
 const rings=[],SLOW=8,near={x:0,y:0},ring=D=>{let n=0;const t=performance.now()/1000;for(const o of rings){const a=calm?3.4:t-o;if(a<0||a>=SLOW)continue;const k=a/SLOW,d=(D-(-.08+k*1.05))/(.13+k*.1),up=Math.min(1,a/1.6);n+=Math.exp(-d*d)*.13*up*up*(3-2*up)*Math.cos(k*Math.PI/2)}return .12*Math.tanh(n/.12)};
 const draw=t=>{
  if(L.tiles){g.fillStyle='#070c1c';g.fillRect(0,0,W,H);const s=21,nx=W/s,ny=H/s,now=performance.now()/1000;
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i,x=i/nx,y=j/ny,d=Math.hypot(x-.5-m.x,(y-.5-m.y)*.75);
    const v=.45+Math.sin(x*3+y*2.2+t*.3)*.25+Math.sin(y*6-x*2.5-t*.22)*.14+(rnd(k)-.5)*.42+(small?Math.sin(d*26-t*3)*Math.exp(-d*5)*.5*m.e:0);
    let c=mix(v);const odd=rnd(k+900)>.965,f=small?0:side(k,now);if(odd)c=hex(L.hot[rnd(k+33)*L.hot.length|0]);if(f>.5)c=odd?pal[4]:hex(L.hot[rnd(k+33)*L.hot.length|0]);
    g.fillStyle=`rgb(${c[0]|0} ${c[1]|0} ${c[2]|0})`;const o=rnd(k+7)*3,w=s-3-o,h=s-3-rnd(k+11)*3,q=f&&f<1?Math.max(.08,Math.abs(Math.cos(f*Math.PI))):1;g.fillRect(i*s+1+o*.5+w*(1-q)/2,j*s+1+rnd(k+5)*2,w*q,h)}
  }else{while(!calm&&rings.length&&performance.now()/1000-rings[0]>SLOW)rings.shift();const pull=small?1:1.6;near.x=m.x*pull;near.y=m.y*pull;const cx=.5+near.x*.35+Math.sin(t*.21)*.12,cy=.5+near.y*.35+Math.cos(t*.17)*.1;const d=img.data;let p=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=mix(L.f(i/W,j/H,t,near)-(rings.length?ring(Math.hypot(i/W-cx,(j/H-cy)*.8)):0)),n=L.steps?0:(rnd(p)-.5)*5;d[p++]=c[0]+n;d[p++]=c[1]+n;d[p++]=c[2]+n;d[p++]=255}g.putImageData(img,0,0)}};
 let last=0;const loop=now=>{id=requestAnimationFrame(loop);if(small&&now-last<48)return;last=now;const ease=L.tiles||small?.06:.028;m.x+=(m.tx-m.x)*ease;m.y+=(m.ty-m.y)*ease;m.e*=.985;draw((now-start)/1000+8)};
 cv.onpointermove=e=>{const r=cv.getBoundingClientRect();m.tx=(e.clientX-r.left)/r.width-.5;m.ty=(e.clientY-r.top)/r.height-.5;m.e=1;if(L.tiles&&!small)touch((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H);if(calm){m.x=m.tx;m.y=m.ty;draw(8)}};
 if(!L.tiles&&!small){cv.style.touchAction='none';cv.style.cursor='pointer';cv.onpointerdown=e=>{if(calm)rings.length=0;rings.push(performance.now()/1000);if(rings.length>6)rings.shift();cv.onpointermove(e)}}
 if(L.tiles&&!small){cv.style.touchAction='none';cv.onpointerdown=e=>{was=null;cv.onpointermove(e)};cv.onpointerleave=cv.onpointerup=()=>{was=null}}
 if(small)return still(box,calm,t=>{m.e=name==='jack whitten'?1:0;draw(t)},()=>{},()=>{},()=>draw(8));
 if(calm)draw(8);else id=requestAnimationFrame(loop);
 return()=>cancelAnimationFrame(id)};
return make})();
