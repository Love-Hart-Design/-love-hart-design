/* Stage 3: Crystal Ball, Angel Number, Angel Card, credits popup, hero card, loading fade */
document.head.insertAdjacentHTML('beforeend',`<style>
.hero{width:118px;margin:6px auto 0;filter:drop-shadow(0 10px 18px #000c);animation:floaty 4s ease-in-out infinite;cursor:pointer}
.hero img{width:100%;border:2px solid #cfd4e2;border-radius:10px;display:block}
@keyframes floaty{50%{transform:translateY(-8px) rotate(-1deg)}}
.ball{width:min(300px,72vw);aspect-ratio:1;margin:18px auto;border-radius:50%;display:grid;place-items:center;padding:34px;
background:radial-gradient(circle at 32% 26%,#ffffffdd,#b9c0d855 18%,#6a4fb8aa 45%,#1a0a30ee 78%);border:2px solid #cfd4e2;
box-shadow:0 0 44px #b9b0ff77,inset 0 0 60px #ffffff33;color:#fff;text-shadow:0 1px 6px #000}
.ball.shake{animation:sh .35s 3}
.angelcard{width:min(280px,70vw);aspect-ratio:.58;margin:16px auto;border:2px solid #cfd4e2;border-radius:14px;display:grid;place-items:center;padding:22px;
background:linear-gradient(165deg,#3f2168,#14082a);box-shadow:0 0 28px #b9b0ff55}
.bigNum{font-size:64px;color:#fff;text-shadow:0 0 22px #cfd6ea}
</style>`);
const CB=['Yes. The mist clears in your favour.','Not yet. Wait for the next sign.','Ask again after you rest.','The answer is already in your heart.','No. A better door is opening.','Yes, but take the slow road.','Watch for a message today.','Let go first, then it comes.','The stars lean yes.','Trust the first feeling you had.','Something hidden will surface soon.','Patience. Timing is everything.'];
function crystalBall(){stop();show(`<h2>Crystal Ball</h2><p>Hold a yes-or-no question in mind.</p>${qbox()}<div class="ball" id="ball"><span>✦</span></div>${btn('Ask the Ball','askBall()')}${btn('Home','home()')}`)}
function askBall(){const b=$('#ball');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');if(opt.sfx)whoosh();
setTimeout(()=>{const a=CB[rand(CB.length)];b.innerHTML=`<span>${a}</span>`;if(opt.voice)speak(a);
const q=($('#q')||{}).value||'';store([{d:new Date().toLocaleString(),t:`Crystal Ball${q?` — Question: ${q}`:''}\n${a}`},...load()])},700)}
const ANGEL_MEAN={0:'A circle closing and a fresh start.',1:'New beginnings, focus your thoughts.',2:'Balance, patience, trust the timing.',3:'Creativity and encouragement are near.',4:'Protection and steady foundations.',5:'Change is coming, stay flexible.',6:'Home, harmony and care for yourself.',7:'Inner wisdom, you are on the right path.',8:'Abundance and confidence in your work.',9:'Completion, release what is finished.'};
function angelMeaning(n){n=String(n).replace(/\D/g,'');if(!n)return'';const parts=[...new Set(n.split(''))];
return parts.map(d=>`<p><b>${d}</b> — ${ANGEL_MEAN[d]}</p>`).join('')+`<p>Together, <b>${n}</b> asks you to notice this pattern and trust what it brings to mind first.</p>`}
function angelNumber(){stop();const r=seeded('angel'+dayKey());const daily=[111,222,333,444,555,777,888,999,1010,1111,1212,1234][r(12)];
show(`<h2>Angel Number</h2><p>Your number for today</p><div class="bigNum">${daily}</div><div class="box">${angelMeaning(daily)}</div>
<p>Seeing a number everywhere? Enter it:</p><p><input id="an" maxlength="8" inputmode="numeric" placeholder="1111" style="font:inherit;width:160px;padding:8px;text-align:center"></p>
${btn('Reveal Meaning','showAngel()')}<div id="ar"></div>${btn('Home','home()')}`)}
function showAngel(){const v=$('#an').value;$('#ar').innerHTML=v?`<div class="box"><div class="bigNum" style="text-align:center">${v.replace(/[<>&]/g,'')}</div>${angelMeaning(v)}</div>`:''}
const ANGELS=[['Archangel Michael','Protection','You are protected. Cut cords with fear and stand tall.'],['Archangel Gabriel','Message','Speak your truth. A message wants to come through you.'],['Archangel Raphael','Healing','Healing is underway. Rest, water, fresh air.'],['Archangel Uriel','Insight','The idea you keep circling is the answer.'],['Archangel Ariel','Courage','Be bold about what you need.'],['Archangel Azrael','Comfort','Grief softens. You are not alone in it.'],['Archangel Chamuel','Peace','Peace first, then the decision gets easy.'],['Archangel Jophiel','Beauty','Slow down and notice what is already beautiful.'],['Archangel Raguel','Harmony','A fair outcome is being arranged.'],['Archangel Raziel','Secrets','Trust what you know without proof.'],['Archangel Jeremiel','Forgiveness','Forgive to set yourself free, not to excuse.'],['Archangel Haniel','Grace','Move gently. Grace carries further than force.'],['Archangel Metatron','Focus','Clear the clutter, one priority at a time.'],['Archangel Sandalphon','Prayer','Your prayers were heard. Watch for the reply in small things.'],['Archangel Zadkiel','Mercy','Be merciful with yourself today.'],['Archangel Barachiel','Blessings','A blessing arrives in an ordinary moment.']];
function angelCard(){stop();show(`<h2>Angel Card</h2><p>Breathe, then tap the card.</p><div class="angelcard" id="ac" onclick="drawAngel()"><div><div style="font-size:54px">✦</div>Tap to draw</div></div>${btn('Home','home()')}`)}
function drawAngel(){const a=ANGELS[rand(ANGELS.length)];if(opt.sfx){whoosh();tone(1318,.3,.06,1.2)}
$('#ac').innerHTML=`<div><small>${a[1]}</small><h3>${a[0]}</h3><p>${a[2]}</p></div>`;$('#ac').onclick=null;
if(opt.voice)speak(`${a[0]}. ${a[2]}`);store([{d:new Date().toLocaleString(),t:`Angel Card: ${a[0]} (${a[1]})\n${a[2]}`},...load()])}
const h3=home;
home=()=>{h3();const menu=M.querySelector('.menu');if(!menu)return;
const r=seeded('hero'+dayKey());const hero=CARDS[r(78)];
menu.insertAdjacentHTML('beforebegin',`<div class="hero" title="Today's card: ${hero.name}" onclick="deal('one')"><img src="${hero.img}" alt="${hero.name}"></div><p style="margin:2px"><small>Card of the day: ${hero.name}</small></p>`);
menu.insertAdjacentHTML('beforeend',`<button onclick="crystalBall()">Crystal Ball</button><button onclick="angelNumber()">Angel Number</button><button onclick="angelCard()">Angel Card</button>`);
const f=M.querySelector('footer');if(f)f.innerHTML=`${DISC} <button class="glass" style="font-size:12px;padding:2px 12px" onclick="document.getElementById('credits').showModal()">Credits</button>
<dialog id="credits"><h3>Credits</h3><p style="text-align:left">Card data CC BY 4.0 TaroSchenker/tarot-card-data (Taro's Tarot, https://tarostarot.com/tarot-card-data).<br>1909 Rider-Waite-Smith images via arcanaland/reference-decks, public domain.<br>Astronomy Engine by Don Cross, MIT License.<br>Babylon.js, Apache 2.0.<br>GSAP by Webflow.</p><button onclick="this.closest('dialog').close()">Close</button></dialog>`};
home();
requestAnimationFrame(()=>requestAnimationFrame(()=>{M.style.visibility='visible';const l=document.getElementById('load');if(l){l.style.opacity='0';setTimeout(()=>l.remove(),650)}}));


