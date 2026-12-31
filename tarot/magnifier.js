/* Magnifier option + home menu order (Settings, How to Play, voice) */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
#magPop{position:fixed;left:0;top:0;z-index:2147483647;display:none;pointer-events:none;box-sizing:border-box;width:max-content;max-width:min(760px,94vw);max-height:80vh;overflow:hidden;margin:0;padding:14px 22px;background:#0b0416;color:#fff;border:3px solid #e9edf7;border-radius:16px;box-shadow:0 10px 40px #000e;font-family:Georgia,serif;font-weight:400;line-height:1.35;letter-spacing:0;text-transform:none;text-align:center;white-space:pre-line}
#topBar{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:4px 0}
#topBar button{margin:0;font-size:17px;padding:8px 20px}
#togRow{font-size:14px;margin:8px 0}
#creditsLink{font-size:10px;padding:0 7px;margin:0 0 0 6px;opacity:.6;border-width:1px;vertical-align:middle}
</style>`);
if(typeof opt.mag!=='boolean')opt.mag=false;
const pop=document.createElement('div');pop.id='magPop';
const hide=()=>{pop.style.display='none'};

function textOf(t){
  if(!t||!t.closest||t.closest('#magPop'))return'';
  const field=t.closest('select,input:not([type=checkbox]),textarea');
  if(field)return field.tagName==='SELECT'?(field.selectedOptions[0]||{}).text||'':field.value||field.placeholder||'';
  const block=t.closest('p,li,h1,h2,h3,h4,td,button,label,a,small,summary');
  const own=[...t.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  const el=block||(own?t:null);
  if(!el)return'';
  const s=(el.innerText||'').trim();
  return /[\p{L}\p{N}]/u.test(s)?s:'';
}
function show(e){
  if(!opt.mag)return hide();
  const s=textOf(e.target);if(!s)return hide();
  (e.target.closest('dialog')||document.body).append(pop);
  pop.textContent=s;
  pop.style.fontSize=(s.length<200?38:s.length<500?31:25)+'px';
  pop.style.display='block';
  place(e);
}
function place(e){
  if(pop.style.display==='none')return;
  const w=pop.offsetWidth,h=pop.offsetHeight;
  const x=Math.max(8,Math.min(e.clientX-w/2,innerWidth-w-8));
  let y=e.clientY-h-24;
  if(y<8)y=Math.min(e.clientY+30,innerHeight-h-8);
  pop.style.left=x+'px';pop.style.top=Math.max(8,y)+'px';
}
document.addEventListener('pointerover',show);
document.addEventListener('pointermove',place);
document.addEventListener('scroll',hide,true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
document.documentElement.addEventListener('pointerleave',hide);

function arrange(){
  const panel=M.querySelector('#settingsPanel');if(!panel)return;
  const labels=[...M.querySelectorAll('label')];
  const rev=labels.find(l=>l.textContent.trim()==='Reversed cards');
  if(rev&&!M.querySelector('#magBox')){
    const l=document.createElement('label');
    l.innerHTML='<input type="checkbox" id="magBox"> Magnifier';
    const box=l.firstChild;box.checked=!!opt.mag;
    box.onchange=()=>{opt.mag=box.checked;if(!opt.mag)hide();
      try{localStorage.setItem('mmfy_opt',JSON.stringify(opt))}catch(e){}};
    rev.after(' ',l);
  }
  const voice=M.querySelector('#voicePick');
  if(voice&&!panel.contains(voice)){
    const wrap=voice.parentElement,note=wrap.querySelector('p:last-of-type');
    if(note)note.textContent='Best voices are marked Natural. Turn on Spoken voice to hear readings.';
    panel.querySelector('h2').after(wrap);
  }
  const shop=M.querySelector('#shopPill');
  if(shop&&!M.querySelector('#topBar')){
    const all=[...M.querySelectorAll('button')];
    const how=all.find(b=>/How to Play$/i.test(b.textContent.trim()));
    const set=all.find(b=>/Settings$/.test(b.textContent.trim()));
    if(!set)return;
    const bar=document.createElement('div');bar.id='topBar';
    if(how)bar.append(how);
    bar.append(set);
    shop.parentElement.after(bar);bar.after(panel);
    panel.style.display='none';
  }
  const bar=M.querySelector('#topBar');
  if(bar&&!M.querySelector('#togRow')){
    const row=document.createElement('div');row.id='togRow';
    const all=[...M.querySelectorAll('label')];
    ['Reversed cards','Magnifier','Sounds','Spoken voice'].forEach(n=>{
      const l=all.find(x=>x.textContent.trim()===n);if(l)row.append(l)});
    bar.after(row);
  }
  const foot=M.querySelector('footer');
  if(foot&&foot.firstChild){
    const link=foot.querySelector('button'),box=foot.querySelector('#credits');
    const end=[...document.querySelectorAll('#seo p')].find(p=>/For entertainment and reflection/.test(p.textContent));
    if(end&&link&&box){
      if(!document.getElementById('creditsLink')){
        link.id='creditsLink';end.append(' ',link);document.body.append(box);
      }
      foot.replaceChildren();foot.style.display='none';
    }
  }
}
const before=home;
home=()=>{hide();before();arrange()};
new MutationObserver(arrange).observe(M,{childList:true,subtree:true});
arrange();
})();

