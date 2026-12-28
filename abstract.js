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
const make=(name,box,small)=>{
 const Q=pieces[name];if(Q)return tribute(Q,box,small);const L=looks[name];if(!L)return null;
 const pal=L.c.map(hex),cv=document.createElement('canvas'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const W=small?(L.tiles?525:L.steps?200:84):L.tiles?840:L.steps?420:160,H=small&&L.tiles?714:W*.75;cv.width=W;cv.height=H;box.append(cv);
 const m={x:0,y:0,tx:0,ty:0,e:0};let id=0,start=performance.now();
 const mix=v=>{const n=pal.length;v=L.loop?((v%1)+1)%1*n:Math.max(0,Math.min(.9999,v))*(n-1);const i=v|0,a=pal[i%n],b=pal[(i+1)%n];let k=v-i;if(L.steps)k=Math.max(0,Math.min(1,(k-.5)*24+.5));k=k*k*(3-2*k);return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
 const img=L.tiles?null:g.createImageData(W,H),rnd=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)};
 const draw=t=>{
  if(L.tiles){g.fillStyle='#070c1c';g.fillRect(0,0,W,H);const s=21,nx=W/s,ny=H/s;
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i,x=i/nx,y=j/ny,d=Math.hypot(x-.5-m.x,(y-.5-m.y)*.75);
    const v=.45+Math.sin(x*3+y*2.2+t*.3)*.25+Math.sin(y*6-x*2.5-t*.22)*.14+(rnd(k)-.5)*.42+Math.sin(d*26-t*3)*Math.exp(-d*5)*.5*m.e;
    let c=mix(v);if(rnd(k+900)>.965)c=hex(L.hot[rnd(k+33)*L.hot.length|0]);
    g.fillStyle=`rgb(${c[0]|0} ${c[1]|0} ${c[2]|0})`;const o=rnd(k+7)*3;g.fillRect(i*s+1+o*.5,j*s+1+rnd(k+5)*2,s-3-o,s-3-rnd(k+11)*3)}
  }else{const d=img.data;let p=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=mix(L.f(i/W,j/H,t,m)),n=L.steps?0:(rnd(p)-.5)*5;d[p++]=c[0]+n;d[p++]=c[1]+n;d[p++]=c[2]+n;d[p++]=255}g.putImageData(img,0,0)}};
 let last=0;const loop=now=>{id=requestAnimationFrame(loop);if(small&&now-last<48)return;last=now;m.x+=(m.tx-m.x)*.06;m.y+=(m.ty-m.y)*.06;m.e*=.985;draw((now-start)/1000+8)};
 cv.onpointermove=e=>{const r=cv.getBoundingClientRect();m.tx=(e.clientX-r.left)/r.width-.5;m.ty=(e.clientY-r.top)/r.height-.5;m.e=1;if(calm){m.x=m.tx;m.y=m.ty;draw(8)}};
 if(small)return still(box,calm,t=>{m.e=name==='jack whitten'?1:0;draw(t)},()=>{},()=>{},()=>draw(8));
 if(calm)draw(8);else id=requestAnimationFrame(loop);
 return()=>cancelAnimationFrame(id)};
return make})();
