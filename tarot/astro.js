/* Daily Astrology add-on, version 2.0. Uses Astronomy Engine (MIT, Don Cross). */
document.head.insertAdjacentHTML('beforeend',`<style>
.astro .box,.astro .signrow{background:linear-gradient(165deg,#3f2168c2,#1a0a30e0);color:#e6e9f5;border:1.5px solid #cdd3e6;border-radius:16px;backdrop-filter:blur(9px);box-shadow:inset 0 1px 0 #ffffff40,0 6px 18px #000a;margin:0}
.astro button{background:linear-gradient(165deg,#3f2168e6,#1a0a30f2);color:#e6e9f5;border:1.5px solid #cdd3e6;border-radius:16px}
.astro h1{margin:0}.astro>p{margin:2px 0 14px;text-shadow:0 1px 4px #000}
.agrid{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:14px;align-items:start;font-size:17px}
.agrid h3{margin:10px 0 0;font-size:19px}.agrid p{margin:2px 0 8px}.agrid h3:first-child{margin-top:0}
.sky{width:100%;border-collapse:collapse;text-align:left}.sky td{padding:4px 0;border-bottom:1px solid #cdd3e633;vertical-align:top}.sky td+td{text-align:right}
.acts{margin-top:12px}
@media(max-width:900px){.agrid{grid-template-columns:1fr}}
</style>`);
const AFF=['I move at my own pace and it is enough.','I trust myself to choose well.','I make room for what matters.','I can be gentle and still be strong.','I meet today with an open heart.','I let go of what I cannot carry.','I am allowed to rest.','I speak with honesty and care.','I notice the good that is already here.','I begin again whenever I need to.','My feelings deserve a calm listener.','Small steps count today.'];
const CHARM=['Silver moon pendant','Old key','Smooth river stone','Tiny bell','Feather','Seashell','Four-leaf clover','Silver ring','Acorn','Clear quartz point','Ribbon knot','Lucky coin'];
function extras(now=new Date()){const r=seeded('charm'+dayKey(now));return{aff:AFF[r(AFF.length)],charm:CHARM[r(CHARM.length)]}}
const S=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const DATES=['Mar 21-Apr 19','Apr 20-May 20','May 21-Jun 20','Jun 21-Jul 22','Jul 23-Aug 22','Aug 23-Sep 22','Sep 23-Oct 22','Oct 23-Nov 21','Nov 22-Dec 21','Dec 22-Jan 19','Jan 20-Feb 18','Feb 19-Mar 20'];
const EL=i=>['Fire','Earth','Air','Water'][i%4],sym=i=>String.fromCharCode(9800+i)+'\uFE0E';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const dayKey=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function seeded(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return n=>{h=Math.imul(h^(h>>>15),2246822507);h^=h>>>13;return(h>>>0)%n}}
const A=Astronomy,lon=(b,t)=>b=='Sun'?A.SunPosition(t).elon:A.Ecliptic(A.GeoVector(b,t,true)).elon;
const pos=x=>`${S[Math.floor(x/30)]} ${Math.floor(x%30)}°`;
function sky(t){const p={};['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn'].forEach(b=>p[b]=lon(b,t));
const h=43200000,diff=(lon('Mercury',new Date(+t+h))-lon('Mercury',new Date(+t-h))+540)%360-180,a=A.MoonPhase(t);
const name=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'][Math.floor(((a+22.5)%360)/45)];
return{p,retro:diff<0,a,name,lit:A.Illumination('Moon',t).phase_fraction}}
const T={
'Overall Message':['Start with the one thing that matters most.','A slower pace shows you more today.','Say yes only where you mean it.','Finish something small before starting something new.','Your first honest answer is worth hearing.','Make room, and let the day fill it gently.','Choose progress over perfect.','Notice what keeps returning to your mind.'],
'Love':['Ask a real question and listen to the answer.','A small kindness says plenty today.','Be clear about what you need.','Give someone space without pulling away.','Share a memory that still makes you smile.','Show yourself the patience you offer others.','Let actions carry as much weight as words.','Reach out if someone has been on your mind.'],
'Money & Work':['Clear one task you have been avoiding.','Check the details before you commit.','Write the plan down in three steps.','Ask for help where it saves time.','Pause before an unplanned purchase.','Put your best hour into your best idea.','Tidy your workspace, then begin.','Follow up on something left hanging.'],
'Mood & Energy':['Water, fresh air and a short break will help.','Your energy comes in waves, so ride them.','Quiet time is not wasted time.','Move your body in a way you enjoy.','Music can reset the mood.','Protect your rest tonight.','Keep the schedule light where you can.','Laugh at something on purpose.'],
'Watch Out For':['Guessing what others think.','Saying yes out of habit.','Rushing the last step.','Carrying a problem that is not yours.','Reading tone into short messages.','Comparing your start to someone else’s finish.','Putting off a simple conversation.','Taking on too much at once.']};
const FLAV={Fire:'Act on the spark, with care.',Earth:'Keep it practical and steady.',Air:'Talk it through and stay curious.',Water:'Trust your feelings, then check the facts.'};
function daily(sign,now=new Date()){const noon=new Date(now);noon.setHours(12,0,0,0);const k=sky(noon),r=seeded(dayKey(noon)+S[sign]),m=Math.floor(k.p.Moon/30);
const sec={};Object.keys(T).forEach(n=>sec[n]=T[n][r(8)]);
sec['Overall Message']+=` ${FLAV[EL(sign)]} The Moon is in ${S[m]} (${EL(m)}), so the day leans this way: ${FLAV[EL(m)].toLowerCase()} ${k.a<180?'The Moon is waxing, a time to build.':'The Moon is waning, a time to release.'}`;
if(k.retro){sec['Money & Work']+=' Mercury is retrograde, so reread messages and back things up.';sec['Watch Out For']+=' Crossed wires while Mercury is retrograde.'}
sec['Lucky Color']=['Silver','Violet','Midnight Blue','Rose','Emerald','White','Teal','Crimson'][r(8)];sec['Lucky Number']=1+r(99);sec['Lucky Time']=`${1+r(12)}:${['00','15','30','45'][r(4)]} ${r(2)?'AM':'PM'}`;sec['Compatible Sign Today']=S[(sign+[2,4,8,10][r(4)])%12];
return{k,m,sec,card:{c:CARDS[r(78)],r:r(4)==0}}}
function astro(){stop();streak();const s=get('mmfy_sign',null);if(s===null)return signs();const d=daily(s),k=d.k,now=new Date(),x=extras(now);
const next=(a,n)=>{const t=A.SearchMoonPhase(a,now,40).date;return `${n}: ${t.toLocaleDateString()}`};
const rows=[['Sun sign',pos(k.p.Sun)],['Moon sign',pos(k.p.Moon)],['Moon phase',`${k.name}, ${Math.round(k.lit*100)}% lit`],['Mercury',`${pos(k.p.Mercury)}, ${k.retro?'retrograde':'direct'}`],['Venus',pos(k.p.Venus)],['Mars',pos(k.p.Mars)],['Jupiter',pos(k.p.Jupiter)],['Saturn',pos(k.p.Saturn)]];
const text=`${now.toDateString()} - ${S[s]}\n\nThe sky today (noon)\n`+rows.slice(0,6).map(([n,v])=>`${n}: ${v}`).join('\n')+'\n\n'+Object.entries(d.sec).map(([n,v])=>`${n}: ${v}`).join('\n')+`\n\nAffirmation: ${x.aff}\nLucky Charm: ${x.charm}\n\nFor entertainment and reflection.`;
window.AT={text,d,s};
show(`<h1>${sym(s)} ${S[s]}</h1><p>${now.toDateString()} · ${EL(s)}</p><div class="agrid">
<div class="box"><h3>The sky today (noon)</h3><canvas id="moon" width="120" height="120"></canvas><table class="sky">${rows.map(([n,v])=>`<tr><td>${n}</td><td><b>${v}</b></td></tr>`).join('')}</table><p><small>${next(0,'Next New Moon')}<br>${next(180,'Next Full Moon')}</small></p></div>
<div class="box">${Object.entries(d.sec).map(([n,v])=>`<h3>${n}</h3><p>${v}</p>`).join('')}<small>For entertainment and reflection.</small></div>
<div><div class="box">${btn('Pull My Daily Card','pull()')}<div id="pc"></div></div><div class="box" style="margin-top:14px"><h3>Daily Affirmation</h3><p><i>${x.aff}</i></p><h3>Lucky Charm</h3><p>${x.charm}</p></div></div></div>
<div class="acts">${btn('Copy','copyText(this)')}${btn('Save to Journal','saveAT(this)')}${btn('Share Image',"picture(S[AT.s]+' - '+new Date().toDateString(),AT.text)")}<br>${btn('Change sign','signs()')}${btn('Home','home()')}</div>`);
M.className='astro';moonIcon($('#moon'),k)}
function moonIcon(c,k){const g=c.getContext('2d'),R=56;g.translate(60,60);const disc=(col)=>{g.fillStyle=col;g.beginPath();g.arc(0,0,R,0,7);g.fill()};disc('#2a2140');
if(k.a>=180)g.scale(-1,1);g.fillStyle='#e8ebf5';g.beginPath();g.arc(0,0,R,-Math.PI/2,Math.PI/2);const w=1-2*k.lit;g.ellipse(0,0,R*Math.abs(w),R,0,Math.PI/2,-Math.PI/2,w>0);g.fill()}
const face=x=>`<div class="slot" style="margin:auto"><div class="card" onclick="if(!this.classList.contains('on')){this.classList.add('on');this.parentNode.nextElementSibling.hidden=false;opt.sfx&&whoosh()}"><div class="in"><div class="b">✦</div><div class="f ${x.r&&opt.rev?'rev':''}"><img src="${x.c.img}" alt="${x.c.name}"></div></div></div></div>`;
const about=x=>{const r=x.r&&opt.rev;return `<b>${x.c.name} (${r?'Reversed':'Upright'})</b><p>${r?x.c.reversed:x.c.upright}</p>`};
function pull(){streak();const x=AT.d.card,line=`Together: the Moon in ${S[AT.d.m]} says "${FLAV[EL(AT.d.m)]}" Hold ${x.c.name} with that in mind.`;
$('#pc').innerHTML=face(x)+`<div hidden>${about(x)}<p>${line}</p></div>`;const c=$('#pc .card');setTimeout(()=>c.click(),60);if(!AT.added){AT.added=1;AT.text+=`\n\nDaily card: ${x.c.name} (${x.r&&opt.rev?'Reversed':'Upright'}). ${line}`}}
function copyText(b){const t=document.createElement('textarea');t.value=AT.text;document.body.append(t);t.select();b.textContent=document.execCommand('copy')?'Copied':'Copy failed';t.remove()}
function saveAT(b){b.textContent=store([{d:new Date().toLocaleString(),t:AT.text},...load()])?'Saved':'Could not save'}
function signs(){show(`<h2>Pick your sign</h2><div class="row">${S.map((n,i)=>`<button onclick="put('mmfy_sign',${i});astro()" style="width:200px;border-radius:14px"><big>${sym(i)}</big><br>${n}<br><small>${DATES[i]} · ${EL(i)}</small></button>`).join('')}</div><p>Or enter your birth date: <input type="date" id="bd" style="font:inherit">${btn('Find my sign','birth()')}</p>${btn('Home','home()')}`)}
function birth(){const v=$('#bd').value;if(!v)return;put('mmfy_sign',Math.floor(A.SunPosition(new Date(v+'T12:00:00')).elon/30));astro()}
function compat(){const sel=id=>`<select id="${id}" style="font:inherit">${S.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select> `;show(`<h2>Compatibility</h2><p>${sel('s1')}+ ${sel('s2')}</p>${btn('Compare','match()')}<div id="mr"></div>${btn('Home','home()')}`)}
function match(){const a=+$('#s1').value,b=+$('#s2').value,d=Math.min((a-b+12)%12,(b-a+12)%12);
const [n,good,hard]=[[78,'You understand each other quickly.','You can share the same blind spots.'],[55,'Differences teach you both.','Finding a shared rhythm.'],[82,'Easy friendship and support.','Not taking the ease for granted.'],[58,'Plenty of spark and growth.','Friction when both want their own way.'],[90,'Natural flow and shared values.','Staying curious when it gets comfortable.'],[50,'You can stretch each other.','Adjusting without keeping score.'],[72,'Strong attraction between opposites.','Meeting in the middle.']][d];
const r=seeded('pair'+[a,b].sort()),x={c:CARDS[r(78)],r:r(4)==0};$('#mr').innerHTML=`<div class="box"><h3>${S[a]} + ${S[b]}: ${n}%</h3><p><b>Strength:</b> ${good}<br><b>Challenge:</b> ${hard}</p><small>For entertainment and reflection.</small></div><p>Tap the card for this pair.</p>`+face(x)+`<div class="box" hidden>${about(x)}</div>`}
function picture(title,body){const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,1920);gr.addColorStop(0,'#3b1860');gr.addColorStop(1,'#08030f');g.fillStyle=gr;g.fillRect(0,0,1080,1920);g.strokeStyle='#cfd4e2';g.lineWidth=8;g.strokeRect(30,30,1020,1860);g.fillStyle='#e9e7f2';g.textAlign='center';g.font='50px Georgia';g.fillText('Hart of the Stars',540,120);g.font='38px Georgia';g.fillText(title,540,190,960);let f=30;const fits=()=>{g.font=f+'px Georgia';let n=0;for(const p of body.split('\n'))n+=Math.ceil(g.measureText(p).width/880)||1;return n*f*1.42<1550};while(!fits()&&f>18)f--;const lh=f*1.4;let y=270;
for(const para of body.split('\n')){let l='';for(const w of para.split(' ')){if(g.measureText(l+w).width>940){if(y<1840)g.fillText(l,540,y);y+=lh;l=''}l+=w+' '}if(y<1840)g.fillText(l,540,y);y+=lh+2}
c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-reading.png';document.body.append(a);a.click();a.remove()})}
function streak(){const s=get('mmfy_streak',{d:'',n:0}),t=dayKey(),y=new Date();y.setDate(y.getDate()-1);if(s.d!=t){s.n=s.d==dayKey(y)?s.n+1:1;s.d=t;put('mmfy_streak',s)}return s.n}
let Q='';const qbox=()=>`<p><input id="q" maxlength="150" placeholder="What is your question? (optional)" style="font:inherit;width:min(520px,90%);padding:8px"></p>`;
function ask(){show(`<h2>Past / Present / Future</h2>${qbox()}${btn('Draw my cards',"deal('three')")}${btn('Home','home()')}`)}
const H=home,P=piles,D=deal,F=final;
home=()=>{H();Q='';M.querySelector('h1').insertAdjacentHTML('afterend',`<p>🔥 Daily streak: ${streak()}</p>${btn('Daily Astrology ✨','astro()')}${btn('Compatibility','compat()')}`);M.querySelector('[onclick="deal(\'three\')"]').setAttribute('onclick','ask()');M.querySelector('footer').insertAdjacentHTML('beforeend','<br>Astronomy Engine by Don Cross, MIT License.')};
piles=()=>{P();M.querySelector('h2').insertAdjacentHTML('afterend',qbox())};
deal=(m,p)=>{const i=$('#q');if(i)Q=i.value.replace(/[<>&]/g,'').trim();D(m,p);if(Q&&m!='one'){R.title+=` — Question: ${Q}`;M.querySelector('h2').textContent=R.title}};
final=()=>{F();M.insertAdjacentHTML('beforeend',btn('Share image',"shareFinal()"))};
function shareFinal(){picture(R.mode=='pile'?PILES[R.p][0]:'My Reading',(Q&&R.mode!='one'?'Question: '+Q+'\n':'')+R.cards.map(x=>`${x.q}: ${x.c.name} (${dir(x)})\n${mean(x)}`).join('\n'))}
home();
