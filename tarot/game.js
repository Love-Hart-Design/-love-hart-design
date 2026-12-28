const M=document.getElementById('m'),$=s=>document.querySelector(s);
const PILES=[['Amethyst Heart','#8b4fd8'],['Labradorite','#3f7f93'],['Rose Quartz','#e58fae'],['Black Obsidian','#2b2738']];
const DISC='For entertainment and reflection. Take what resonates, leave the rest.';
const opt={rev:true,sfx:true,voice:false,amb:false};let R,AC,amb;
document.documentElement.style.setProperty('--r','0.58');
const probe=new Image();probe.onload=()=>document.documentElement.style.setProperty('--r',probe.width/probe.height);probe.src=CARDS[0].img;
function audio(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();return AC}
function tone(f,t,v,d,type='sine'){const a=audio(),o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d)}
function whoosh(t=0){const a=audio(),n=a.createBuffer(1,a.sampleRate*.25,a.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=900;g.gain.value=.12;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+t)}
function setAmb(){if(amb){amb.forEach(o=>o.stop());amb=null}if(!opt.amb)return;const a=audio(),g=a.createGain();g.gain.value=.015;g.connect(a.destination);amb=[110,164.8,220.5].map(f=>{const o=a.createOscillator();o.frequency.value=f;o.connect(g);o.start();return o})}
function speak(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.92;const v=speechSynthesis.getVoices().find(v=>/zira|aria|jenny|samantha|female/i.test(v.name));if(v)u.voice=v;speechSynthesis.speak(u)}
const stop=()=>window.speechSynthesis&&speechSynthesis.cancel();
const btn=(t,f)=>`<button onclick="${f}">${t}</button>`;
function show(h){M.innerHTML=h;scrollTo(0,0)}
function home(){stop();show(`<h1>Hart of the Stars<br>Tarot &amp; Astrology</h1><p><i>This message was meant to find you</i></p>
${btn('🔮 Pick a Crystal Pile','piles()')}<br>${btn('Past / Present / Future',"deal('three')")}${btn('Daily Message / Yes-No',"deal('one')")}<br>${btn('Journal','journal()')}
<div class="box"><h3>How to play</h3>Breathe, hold your question in mind, choose a mode, then tap each card to turn it over.</div>
${[['rev','Reversed cards'],['sfx','Sounds'],['voice','Spoken voice'],['amb','Ambient pad']].map(([k,n])=>`<label><input type="checkbox" ${opt[k]?'checked':''} onchange="opt.${k}=this.checked;setAmb()"> ${n}</label>`).join('')}
<footer>${DISC}<br>Card data CC BY 4.0 TaroSchenker/tarot-card-data (Taro's Tarot, https://tarostarot.com/tarot-card-data), images public domain 1909 Rider-Waite-Smith.</footer>`)}
function piles(){show(`<h2>Breathe. Which pile is calling you?</h2><div class="row">${PILES.map(([n,c],i)=>`<button class="pile" onclick="deal('pile',${i})"><div class="crystal" style="--c:${c}"></div>Pile ${i+1}<br>${n}</button>`).join('')}</div>${btn('Home','home()')}`)}
const rand=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n};
function deal(mode,p){stop();const pos=mode=='pile'?['The Message','What You Missed','The Blockage','What Changes','Outcome','Advice']:mode=='three'?['Past','Present','Future']:['Daily Message'];
const deck=[...CARDS];for(let i=77;i>0;i--){const j=rand(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}
R={mode,p,open:0,title:mode=='pile'?`Pile ${p+1}: ${PILES[p][0]}`:mode=='three'?'Past / Present / Future':'Daily Message / Yes-No',cards:pos.map((q,i)=>({q,c:deck[i],r:opt.rev&&rand(4)==0,on:false}))};
R.cards.forEach(x=>new Image().src=x.c.img);
show(`<h2>${R.title}</h2><p>Tap each card to turn it over.</p><div class="row shuf">${R.cards.map((x,i)=>`<div class="slot"><h3>${x.q}</h3><div class="card" id="c${i}" onclick="flip(${i})"><div class="in"><div class="b">✦</div><div class="f ${x.r?'rev':''}"><img src="${x.c.img}" alt="${x.c.name}"></div></div></div></div>`).join('')}</div><div id="text"></div>${btn('Stop voice','stop()')}${btn('Home','home()')}`);
if(opt.sfx)[0,.15,.3,.45].forEach(whoosh)}
const dir=x=>x.r?'Reversed':'Upright',mean=x=>x.r?x.c.reversed:x.c.upright;
const extra=x=>(R.mode=='one'?`Yes or no: ${x.c.yes_no[x.r?'reversed':'upright']}. ${x.c.yes_no.summary}. `:'');
const lead={'The Message':'Here is what wants your attention.','What You Missed':'Look closely at this.','The Blockage':'This is what may be in your way.','What Changes':'Now notice what is shifting.','Outcome':'This is where the energy leans.','Advice':'Your guidance to carry with you.','Past':'Behind you.','Present':'Where you are now.','Future':'What may be unfolding.','Daily Message':'For you today.'};
function panel(x){const a=x.c.astrology,as=[a.planet,a.sign].filter(Boolean).join(', ');return `<div class="box ${x.q=='Advice'?'adv':''}"><h3>${x.q}: ${x.c.name} (${dir(x)})</h3><i>${lead[x.q]}${x.r?' Reversed, so this energy may be blocked, delayed or turned inward.':''}</i><p><b>${x.c.keywords.slice(0,3).join(' · ')}</b></p><p>${mean(x)} ${extra(x)}</p><small>Element: ${x.c.element||'-'} · Astrology: ${as||'-'}</small></div>`}
function flip(i){const x=R.cards[i];if(x.on)return;x.on=true;R.open++;$('#c'+i).classList.add('on');if(opt.sfx){whoosh();tone(1046,.45,.07,1);tone(1568,.55,.05,1)}
$('#text').insertAdjacentHTML('beforeend',panel(x));if(opt.voice)speak(`${x.c.name}, ${dir(x)}. ${mean(x)} ${extra(x)}`);
if(R.open==R.cards.length)$('#text').insertAdjacentHTML('afterend',btn('See my final reading','final()'))}
const words=()=>`${R.title}\n\n`+R.cards.map(x=>`${x.q}: ${x.c.name} (${dir(x)}). ${lead[x.q]} ${mean(x)} ${extra(x)}`).join('\n\n')+`\n\n${DISC}`;
const esc=s=>s.replace(/</g,'&lt;');
const load=()=>{try{return JSON.parse(localStorage.getItem('mmfy'))||[]}catch(e){return []}};
const store=j=>{try{localStorage.setItem('mmfy',JSON.stringify(j));return true}catch(e){return false}};
function final(){stop();const ok=store([{d:new Date().toLocaleString(),t:words()},...load()]);
show(`<h2>Your Final Reading</h2><p>${R.title}${ok?' · saved to your journal':''}</p><div class="row">${R.cards.map(x=>`<div class="slot" style="width:150px"><div class="card on"><div class="in"><div class="f ${x.r?'rev':''}"><img src="${x.c.img}" alt="${x.c.name}"></div></div></div><small>${x.q}</small></div>`).join('')}</div>${R.cards.map(panel).join('')}
${btn('Read Again',`deal('${R.mode}',${R.p})`)}${btn('Another Pile','piles()')}${btn('Copy My Reading','copy(this)')}${btn('Read aloud','speak(words())')}${btn('Stop voice','stop()')}${btn('Home','home()')}`)}
function copy(b){const t=document.createElement('textarea');t.value=words();document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();b.textContent=ok?'Copied':'Copy failed'}
function journal(){const j=load();show(`<h2>Journal</h2>${j.map((e,i)=>`<div class="box"><b>${e.d}</b><p style="white-space:pre-wrap">${esc(e.t)}</p>${btn('Delete',`del(${i})`)}</div>`).join('')||'<p>No readings yet.</p>'}${btn('Home','home()')}`)}
function del(i){const j=load();j.splice(i,1);store(j);journal()}
for(let i=0;i<30;i++){const s=document.createElement('i');s.className='dust';s.style.left=Math.random()*100+'vw';s.style.animationDelay=-Math.random()*14+'s';document.body.append(s)}
home();
