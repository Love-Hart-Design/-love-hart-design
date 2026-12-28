/* Version 2.0.1. Stage 1 (visual fix): 3D silver scene, home menu, pile table. Existing features unchanged. */
document.head.insertAdjacentHTML('beforeend',`<style>
#bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1}
#vig{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 75% 85% at 50% 48%,transparent 55%,#000c 100%)}
.dust{display:none}
h1{position:relative;text-shadow:0 2px 4px #000,0 0 16px #000,0 0 30px #000}
.mysign{margin:0;text-shadow:0 1px 4px #000}.mysign button{font-size:14px;padding:3px 12px;margin-left:6px}
.menu{max-width:460px;margin:18px auto 0;display:flex;flex-direction:column;gap:9px}
.menu button,.glass{background:linear-gradient(165deg,#3f2168c2,#1a0a30d9);color:#dfe3ee;border:1.5px solid #cdd3e6;backdrop-filter:blur(9px);box-shadow:inset 0 1px 0 #ffffff40,0 6px 18px #000a;margin:0;border-radius:16px}
.menu button{padding:8px 22px}
.menu .big{font-size:clamp(24px,3vw,30px);padding:18px;color:#fff;background:linear-gradient(165deg,#7a48b8e6,#371a62eb);border:2.5px solid #f1f3ff;box-shadow:inset 0 1px 0 #fff8,0 0 24px #b9b0ff66,0 8px 22px #000a}
.small{font-size:13px;margin:14px auto 0;max-width:500px}.small button{font-size:13px;padding:4px 14px;margin-bottom:6px}
.small label{margin:0 6px}
.menu~footer{font-size:11.5px;line-height:1.45;max-width:500px;margin:12px auto 0;text-shadow:0 1px 3px #000}
dialog{background:#1b0d30f2;color:#e9e7f2;border:1px solid #cfd4e2;border-radius:16px;max-width:440px}
.b{font-size:0!important;background:radial-gradient(circle,#321653,#14082a)!important}
.b::after{content:'';width:42%;aspect-ratio:1;border-radius:50%;box-shadow:inset -14px 6px 0 0 #dfe3ee;filter:drop-shadow(0 0 8px #cfd6ea)}
main.table{max-width:1700px;display:grid;grid-template-columns:auto minmax(280px,520px);justify-content:center;column-gap:24px;align-items:start}
main.table>h2,main.table>p{grid-column:1/-1;margin:0}
main.table .row{grid-column:1;display:grid;grid-template-columns:repeat(3,var(--cw));gap:10px;perspective:1400px;transform-style:preserve-3d;margin:8px 0}
main.table .row .slot{width:var(--cw);transform:rotateX(10deg)}
main.table .slot h3{font-size:clamp(12px,1.8vh,18px);margin:0 0 4px;white-space:nowrap}
main.table .card{filter:drop-shadow(0 14px 10px #000a)}
main.table .in{transition:none}
main.table #text{grid-column:2;max-height:calc(100vh - 170px);overflow:auto}
@media(max-width:900px){main.table{display:block}main.table .row{justify-content:center}main.table #text{max-height:none}}
</style>`);
const MOON=()=>`<dialog id="how"><h3>How to play</h3><p>Breathe, hold your question in mind, choose a mode, then tap each card to turn it over.</p><button onclick="this.closest('dialog').close()">Close</button></dialog>`;
const h0=home,s0=show,d0=deal,f0=flip;
show=h=>{M.className='';s0(h)};
home=()=>{h0();show(`<h1>Hart of the Stars</h1><p>Daily streak: ${streak()}</p><p class="mysign">${get('mmfy_sign',null)===null?'':`Your sign: ${sym(get('mmfy_sign'))} ${S[get('mmfy_sign')]} `}<button class="glass" onclick="signs()">${get('mmfy_sign',null)===null?'Pick your sign':'Change sign'}</button></p><div class="menu">
<button class="big" onclick="piles()">Pick a Crystal Pile</button><button onclick="ask()">Past / Present / Future</button><button onclick="deal('one')">Daily Message / Yes-No</button><button onclick="astro()">Daily Astrology</button><button onclick="compat()">Compatibility</button><button onclick="journal()">Journal</button></div>
<div class="small"><button class="glass" onclick="document.getElementById('how').showModal()">How to Play</button><br>${[['rev','Reversed cards'],['sfx','Sounds'],['voice','Spoken voice'],['amb','Ambient pad']].map(([k,n])=>`<label><input type="checkbox" ${opt[k]?'checked':''} onchange="opt.${k}=this.checked;setAmb()"> ${n}</label>`).join('')}</div>${MOON()}
<footer>${DISC}<br>Card data CC BY 4.0 TaroSchenker/tarot-card-data (Taro's Tarot, https://tarostarot.com/tarot-card-data). 1909 Rider-Waite-Smith images via arcanaland/reference-decks.<br>Astronomy Engine by Don Cross, MIT. Babylon.js, Apache 2.0. GSAP by Webflow.</footer>`)};
function fit(){const row=M.querySelector('.row');if(M.className!='table'||!row)return;
const r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--r')),top=row.getBoundingClientRect().top+scrollY;
const byH=(innerHeight-top-92)/2*r,byW=(innerWidth>900?innerWidth-380:innerWidth-50)/3;
M.style.setProperty('--cw',Math.max(80,Math.min(byH,byW,340))+'px')}
deal=(m,p)=>{d0(m,p);if(m=='pile'){M.className='table';fit()}};
addEventListener('resize',fit);
flip=i=>{if(R.cards[i].on)return;f0(i);if(M.className!='table')return;const c=document.getElementById('c'+i);
gsap.fromTo(c.querySelector('.in'),{rotationY:0},{rotationY:180,duration:.85,ease:'power2.inOut'});
gsap.fromTo(c,{y:0,scale:1},{y:-14,scale:1.05,duration:.42,yoyo:true,repeat:1,ease:'sine.out'})};
(function scene(){try{const B=BABYLON,cv=document.createElement('canvas');cv.id='bg';
const vig=document.createElement('div');vig.id='vig';document.body.prepend(vig);document.body.prepend(cv);
document.querySelectorAll('i.dust').forEach(e=>e.remove());
const en=new B.Engine(cv,true,{},true),sc=new B.Scene(en),BG=new B.Color3(.022,.008,.043);
sc.clearColor=new B.Color4(BG.r,BG.g,BG.b,1);sc.fogMode=B.Scene.FOGMODE_LINEAR;sc.fogStart=14;sc.fogEnd=25;sc.fogColor=BG;
const PITCH=.25,TAN=Math.tan(.4),CY=7,CZ=-12;
const cam=new B.FreeCamera('c',new B.Vector3(0,CY,CZ),sc);cam.rotation.x=PITCH;cam.fov=.8;
/* point that shows at screen position (u: -1 left..1 right, v: 0 top..1 bottom) at depth d */
const at=(u,v,d)=>{const up=d*TAN*(1-2*v),a=en.getRenderWidth()/en.getRenderHeight();
return new B.Vector3(u*d*TAN*a,CY-d*Math.sin(PITCH)+up*Math.cos(PITCH),CZ+d*Math.cos(PITCH)+up*Math.sin(PITCH))};
const px=(n,d)=>n/Math.max(1,innerHeight)*2*TAN*d,rnd=(a,b)=>a+Math.random()*(b-a),hex=h=>B.Color3.FromHexString(h);
/* lights: silver moonlight from back, violet fill from front */
const amb=new B.HemisphericLight('h',new B.Vector3(0,1,0),sc);amb.intensity=.28;amb.diffuse=hex('#8d84c4');amb.groundColor=hex('#140822');amb.specular=B.Color3.Black();
const moonL=new B.DirectionalLight('m',new B.Vector3(0,-.62,-.78),sc);moonL.position.set(0,14,16);moonL.diffuse=hex('#cfd8f5');moonL.specular=hex('#8890a8');moonL.intensity=1.5;
const fill=new B.DirectionalLight('f',new B.Vector3(0,-.45,.9),sc);fill.diffuse=hex('#8a4fe0');fill.specular=B.Color3.Black();fill.intensity=.55;
const sh=new B.ShadowGenerator(2048,moonL);sh.usePercentageCloserFiltering=true;sh.darkness=.25;
const tex=(name,w,h,draw)=>{const t=new B.DynamicTexture(name,{width:w,height:h},sc,true);draw(t.getContext(),w,h);t.update();return t};
const canvasURL=(n,draw)=>{const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);return c.toDataURL()};
const glow=(g,x,y,r,stops)=>{const q=g.createRadialGradient(x,y,0,x,y,r);stops.forEach(([p,c])=>q.addColorStop(p,c));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
/* flat velvet table */
const table=B.MeshBuilder.CreateGround('table',{width:80,height:22},sc);table.position.z=2;table.receiveShadows=true;
const velvet=new B.PBRMetallicRoughnessMaterial('v',sc);velvet.metallic=0;velvet.roughness=.95;
velvet.baseTexture=tex('vt',1024,1024,(g,w,h)=>{g.fillStyle='#35175a';g.fillRect(0,0,w,h);
const im=g.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const n=rnd(-11,11);d[i]+=n*.8;d[i+1]+=n*.5;d[i+2]+=n}g.putImageData(im,0,0);
for(let i=0;i<260;i++)glow(g,rnd(0,w),rnd(0,h),rnd(20,80),[[0,i%2?'#ffffff05':'#00000012'],[1,'#0000']])});
velvet.baseTexture.uScale=4;velvet.baseTexture.vScale=1.6;table.material=velvet;
/* moon with craters and halo */
const moon=B.MeshBuilder.CreateDisc('moon',{radius:.5,tessellation:96},sc);moon.rotation.x=PITCH;moon.applyFog=false;
const mm=new B.StandardMaterial('mm',sc);mm.disableLighting=true;mm.backFaceCulling=false;
mm.emissiveTexture=tex('mt',512,512,g=>{const q=g.createRadialGradient(190,170,20,256,256,300);q.addColorStop(0,'#a9afc6');q.addColorStop(.6,'#737993');q.addColorStop(1,'#3d4058');g.fillStyle=q;g.fillRect(0,0,512,512);
for(let i=0;i<14;i++)glow(g,rnd(90,420),rnd(90,420),rnd(35,90),[[0,'#2c2f4655'],[1,'#2c2f4600']]);
for(let i=0;i<90;i++){const x=rnd(30,482),y=rnd(30,482),r=i<8?rnd(18,34):rnd(3,13);glow(g,x,y,r,[[0,'#3a3e5866'],[.8,'#3a3e5844'],[1,'#3a3e5800']]);
g.lineWidth=Math.max(1,r*.13);g.strokeStyle='#dde2f266';g.beginPath();g.arc(x,y,r*.82,.1,2.5);g.stroke();g.strokeStyle='#1d1f3266';g.beginPath();g.arc(x,y,r*.82,3.3,5.6);g.stroke()}});
moon.material=mm;
let lit=.5;try{const noon=new Date();noon.setHours(12,0,0,0);const a=Astronomy.MoonPhase(noon);lit=Astronomy.Illumination('Moon',noon).phase_fraction;
const t=mm.emissiveTexture,g=t.getContext();g.save();g.translate(256,256);if(a<180)g.scale(-1,1);const dark=1-lit,w=1-2*dark,R=270;g.filter='blur(7px)';g.fillStyle='#0b0718e0';g.beginPath();g.arc(0,0,R,-Math.PI/2,Math.PI/2);g.ellipse(0,0,R*Math.abs(w),R,0,Math.PI/2,-Math.PI/2,w>0);g.fill();g.restore();t.update()}catch(e){console.warn('moon phase off',e)}
const sprites=(name,url,n,size,fog)=>{const m=new B.SpriteManager(name,url,n,size,sc);m.blendMode=B.Constants.ALPHA_ADD;m.disableDepthWrite=true;m.fogEnabled=fog;return m};
const haloM=sprites('halo',canvasURL(256,g=>glow(g,128,128,128,[[0,'#dfe5ff99'],[.35,'#c3caf055'],[.65,'#a99fe022'],[1,'#a99fe000']])),4,256,false);
const halo=new B.Sprite('halo',haloM);
/* 4-point star particle: soft core, thin cross, clear edges */
const star=canvasURL(128,g=>{g.globalCompositeOperation='lighter';glow(g,64,64,30,[[0,'#ffff'],[.2,'#eef1ffcc'],[.5,'#c9cfff33'],[1,'#c9cfff00']]);
for(const [sx,sy] of [[1,.07],[.07,1]]){g.save();g.translate(64,64);g.scale(sx,sy);glow(g,0,0,62,[[0,'#ffff'],[.35,'#e6e9ffaa'],[1,'#e6e9ff00']]);g.restore()}});
const starM=sprites('stars',star,180,128,false),dustM=sprites('dust',star,120,128,true);
const mk=(m,i)=>{const s=new B.Sprite('p'+i,m);return{s,a:rnd(.25,.95),w:rnd(.4,2.2),ph:rnd(0,6.3),dx:rnd(-1,1),dy:rnd(-1,1)}};
const stars=[...Array(180)].map((_,i)=>Object.assign(mk(starM,i),{u:rnd(-1.05,1.05),v:rnd(0,.54),d:rnd(27,55),n:i%9?rnd(4,11):rnd(13,20)}));
const dust=[...Array(120)].map((_,i)=>Object.assign(mk(dustM,i),{x:rnd(-1,1),y:rnd(.15,4.5),z:rnd(-3,10),size:rnd(.05,.19)}));
/* candles, crystals and contact shadows */
const std=(col,spec=.1,pow=32,glowAmt=0)=>{const m=new B.StandardMaterial('s',sc);m.diffuseColor=hex(col);m.specularColor=new B.Color3(spec,spec,spec*1.08);m.specularPower=pow;m.emissiveColor=hex(col).scale(glowAmt);return m};
const silver=std('#8d93a8',.9,48,.12),wax=std('#e6ddcf',.05,16,.42);
const blobMat=new B.StandardMaterial('bm',sc);blobMat.disableLighting=true;blobMat.emissiveColor=B.Color3.Black();blobMat.zOffset=-2;
blobMat.opacityTexture=tex('bt',128,128,g=>glow(g,64,64,64,[[0,'#000e'],[.45,'#000a'],[1,'#0000']]));
const blob=(parent,size)=>{const p=B.MeshBuilder.CreateGround('b',{width:size,height:size},sc);p.parent=parent;p.position.y=.012;p.material=blobMat};
const part=(o,parent,y,m)=>{o.parent=parent;o.position.y=y;o.material=m;o.receiveShadows=true;sh.addShadowCaster(o);return o};
const cyl=(o)=>B.MeshBuilder.CreateCylinder('c',o,sc);
const flameM=sprites('flame',canvasURL(128,g=>{g.save();g.translate(64,72);g.scale(.42,1);glow(g,0,0,55,[[0,'#fffffffa'],[.3,'#ffe9b8ee'],[.65,'#ffa85a77'],[1,'#ff8a4000']]);g.restore()}),2,128,false);
const warmM=sprites('warm',canvasURL(128,g=>glow(g,64,64,64,[[0,'#ffd9a877'],[.4,'#d9a0c033'],[1,'#b080ff00']])),2,128,false);
const candles=[-1,1].map(side=>{const n=new B.TransformNode('k',sc);blob(n,1.7);
part(cyl({diameter:.95,height:.08,tessellation:40}),n,.05,silver);
part(B.MeshBuilder.CreateTorus('r',{diameter:.95,thickness:.07,tessellation:40},sc),n,.1,silver);
part(cyl({diameterTop:.48,diameterBottom:.36,height:.2,tessellation:24}),n,.19,silver);
part(cyl({diameter:.3,height:.9,tessellation:24}),n,.73,wax);
part(cyl({diameter:.025,height:.1}),n,1.22,std('#1a1014'));
const f=new B.Sprite('f',flameM),w=new B.Sprite('w',warmM),l=new B.PointLight('p',B.Vector3.Zero(),sc);l.diffuse=hex('#ffc890');l.specular=B.Color3.Black();l.range=6;
return{side,n,f,w,l}});
const gem=(col)=>{const m=new B.PBRMetallicRoughnessMaterial('g',sc);m.baseColor=hex(col);m.metallic=.25;m.roughness=.22;m.alpha=.86;m.emissiveColor=hex(col).scale(.16);m.backFaceCulling=true;return m};
const crystals=[[-.86,-1.6,'#3d2268'],[-.69,-.4,'#2a3b4d'],[.69,-.4,'#70434f'],[.86,-1.6,'#1d1826']].map(([u,z,col])=>{const n=new B.TransformNode('x',sc),m=gem(col);blob(n,1.6);
[[0,0,.3,.72,0],[.26,-.12,.2,.42,-.3],[-.25,-.08,.18,.34,.34]].forEach(([x,dz,d,h,tilt])=>{const g=new B.TransformNode('t',sc);g.parent=n;g.position.set(x,0,dz);g.rotation.z=tilt;
const body=part(cyl({diameter:d,height:h,tessellation:6}),g,h/2-.02,m),tip=part(cyl({diameterTop:0,diameterBottom:d,height:d*.9,tessellation:6}),g,h+d*.45-.02,m);body.convertToFlatShadedMesh();tip.convertToFlatShadedMesh()});
return{u,z,n}});
/* place things for the window size */
const halfW=z=>(z-CZ)*TAN*en.getRenderWidth()/en.getRenderHeight();
function layout(){const k=Math.min(1,Math.max(.6,innerWidth/1100));
candles.forEach(c=>{c.n.position.set(c.side*halfW(5)*.6,0,5);c.n.scaling.setAll(k);const p=c.n.position;
c.f.position.set(p.x,1.45*k,p.z);c.w.position.set(p.x,1.45*k,p.z+.05);c.l.position.set(p.x,1.6*k,p.z-.2)});
crystals.forEach(c=>{c.n.position.set(c.u*halfW(c.z),0,c.z);c.n.scaling.setAll(k)});
const h=M.querySelector('h1,h2'),r=h&&h.getBoundingClientRect(),v=r?(r.top+scrollY+r.height/2)/innerHeight:.12,size=Math.min(170,innerHeight*.18,innerWidth*.34),d=26;
moon.position.copyFrom(at(0,v,d));moon.scaling.setAll(px(size,d));halo.color=new B.Color4(1,1,1,.3+.45*lit);halo.position.copyFrom(at(0,v,d+.5));halo.size=px(size*2.7,d+.5)}
let t=0,n=0;en.runRenderLoop(()=>{const dt=Math.min(.05,en.getDeltaTime()/1000);t+=dt;if(n++%20==0)layout();
const tw=p=>p.a*(.25+.75*Math.pow(.5+.5*Math.sin(t*p.w+p.ph),2));
stars.forEach(p=>{p.u+=p.dx*dt*.0015;p.v+=p.dy*dt*.0006;p.s.position.copyFrom(at(p.u,p.v,p.d));p.s.size=px(p.n,p.d);p.s.color.a=tw(p)});
dust.forEach(p=>{p.y+=dt*(.03+p.ph%1*.04);if(p.y>4.5)p.y=.15;p.s.position.set(p.x*halfW(p.z)+Math.sin(t*.15+p.ph)*.4,p.y,p.z);p.s.size=p.size;p.s.color.set(.82,.85,.95,tw(p)*.8*Math.min(1,p.y*2,(4.5-p.y)))});
candles.forEach((c,i)=>{const k=1+Math.sin(t*11+i*3)*.07+Math.sin(t*23+i)*.05,s=c.n.scaling.x;c.f.width=.42*s*(2-k);c.f.height=.62*s*k;c.w.size=1.9*s*k;c.l.intensity=5*k*s});
sc.render()});
addEventListener('resize',()=>{en.resize();layout()})}catch(e){console.warn('3D scene off',e)}})();
home();M.style.visibility='visible';
