// One entry per project page. To add why you made it, put another paragraph in "say".
window.work={
 'shtick':{n:'shtick',say:['You told everyone at the party you’re a huge Formula 1 fan (you’re not). Unfortunately, Marcus is, and he has five questions.','Get them right, but don’t be too obvious. He’ll get suspicious.','Every day, a new thing to pretend you’re an expert in. Prove it, or just don’t get caught.'],meta:'javascript, in beta',go:['play shtick','https://jolie-png.github.io/shtick/'],code:'https://github.com/jolie-png/shtick'},
 'sylo':{n:'sylo',say:['I made Sylo for college students who aren’t quite sure what their next career move should be. It takes your major, year, goals, and resume and helps you figure out what to focus on next.','It also finds opportunities, checks deadlines and eligibility, and tracks your progress, so you’re not juggling everything yourself.'],meta:'typescript + claude (reads resumes, ranks opportunities)',go:['try sylo','https://jolie-png.github.io/sylo/'],code:'https://github.com/jolie-png/sylo'},
 'reddo':{n:'reddo',say:['For when your friend is having a bad day and you live too far away to show up with food. Pick coffee, lunch or dinner, add something personal, and they get to lift the lid. Then they can send one back (they should).','*prototype for now'],meta:'web prototype, swiftui version started',go:['try reddo','https://jolie-png.github.io/reddo/'],code:'https://github.com/jolie-png/reddo'},
 'safety-shields':{n:'safety shields',say:['Safety shields protect reinforcement learning agents, which learn by trial and error, by blocking any action that could break a safety rule. But that guarantee is only as good as the model of the environment behind it, which experts usually write by hand.','In this paper, I ask whether LLMs can write those models instead. I had them model grid worlds from plain English descriptions, built a shield from each model, and compared it with the true shield in every state.','Complete descriptions almost always produced safe shields. But when a description omitted a single fact, the LLMs filled the gap with the same wrong assumption. In one environment, the agent must reach a goal past a row of ice that slopes down toward lava. When the slope was left out, every model assumed the ice slips sideways, so the shield treated it as safe.','Observations that contradicted a model were enough to repair it. Over 500 training episodes, the agent fell into the lava an average of 54 times under an original shield, and 0 times under a repaired one.'],meta:'neurosymbolic ai paper, columbia',code:'https://github.com/jolie-png/llm-world-models-shields'},
 'bloom-forecast':{n:'bloom forecast',say:['Early warnings for harmful algal blooms, made at Biointerphase as an AI Studio Fellow with Break Through Tech.','My team explored seven environmental datasets. Our final model warned of 6 of 8 new blooms, 1 to 14 days ahead.'],meta:'machine learning, team of five',code:'https://github.com/Break-Through-Tech/Biointerphase-1D-forecasting-harmful-algal-bloom-risk'}
};
// hover (or tab to) a poster and its picture plays once. the name tag tries on someone new, all real shticks
const roles=['a Formula 1 superfan','a coffee snob','a dad at a barbecue','a lifelong Arsenal fan','a pirate'];let role=0,typing;
document.querySelectorAll('.roll li').forEach((li,n)=>{const go=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;li.classList.remove('play');void li.offsetWidth;li.classList.add('play');if(n)return;
 const el=document.getElementById('who'),w=roles[role=(role+1)%roles.length];let i=0;clearInterval(typing);typing=setInterval(()=>{el.textContent=w.slice(0,++i);if(i>=w.length)clearInterval(typing)},38)};
 li.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&go());li.querySelector('a').addEventListener('focus',e=>e.target.matches(':focus-visible')&&go())});
window.openProject=k=>{
 const keys=Object.keys(work),i=keys.indexOf(k),w=work[k],one=document.getElementById('one'),next=keys[(i+1)%keys.length];
 const pic=document.querySelectorAll('.roll .pic')[i].cloneNode(true);const as=pic.querySelector('#who');if(as){as.textContent=roles[0];as.removeAttribute('id')}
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
