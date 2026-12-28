// One entry per project page. To add why you made it, put another paragraph in "say".
window.work={
 'shtick':{n:'shtick',say:['A daily browser game about pretending to be someone you’re not. You’ve told everyone at the party you’re a Formula 1 superfan. Marcus actually knows his stuff, and he has five questions.','Be right, but not too obvious. Two suspicions or one wrong answer, and you’re exposed.'],meta:'javascript, in beta',go:['play shtick','https://jolie-png.github.io/shtick/'],code:'https://github.com/jolie-png/shtick'},
 'sylo':{n:'sylo',say:['A roadmap for college students. Give it your major, year, goals and résumé, and it hands you one ranked next move at a time.','I started from the places students get stuck when they plan a career. Sylo pulls out deadlines, checks if you’re eligible, tracks your progress, and searches 140 verified opportunities.'],meta:'typescript and ai',go:['try sylo','https://jolie-png.github.io/sylo/'],code:'https://github.com/jolie-png/sylo'},
 'reddo':{n:'reddo',say:['A way to send coffee, lunch or dinner to a friend who lives far away. You pick their plate and add something personal, and they lift the lid. Then they can send one back.','*prototype for now'],meta:'web prototype, swiftui version started',go:['try reddo','https://jolie-png.github.io/reddo/'],code:'https://github.com/jolie-png/reddo'},
 'safe-worlds':{n:'safe worlds',say:['A learning agent can be given a safety shield, which blocks its dangerous moves. The shield is only as good as the model of the world behind it.','I had LLMs write that model from a plain English description, built a shield from each one, and compared it, state by state, with the shield from the true model.'],meta:'neurosymbolic ai paper, columbia',code:'https://github.com/jolie-png/llm-world-models-shields'},
 'bloom-forecast':{n:'bloom forecast',say:['Early warnings for harmful algal blooms, made at Biointerphase as an AI Studio Fellow with Break Through Tech.','My team explored seven environmental datasets. Our final model warned of 6 of 8 new blooms, 1 to 14 days ahead.'],meta:'machine learning, team of five',code:'https://github.com/Break-Through-Tech/Biointerphase-1D-forecasting-harmful-algal-bloom-risk'}
};
window.openProject=k=>{
 const keys=Object.keys(work),i=keys.indexOf(k),w=work[k],one=document.getElementById('one'),next=keys[(i+1)%keys.length];
 const pic=document.querySelectorAll('.roll .pic')[i].cloneNode(true);pic.querySelector('#who')?.removeAttribute('id');
 one.className='about';
 one.innerHTML=`<div class="stage"></div>${w.say.map(t=>`<p>${t}</p>`).join('')}<p class="mono dim">${w.meta}</p><div class="acts mono">${w.go?`<a class="go" href="${w.go[1]}">${w.go[0]}</a>`:''}${w.code?`<a href="${w.code}"><span data-s>code</span></a>`:''}</div><div class="hop mono"><a href="#projects"><span data-s>all projects</span></a><a href="#${next}">next: ${work[next].n}</a></div>`;
 one.firstChild.append(pic);
 requestAnimationFrame(()=>requestAnimationFrame(()=>one.classList.add('on')));
};
addEventListener('keydown',e=>{
 const keys=Object.keys(work),i=keys.indexOf(location.hash.slice(1));if(i<0||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight')location.hash=keys[(i+1)%keys.length];
 if(e.key==='ArrowLeft')location.hash=keys[(i+keys.length-1)%keys.length];
 if(e.key==='Escape')location.hash='projects';
});
