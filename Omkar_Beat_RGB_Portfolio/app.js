const IMG="assets/portfolio.png";
const CONTACT={phone:'7498772039',email:'omkarchavanyt@gmail.com',linkedin:'https://www.linkedin.com/in/omkar-chavan-8811a1341',github:''}; // add your GitHub link here
const crow=()=>[['PHONE','+91 '+CONTACT.phone.replace(/(\d{5})(\d{5})/,'$1 $2'),'tel:+91'+CONTACT.phone],['EMAIL',CONTACT.email,'mailto:'+CONTACT.email],['LINKEDIN',CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/,''),CONTACT.linkedin],['GITHUB',CONTACT.github?CONTACT.github.replace(/^https?:\/\/(www\.)?/,''):'add your link in app.js',CONTACT.github]];
const cv=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.48;renderer.physicallyCorrectLights=false;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05050a);
const camera=new THREE.PerspectiveCamera(35,1,.1,100);

// ---------- helpers
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.8,metalness:0,envMapIntensity:.7},o));
let RR=.04;
function sm(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,m=new Map(),key=i=>Math.round(p.getX(i)*1e4)+','+Math.round(p.getY(i)*1e4)+','+Math.round(p.getZ(i)*1e4);for(let i=0;i<p.count;i++){const k=key(i),a=m.get(k)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);m.set(k,a)}for(let i=0;i<p.count;i++){const a=m.get(key(i)),l=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
const lt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createLinearGradient(0,128,0,0);gr.addColorStop(0,'#1d4a2c');gr.addColorStop(1,'#3f8a4a');g.fillStyle=gr;g.fillRect(0,0,128,128);g.strokeStyle='rgba(170,220,150,.55)';g.lineWidth=2;g.beginPath();g.moveTo(64,128);g.lineTo(64,6);for(let i=0;i<7;i++){const y=118-i*16;g.moveTo(64,y);g.lineTo(18,y-26);g.moveTo(64,y);g.lineTo(110,y-26)}g.stroke();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.repeat.set(1/.6,1/.6);t.offset.set(.5,0);return t})();
const lf=new THREE.Shape();lf.moveTo(0,0);lf.bezierCurveTo(.28,.05,.32,.38,0,.6);lf.bezierCurveTo(-.32,.38,-.28,.05,0,0);
const LG=new THREE.ShapeGeometry(lf,10),LM=new THREE.MeshStandardMaterial({map:lt,side:THREE.DoubleSide,roughness:.55,envMapIntensity:.6});
function RB(w,h,d){const r=Math.min(RR,Math.min(w,h,d)/2.6),x=(w-2*r)/2,y=(h-2*r)/2,dp=Math.max(d-2*r,.001);const s=new THREE.Shape();s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:dp,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:5,curveSegments:1});g.translate(0,0,-dp/2);return sm(g)}
const nz=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=110+Math.random()*90;d.data[i+3]=255}g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,6);return t})();
const FAB={bumpMap:nz,bumpScale:.008,roughness:1};
const bl=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(0,0,0,.7)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const ao=(x,z,w,d,o=1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:bl,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.004,z);scene.add(m)};
function add(g,m,x,y,z,p,sh=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;(p||scene).add(o);return o}
const B=(w,h,d,c,x,y,z,p,o)=>add(RB(w,h,d),M(c,o),x,y,z,p);
const rgbTargets=[];
function rgbTrack(obj,kind){rgbTargets.push({obj,kind,base:kind==='light'?obj.color.clone():obj.material.color.clone(),level:kind==='light'?obj.intensity:kind==='halo'?obj.material.opacity:1});return obj}
const glow=(w,h,d,c,x,y,z)=>{const o=add(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false}),x,y,z,null,false);return ((c>>16)&255)>200&&((c>>8)&255)<100?rgbTrack(o,'mesh'):o};
function wood(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
for(let i=0;i<16;i++){g.fillStyle=`hsl(${26+Math.random()*4},${46+Math.random()*10}%,${38+Math.random()*12}%)`;g.fillRect(0,i*32,512,32);for(let k=0;k<40;k++){g.fillStyle=`rgba(60,30,10,${Math.random()*.12})`;g.fillRect(Math.random()*512,i*32+Math.random()*32,40+Math.random()*120,1)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,i*32,512,2);g.fillRect(Math.random()*512,i*32,2,32)}
const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function label(lines){const c=document.createElement('canvas');c.width=1024;c.height=540;const g=c.getContext('2d');
g.fillStyle='#0c0c14';g.fillRect(0,0,1024,540);const gr=g.createLinearGradient(0,0,1024,540);gr.addColorStop(0,'#2a1050');gr.addColorStop(1,'#10223f');g.fillStyle=gr;g.fillRect(0,0,1024,540);
g.fillStyle='#fff';g.font='700 70px sans-serif';g.fillText(lines[0],70,260);g.fillStyle='#ff5a78';g.font='500 36px sans-serif';g.fillText(lines[1],72,320);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}

// ---------- lights
scene.add(new THREE.AmbientLight(lin(0x99939a),.2));
scene.add(new THREE.HemisphereLight(lin(0xffe8e5),lin(0x302030),.38));
const sun=new THREE.DirectionalLight(lin(0xffe8d5),1.15);sun.position.set(4,7,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:20});sun.shadow.bias=-.0006;sun.shadow.radius=4;scene.add(sun);
const L=(c,i,d,x,y,z,sh)=>{const l=new THREE.PointLight(lin(c),i,d,2);l.position.set(x,y,z);if(sh){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.002;l.shadow.radius=3}scene.add(l);if(((c>>16)&255)>200&&((c>>8)&255)<100)rgbTrack(l,'light')};
L(0xff303c,2.4,9,-2,2.4,-.3,0);L(0xff2a3d,2.8,9,1,2,-2.2,0);L(0xffa040,.9,4,-1.9,1.5,-.2);
{const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.background=lin(0x14101e);
const P=(c,k,w,h,x,y,z,ry,rx)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:lin(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry,0);es.add(m)};
P(0xff3d7a,3,6,3,0,2,-5,0);P(0xff2438,3,6,3,-5,2,0,Math.PI/2);P(0xffc890,4,6,6,0,5,0,0,Math.PI/2);P(0xffb070,1.5,5,3,5,2,3,Math.PI/2);
scene.environment=pm.fromScene(es,.03).texture}

// ---------- shell
const wt=wood();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;
const dark=M(0x14121a);
const fl=new THREE.Mesh(new THREE.BoxGeometry(6,.3,6),[dark,dark,new THREE.MeshStandardMaterial({map:wt,bumpMap:wt,bumpScale:.03,roughness:.36,metalness:.05}),dark,dark,dark]);fl.position.set(0,-.15,0);fl.receiveShadow=true;scene.add(fl);
add(new THREE.BoxGeometry(.2,3.2,6.2),M(0x29282d,{bumpMap:nz,bumpScale:.012,roughness:.95}),-3.1,1.6,-.1);add(new THREE.BoxGeometry(6.2,3.2,.2),M(0x30282b,{bumpMap:nz,bumpScale:.012,roughness:.95}),-.1,1.6,-3.1);
glow(2.6,.04,.04,0xff3d7a,1.0,2.55,-2.97);glow(.04,.04,3.4,0xff2438,-2.97,2.55,-.5);glow(.04,.04,2.4,0xff3d7a,-2.97,.08,1.6);
B(6,.14,.03,0x29282c,0,.07,-2.985);B(.03,.14,6,0x29282c,-2.985,.07,0);B(3.2,.03,2.2,0x29262a,.7,.02,.1,null,FAB);
function poster(z,y,t){B(.04,.62,1,0x15151a,-2.97,y,z);const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,.52),new THREE.MeshBasicMaterial({map:label(t),toneMapped:false}));p.position.set(-2.945,y,z);p.rotation.y=Math.PI/2;scene.add(p)}
poster(1.15,2,['LEVEL UP','Press start']);poster(-1.7,2.3,['OC.','Always building']);
ao(.3,1.9,3.8,1.9);ao(.7,.1,3.4,2.4,.6);ao(-2.4,-.6,1.7,3.9);ao(-1.5,-.2,1.1,1.1);ao(1,-2.65,3.5,1.1);ao(-2.6,2.3,1.5,2.1);ao(-2.4,-2.5,1.1,1.1);ao(-.6,-2.5,1.4,1.1);ao(-2.8,1.15,.8,.8);ao(0,-2.7,6,.9,.7);ao(-2.7,0,.9,6,.7);

// ---------- desk + monitor
B(1,.08,3.2,0x333237,-2.5,.9,-.6);B(.9,.85,.7,0x333237,-2.5,.42,.5);
for(let i=0;i<4;i++)B(.02,.03,.3,0xbbb,-2.04,.15+i*.2,.5);
B(.05,.86,.9,0x333237,-2.05,.43,-1.9);B(.05,.86,.9,0x333237,-2.95,.43,-1.9);
B(.44,.022,.36,0x74747c,-2.62,.951,-.2,null,{metalness:.9,roughness:.28});B(.05,.36,.16,0x74747c,-2.76,1.12,-.2,null,{metalness:.9,roughness:.28});

const screenMat=new THREE.MeshBasicMaterial({color:0x140a0c,toneMapped:false});
const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.9),screenMat);screen.position.set(-2.672,1.55,-.2);screen.rotation.y=Math.PI/2;scene.add(screen);
B(.36,.006,1.1,0x14141c,-2.2,.943,.05,null,FAB);
B(.16,.022,.46,0x101014,-2.2,.957,-.2,null,{metalness:.3,roughness:.4});
{const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.024,.012,.024),M(0xffffff,{roughness:.5}),70),d=new THREE.Object3D(),c=new THREE.Color();let n=0;
for(let r=0;r<5;r++)for(let k=0;k<14;k++){d.position.set(-2.2+(r-2)*.028,.974,-.2+(k-6.5)*.03);d.updateMatrix();im.setMatrixAt(n,d.matrix);c.set(r==0||k>11?0x24242c:0x15151a).convertSRGBToLinear();im.setColorAt(n,c);n++}
im.castShadow=true;scene.add(im)}
B(.024,.012,.15,0x1c1c24,-2.144,.976,-.2);glow(.004,.004,.46,0xff303c,-2.118,.96,-.2);glow(.004,.004,.46,0xff3d7a,-2.282,.96,-.2);
const ms=add(new THREE.SphereGeometry(.04,20,14),M(0x15151a,{roughness:.35}),-2.15,.966,.3);ms.scale.set(1.5,.5,.85);
add(new THREE.CylinderGeometry(.006,.006,.012,10),M(0xff3d7a),-2.19,.978,.3).rotation.x=Math.PI/2;
// laptop
{const g=new THREE.Group();g.position.set(-2.55,.94,-1.52);g.rotation.y=-.12;g.scale.setScalar(1.7);scene.add(g);const Al={metalness:.85,roughness:.35};
B(.24,.014,.34,0xb4b4be,0,.007,0,g,Al);B(.06,.002,.12,0x9a9aa6,.082,.015,0,g,Al);
const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.021,.006,.021),M(0x0c0c10),55),d=new THREE.Object3D();let n=0;
for(let r=0;r<5;r++)for(let k=0;k<11;k++){d.position.set(-.085+r*.026,.017,(k-5)*.027);d.updateMatrix();im.setMatrixAt(n++,d.matrix)}g.add(im);
const lid=new THREE.Group();lid.position.set(-.12,.014,0);lid.rotation.z=.35;g.add(lid);
B(.012,.21,.34,0xb4b4be,0,.105,0,lid,Al);
const bz=new THREE.Mesh(new THREE.PlaneGeometry(.33,.2),new THREE.MeshBasicMaterial({color:0x050507}));bz.position.set(.0065,.105,0);bz.rotation.y=Math.PI/2;lid.add(bz);
const cc=document.createElement('canvas');cc.width=2048;cc.height=1152;const x=cc.getContext('2d'),gq=x.createLinearGradient(0,0,2048,1152);gq.addColorStop(0,'#1d0b11');gq.addColorStop(1,'#0b0b0d');x.fillStyle=gq;x.fillRect(0,0,2048,1152);
x.fillStyle='#fff';x.font='700 84px sans-serif';x.fillText('OC',96,160);x.fillStyle='#ff2a3d';x.fillText('.',96+x.measureText('OC').width,160);x.fillStyle='#fff';x.font='700 112px sans-serif';x.fillText('Get in touch',96,300);
crow().forEach((r,i)=>{const y=460+i*150;x.beginPath();if(x.roundRect)x.roundRect(80,y,1888,130,24);else x.rect(80,y,1888,130);x.fillStyle='#1a1216';x.fill();x.strokeStyle='#ff2a3d';x.lineWidth=3;x.stroke();x.fillStyle='#ff6a78';x.font='600 34px sans-serif';x.fillText(r[0],120,y+48);x.fillStyle='#fff';x.font='600 58px sans-serif';x.fillText(r[1],120,y+108)});
const ct=new THREE.CanvasTexture(cc);ct.encoding=THREE.sRGBEncoding;ct.anisotropy=renderer.capabilities.getMaxAnisotropy();
const sc=new THREE.Mesh(new THREE.PlaneGeometry(.31,.175),new THREE.MeshBasicMaterial({map:ct,toneMapped:false}));sc.position.set(.0068,.105,0);sc.rotation.y=Math.PI/2;lid.add(sc);window.lapScr=sc;
const pl=new THREE.PointLight(lin(0x7a8cff),.5,1.2);pl.position.set(.15,.15,0);g.add(pl)}


// ring light + mug
add(new THREE.TorusGeometry(.22,.025,10,36),new THREE.MeshBasicMaterial({color:0xffffff}),-2.75,2.25,-.9,null,false).rotation.y=Math.PI/2;
add(new THREE.CylinderGeometry(.015,.015,.8),M(0x222),-2.8,1.85,-.9);
add(new THREE.CylinderGeometry(.05,.05,.1,16),M(0xe8e0d8),-2.3,1,.25);

// ---------- chair
const ch=new THREE.Group();ch.position.set(-1.5,0,-.2);ch.rotation.y=.25;scene.add(ch);
const chRest={x:-1.5,z:-.2,r:.25},chAway={x:-1.5,z:-1.9,r:1.5};let chTo=chRest;
const LE={roughness:.45,bumpMap:nz,bumpScale:.012},CR={metalness:.9,roughness:.3};
B(.58,.09,.58,0x16161b,0,.52,0,ch,LE);B(.5,.07,.12,0x1d1d24,-.02,.58,.27,ch,LE);B(.5,.07,.12,0x1d1d24,-.02,.58,-.27,ch,LE);
B(.5,.012,.012,0xe8e8ee,-.02,.55,.33,ch);B(.5,.012,.012,0xe8e8ee,-.02,.55,-.33,ch);B(.22,.05,.3,0x222228,0,.44,0,ch,CR);
add(new THREE.CylinderGeometry(.03,.03,.36,14),M(0xaaaaaa,CR),0,.25,0,ch);add(new THREE.CylinderGeometry(.05,.045,.16,16),M(0x15151a),0,.36,0,ch);add(new THREE.CylinderGeometry(.07,.08,.06,18),M(0x1b1b20),0,.1,0,ch);
for(let i=0;i<5;i++){const a=i*1.2566,lg=B(.34,.035,.055,0x1b1b20,Math.cos(a)*.17,.09,Math.sin(a)*.17,ch);lg.rotation.y=-a;const cx=Math.cos(a)*.31,cz=Math.sin(a)*.31;B(.03,.05,.03,0x222222,cx,.06,cz,ch);add(new THREE.SphereGeometry(.032,12,10),M(0x0c0c0e,{roughness:.4}),cx,.032,cz,ch)}
const bk=new THREE.Group();bk.position.set(.27,.58,0);bk.rotation.z=-.14;ch.add(bk);
B(.09,.7,.46,0x16161b,0,.38,0,bk,LE);B(.12,.55,.1,0x1d1d24,-.02,.4,.27,bk,LE);B(.12,.55,.1,0x1d1d24,-.02,.4,-.27,bk,LE);B(.1,.25,.34,0x16161b,0,.82,0,bk,LE);
B(.092,.5,.03,0xe8e8ee,-.002,.38,0,bk);B(.09,.2,.3,0xe8e8ee,-.05,1.02,0,bk,LE);B(.07,.16,.32,0x22222a,-.07,.22,0,bk,LE);
for(const s of[1,-1]){B(.05,.22,.05,0x15151a,0,.67,s*.34,ch,CR);B(.3,.045,.08,0x1a1a20,-.02,.8,s*.34,ch,LE)}



// ---------- sofa + table
const sf=new THREE.Group();sf.position.set(.3,0,1.9);scene.add(sf);
RR=.1;B(2.8,.4,1,0x3c3a46,0,.3,0,sf,FAB);B(2.8,.75,.25,0x3c3a46,0,.8,.45,sf,FAB);B(.25,.65,1,0x34323d,-1.4,.5,0,sf);B(.25,.65,1,0x34323d,1.4,.5,0,sf);B(2.2,.12,.8,0x4a4856,0,.55,-.05,sf,FAB);B(.7,.24,.2,0x55536a,-.8,.72,.3,sf,FAB);B(.7,.24,.2,0x55536a,.7,.72,.3,sf,FAB);RR=.04;
B(1.5,.3,.8,0x403438,.6,.2,-.2);B(1.6,.08,.9,0x333237,.6,.4,-.2);B(.12,.04,.2,0x1a1a20,.4,.46,-.2);
// ---------- TV wall
B(2.6,.3,.5,0x403438,1,.3,-2.7);B(2.8,.04,.55,0x333237,1,.47,-2.7);B(1.2,.08,.1,0x111,1,.53,-2.55);
B(2.4,1.3,.06,0x0a0a0d,1,1.65,-2.94);
const PJ=[['Sikkim Monasteries','Discovering monasteries of Northeast India, with a focus on Sikkim and its cultural heritage.','Project presentation'],['HOMIE','Hangout app for gaming friends: group chat, voice and video calls, screen sharing and synced music.','Firebase · WebRTC · Netlify'],['Pandhare Workshop','Website for a mortar and pipeline service workshop: catalogue, service jobs and WhatsApp invoices.','Firebase · Netlify · JavaScript']];
const tc=document.createElement('canvas');tc.width=1024;tc.height=540;const tx=tc.getContext('2d'),tt=new THREE.CanvasTexture(tc);tt.encoding=THREE.sRGBEncoding;
function drawTV(i,p){const g=tx,e=1-Math.pow(1-p,3),pj=PJ[i];g.globalAlpha=1;g.fillStyle='#0b0b0f';g.fillRect(0,0,1024,540);const gr=g.createRadialGradient(820,120,20,820,120,520);gr.addColorStop(0,'rgba(255,42,61,.35)');gr.addColorStop(1,'rgba(255,42,61,0)');g.fillStyle=gr;g.fillRect(0,0,1024,540);
g.fillStyle='#ff2a3d';g.font='600 26px sans-serif';g.fillText('PROJECT 0'+(i+1)+' / '+String(PJ.length).padStart(2,'0'),70,90);
g.save();g.globalAlpha=e;g.translate((1-e)*70,0);g.fillStyle='#fff';g.font='700 74px sans-serif';g.fillText(pj[0],70,200);g.fillStyle='#cfc6c8';g.font='400 32px sans-serif';
let ln='',y=270;for(const w of pj[1].split(' ')){const t=ln+w+' ';if(g.measureText(t).width>860){g.fillText(ln,70,y);ln=w+' ';y+=44}else ln=t}g.fillText(ln,70,y);
g.fillStyle='#ff6a78';g.font='600 28px sans-serif';g.fillText(pj[2],70,440);g.restore();
for(let k=0;k<PJ.length;k++){g.fillStyle=k==i?'#ff2a3d':'#3a2a2e';g.fillRect(70+k*46,490,32,6)}}
let lastS=-1,lastP=-1;drawTV(0,1);
const tv=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.2),new THREE.MeshBasicMaterial({map:tt,toneMapped:false}));tv.position.set(1,1.65,-2.905);scene.add(tv);
// window + dog bed
B(1,1.9,.08,0xf4f4f4,-1.2,1.9,-2.96);B(.8,1.7,.02,0x04040c,-1.2,1.9,-2.915);B(.8,.04,.03,0xf4f4f4,-1.2,1.9,-2.9);B(.04,1.7,.03,0xf4f4f4,-1.2,1.9,-2.9);
B(.9,.12,.6,0xc9c4cc,-.6,.06,-2.5);

// ---------- plants
function plant(x,z,s){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
add(new THREE.CylinderGeometry(.22,.17,.4,16),M(0xd7d0c8),0,.2,0,g);
for(let i=0;i<16;i++){const a=i*2.4,h=.35+(i%8)*.11,q=.03;add(new THREE.CylinderGeometry(.007,.01,h,6),M(0x4a6b3a),Math.cos(a)*q,.4+h/2,Math.sin(a)*q,g);const l=new THREE.Mesh(LG,LM);l.position.set(Math.cos(a)*q,.4+h,Math.sin(a)*q);l.rotation.order='YXZ';l.rotation.set(-1.15+(i%3)*.25,-Math.PI/2-a,0);l.scale.setScalar(.8+Math.random()*.7);l.castShadow=true;g.add(l)}return g}
plant(-2.4,-2.5,1.5);plant(2.3,-2.6,.55).position.y=.49;

// ---------- bookshelf + plushies + guitar
B(.45,2.4,.05,0x383237,-2.75,1.2,1.6);B(.45,2.4,.05,0x383237,-2.75,1.2,3);B(.04,2.4,1.4,0x252428,-2.97,1.2,2.3);
const bc=[0x8a2a3a,0x2d4a7a,0xd8a23a,0x3a7a5c,0x682a32,0xe8e0d0];
for(let r=0;r<5;r++){B(.45,.04,1.4,0x383237,-2.75,.04+r*.58,2.3);if(r===2)continue;let z=1.68;while(z<2.9){const w=.05+Math.random()*.07;B(.3,.3+Math.random()*.15,w,bc[Math.floor(Math.random()*6)],-2.8,.22+r*.58,z+w/2);z+=w+.012}}
const projectBooks=[];
for(let i=0;i<3;i++){
 const z=1.88+i*.42,y=1.46;
 const book=B(.30,.43,.36,[0x702333,0x293e65,0x8a522b][i],-2.76,y,z);
 const c=document.createElement('canvas');c.width=384;c.height=460;const g=c.getContext('2d');g.fillStyle=['#581e2a','#172a48','#603519'][i];g.fillRect(0,0,384,460);g.strokeStyle='#ffb5aa';g.lineWidth=5;g.strokeRect(12,12,360,436);g.fillStyle='#ffb5aa';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('PROJECT 0'+(i+1),192,65);g.fillStyle='white';g.font='bold 43px sans-serif';const lines=[['SIKKIM','MONASTERIES'],['HOMIE'],['PANDHARE','WORKSHOP']][i];lines.forEach((v,j)=>g.fillText(v,192,190+j*55,350));g.font='26px sans-serif';g.fillText('CLICK TO EXPLORE',192,390);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const face=add(new THREE.PlaneGeometry(.35,.42),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),-2.605,y,z,null,false);face.rotation.y=Math.PI/2;face.userData={s:'projectBook',n:PJ[i][0],i};projectBooks.push(face);
}
const pc=[0xff4a6a,0xffb02e,0x39c07a,0x4a7aff,0xa55aff,0xff7a3a];
for(let i=0;i<6;i++)add(new THREE.SphereGeometry(.17,14,10),M(pc[i]),-2.8,2.55,1.8+i*.2);
// Detailed acoustic guitar, facing into the room, on a floor stand.
const gt=new THREE.Group();gt.position.set(-2.72,.13,1.12);gt.rotation.y=Math.PI/2;gt.rotation.x=-.09;scene.add(gt);
const gs=new THREE.Shape();gs.moveTo(0,.03);gs.bezierCurveTo(-.32,.03,-.35,.27,-.22,.39);gs.bezierCurveTo(-.10,.50,-.27,.55,-.23,.70);gs.bezierCurveTo(-.19,.85,.19,.85,.23,.70);gs.bezierCurveTo(.27,.55,.10,.50,.22,.39);gs.bezierCurveTo(.35,.27,.32,.03,0,.03);
const body=new THREE.ExtrudeGeometry(gs,{depth:.10,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:24});
add(body,M(0x713b20,{roughness:.35}),0,0,0,gt);
const face=new THREE.ShapeGeometry(gs,32);add(face,M(0xd99a51,{roughness:.38,map:wood()}),0,0,.113,gt);
const outline=gs.getPoints(90).map(v=>new THREE.Vector3(v.x,v.y,.116));gt.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(outline),new THREE.LineBasicMaterial({color:0xf0c58a})));
add(new THREE.CircleGeometry(.087,48),M(0x100b09),0,.57,.116,gt);
for(const r of [.092,.103])add(new THREE.TorusGeometry(r,.004,8,48),M(0x55321d),0,.57,.119,gt);
B(.105,.63,.065,0x60361f,0,1.03,.035,gt);B(.09,.68,.025,0x302019,0,1.01,.11,gt);B(.145,.21,.055,0x754222,0,1.44,.045,gt);
B(.22,.055,.025,0x302019,0,.26,.13,gt);B(.17,.009,.008,0xe8d9b8,0,.28,.149,gt);
for(let i=0;i<18;i++){const y=1.32-.66*(1-Math.pow(2,-i/12));B(.093,.005,.006,0xb9b5a8,0,y,.128,gt)}
for(let i=0;i<6;i++){const x=(i-2.5)*.013;const pts=[new THREE.Vector3(x,.26,.151),new THREE.Vector3(x*.7,1.32,.139),new THREE.Vector3((i<3?-1:1)*.052,1.39+(i%3)*.055,.08)];gt.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xd5c7a7})));B(.045,.024,.035,0xb9b9b9,(i<3?-1:1)*.085,1.39+(i%3)*.055,.045,gt,{metalness:.8,roughness:.25});}
for(const x of [-.19,.19]){B(.055,.055,.35,0x222226,x,.025,.05,gt);B(.045,.16,.045,0x222226,x,.10,.13,gt)}

// Architectural finishing and furniture details
for(let i=0;i<12;i++){B(.012,.012,5.8,0x352820,-2.75+i*.5,.008,0);}
for(const x of [-.95,.95]){for(const z of [-.35,.35])B(.09,.13,.09,0x19191c,x,.065,z,sf,{metalness:.5,roughness:.35});}
for(const x of [-.74,0,.74]){B(.69,.13,.77,0x38343b,x,.59,-.06,sf,FAB);B(.69,.49,.19,0x3b373e,x,.89,.31,sf,FAB);}
for(const x of [-1.38,1.38])B(.018,.018,.85,0x792a32,x,.83,0,sf);
for(const x of [-.05,1.25])for(const z of [-.55,.15])B(.055,.34,.055,0x1d1c20,x,.19,z,null,{metalness:.6,roughness:.4});
// TV console cabinet doors and handles
for(let i=0;i<3;i++){const x=.18+i*.82;B(.78,.25,.025,0x353136,x,.31,-2.435);B(.15,.018,.025,0x777177,x,.36,-2.413,null,{metalness:.75,roughness:.3});}
// Window trim and subtle glass reflections
B(.85,1.75,.008,0x252c39,-1.2,1.9,-2.88,null,{metalness:.35,roughness:.18,transparent:true,opacity:.22});
// Premium room details: acoustic slats, glass PC, RGB fans, desk accessories.
const metal={metalness:.65,roughness:.32};
for(let i=0;i<36;i++) B(.055,2.9,.045,0x353037,-2.96,1.55,-2.85+i*.16);
for(let i=0;i<17;i++) B(.065,2.85,.055,0x332d31,2.93-i*.11,1.55,-2.96);
for(let i=0;i<3;i++){glow(.025,.025,1.0,0xff2035,-2.92,2.72+i*.10,-.65);}
L(0xff2435,1.5,3,-2.75,1.8,-.2,0);L(0xffe8d8,1.1,5,1.4,3.0,1.0,0);
// PC case on desk, transparent side facing the room
const pcCase=new THREE.Group();pcCase.position.set(-2.57,.94,-1.98);scene.add(pcCase);
B(.42,.055,.34,0x17171b,0,.027,0,pcCase,metal);B(.42,.045,.34,0x17171b,0,.59,0,pcCase,metal);
B(.035,.56,.34,0x18181b,-.20,.31,0,pcCase,metal);B(.42,.56,.035,0x18181b,0,.31,-.16,pcCase,metal);
B(.36,.42,.025,0x24262b,0,.30,-.125,pcCase);B(.27,.065,.18,0x303035,0,.19,0,pcCase,metal);
for(let i=0;i<3;i++){const y=.13+i*.17;const fan=add(new THREE.TorusGeometry(.065,.008,10,32),new THREE.MeshBasicMaterial({color:0xff2638,toneMapped:false}),0,y,.165,pcCase,false);rgbTrack(fan,'mesh');add(new THREE.CylinderGeometry(.025,.025,.012,16),M(0x202024),0,y,.16,pcCase).rotation.x=Math.PI/2;for(let j=0;j<7;j++){const a=j*6.283/7;const blade=B(.025,.055,.008,0x424047,Math.sin(a)*.036,y+Math.cos(a)*.036,.158,pcCase);blade.rotation.z=-a+.5}}
const glass=new THREE.Mesh(new THREE.PlaneGeometry(.32,.53),new THREE.MeshPhysicalMaterial({color:0x9ca1b2,transparent:true,opacity:.15,roughness:.12,metalness:.1,side:THREE.DoubleSide,depthWrite:false}));glass.rotation.y=Math.PI/2;glass.position.set(.21,.31,0);pcCase.add(glass);
for(const z of [-.15,.15]) B(.025,.56,.025,0x18181b,.20,.31,z,pcCase,metal);
const speakerRings=[];
// speakers and headset
for(const z of [-1.12,.72]){B(.16,.25,.15,0x1a191d,-2.58,1.07,z,null,metal);for(const y of [1.02,1.13]){const cone=add(new THREE.CylinderGeometry(.045,.055,.012,24),M(0x45434a,{roughness:.5}),-2.49,y,z);cone.rotation.z=Math.PI/2;const ring=add(new THREE.TorusGeometry(.052,.004,8,32),new THREE.MeshBasicMaterial({color:0x431018,toneMapped:false}),-2.48,y,z,null,false);ring.rotation.y=Math.PI/2;speakerRings.push(ring);rgbTrack(ring,'mesh');}}
const headset=new THREE.Group();headset.position.set(-2.38,1.12,.88);scene.add(headset);const band=add(new THREE.TorusGeometry(.10,.012,10,32,Math.PI),M(0x27272b),0,.08,0,headset);band.rotation.y=Math.PI/2;for(const z of [-.10,.10]) B(.07,.10,.045,0x242429,0,.035,z,headset,{roughness:.8});
// warm white task light and under-desk LED
 glow(.025,.025,2.9,0xff2638,-2.88,.86,-.6);L(0xff2335,.8,2.5,-2.6,.55,-.6,0);

const hot=[];function hs(w,h,d,x,y,z,s,n){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);m.userData={s,n};scene.add(m);hot.push(m)}
hs(.6,1.3,.9,-2.8,.9,1.15,'skills','Skills');hot.push(...projectBooks);hs(.75,.6,.75,-2.55,1.1,-1.52,'contact','Contact');hs(2.4,1.3,.3,1,1.65,-2.8,'projects','Projects on TV');
hs(.45,.65,.4,-2.57,1.25,-1.98,'about','About me');
for(const z of [-1.12,.72])hs(.18,.26,.16,-2.49,1.07,z,'music','Play / pause music');
screen.userData={n:'Portfolio'};
new THREE.TextureLoader().load(IMG,t=>{t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.encoding=THREE.sRGBEncoding;monImg=t.image;drawMon();document.getElementById('ph').style.backgroundImage='url('+IMG+')'});

// ---------- orbit (custom, touch friendly)
const home={t:new THREE.Vector3(0,1,0),th:Math.PI/4,ph:1.07,d:15};
const goal={t:home.t.clone(),th:home.th,ph:home.ph,d:home.d},cur={t:home.t.clone(),th:home.th,ph:home.ph,d:home.d};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ptr=new Map();let moved=0,t0=0,pd=0,focused=false;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;t0=performance.now();if(ptr.size==2){const[a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{
 if(!ptr.has(e.pointerId)){hover(e);return}
 const p=ptr.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);
 if(ptr.size==1){goal.th-=dx*.006;goal.ph=clamp(goal.ph-dy*.006,.25,1.55)}
 ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size==2){const[a,b]=[...ptr.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);goal.d=clamp(goal.d*pd/n,.45,24);pd=n}});
const up=e=>{if(ptr.has(e.pointerId)&&ptr.size==1&&moved<6&&performance.now()-t0<450)click(e);ptr.delete(e.pointerId)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>ptr.delete(e.pointerId));
cv.addEventListener('wheel',e=>{e.preventDefault();goal.d=clamp(goal.d*(1+e.deltaY*.001),.45,24)},{passive:false});
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
function hit(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,camera);return ray.intersectObject(screen).length>0}
function pick(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,camera);const r=ray.intersectObjects(hot.concat(screen),false);return r.length?r[0].object:null}
const tip=document.getElementById('tip');
function hover(e){if(e.pointerType!=='mouse')return;const h=pick(e);cv.style.cursor=h?'pointer':'grab';tip.style.opacity=h?1:0;if(h){tip.textContent=h.userData.n;tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY+14+'px'}}
function openSec(s){const el=document.getElementById(s);ov.classList.add('on');ov.scrollTo({top:Math.max(0,el.offsetTop-56),behavior:'instant'})}
document.querySelectorAll('[data-s]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.s).scrollIntoView({behavior:'smooth'})});
function click(e){if(focused&&curSec==='contact'&&!monitorMode&&lapClick(e))return;const h=pick(e);if(!h)return;if(h===screen){monitorMode?monClick(e):focus()}else if(h.userData.s==='projectBook')showProject(h.userData.i);else if(h.userData.s==='music')toggleMusic();else fly(h.userData)}
const FLY={skills:[-2.8,.9,1.15,1.57,1.4,4],projects:[-2.75,1.3,2.3,1.57,1.4,5.2],contact:[-2.8,1.136,-1.55,1.45,1.22,.8],experience:[1,1.5,-2.9,0,1.45,5.5],about:[2.3,1,1.6,.8,1.35,4.2]};
function fly(u){monitorMode=false;focused=true;const f=u.n==='Projects on TV'?FLY.experience:FLY[u.s];goal.t.set(f[0],f[1],f[2]);goal.th=f[3];goal.ph=f[4];goal.d=u.s==='contact'?Math.max(.7,1.2/(innerWidth/innerHeight)):f[5];chTo=chRest;curSec=u.s;openBtn.textContent='Open '+u.n.toLowerCase();bar.classList.add('on');hintEl.style.opacity=0}
function focus(){monitorMode=true;focused=true;const a=innerWidth/innerHeight;goal.t.set(-2.67,1.55,-.2);goal.th=Math.PI/2;goal.ph=Math.PI/2;goal.d=Math.max(1.9,2.1/a);chTo=chAway;curSec='home';openBtn.textContent='Open portfolio';bar.classList.add('on');hintEl.style.opacity=0}
function back(){closeProject();monitorMode=false;chTo=chRest;focused=false;goal.t.copy(home.t);goal.th=home.th;goal.ph=home.ph;goal.d=home.d;bar.classList.remove('on');hintEl.style.opacity=1}
const bar=document.getElementById('bar'),hintEl=document.getElementById('hint'),ov=document.getElementById('ov');
document.getElementById('back').onclick=back;
const openBtn=document.getElementById('open');let curSec='home';openBtn.onclick=()=>openSec(curSec);
document.getElementById('close').onclick=()=>ov.classList.remove('on');
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!projectPanel.hidden){closeProject();return;}ov.classList.contains('on')?ov.classList.remove('on'):back()}});

const projectDetails=[{"overview": "A project presentation exploring the monasteries of Northeast India, with a special focus on Sikkim. It aims to highlight cultural heritage and encourage interest in monastery tourism.", "features": ["Regional focus on Sikkim and Northeast India", "Monastery discovery and cultural awareness", "Tourism-oriented presentation of heritage"], "purpose": "Help audiences learn about the region’s monasteries and their cultural significance.", "role": "Project presentation"}, {"overview": "HOMIE is a social hangout application for gaming friends, bringing communication and shared online activities into one place. Its dark-themed login and registration interface provides an entry point for users.", "features": ["Account login and registration", "Live group chat and online status", "Voice and video calls, plus screen sharing", "Synced YouTube music and file sharing"], "purpose": "Make it easier for friends to stay connected while gaming or spending time online.", "role": "Web application showcase"}, {"overview": "Pandhare Workshop is a business website for a mortar and pipeline service workshop. It brings product information, servicing and customer communication together with staff-facing shop management.", "features": ["Product catalogue and workshop service information", "Service job management", "Invoices shareable through WhatsApp", "Staff login for shop management"], "purpose": "Simplify access to workshop information and support day-to-day customer and service workflows.", "role": "Business website showcase"}];
const projectPanel=document.getElementById('projectPanel');
const projectImages=[[{src:'https://upload.wikimedia.org/wikipedia/commons/9/96/Rumtek_Monastery%2C_Sikkim.jpg',title:'Rumtek Monastery',credit:'Sujay25 · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Rumtek_Monastery,_Sikkim.jpg'},{src:'https://upload.wikimedia.org/wikipedia/commons/d/df/Pemayangtse_Monastery_Sikkim_India.jpg',title:'Pemayangtse Monastery',credit:'Prof Ranga Sai · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Pemayangtse_Monastery_Sikkim_India.jpg'}],[{src:'assets/homie.png',title:'HOMIE — login and registration'}],[{src:'assets/pandhare.jpg',title:'Pandhare Workshop — website'}]];
function renderGallery(i){const gallery=document.getElementById('projectGallery');gallery.replaceChildren();for(const item of projectImages[i]){const figure=document.createElement('figure');const link=document.createElement('a');link.href=item.src;link.target='_blank';link.rel='noopener';const img=document.createElement('img');img.src=item.src;img.alt=item.title;img.loading='lazy';img.onerror=()=>{img.hidden=true;link.textContent='Open photograph';if(item.source)link.href=item.source;};link.append(img);figure.append(link);const caption=document.createElement('figcaption');caption.textContent=item.title;figure.append(caption);if(item.source){const credit=document.createElement('a');credit.href=item.source;credit.target='_blank';credit.rel='noopener';credit.textContent=item.credit;caption.append(document.createElement('br'),credit);const license=document.createElement('a');license.href='https://creativecommons.org/licenses/by-sa/4.0/';license.target='_blank';license.rel='noopener';license.textContent=' · License';caption.append(license);}gallery.append(figure);}}
function closeProject(){projectPanel.hidden=true;}
function showProject(i){const p=PJ[i];monitorMode=false;document.getElementById('projectTitle').textContent=p[0];const detail=projectDetails[i];document.getElementById('projectDescription').textContent=detail.overview;document.getElementById('projectPurpose').textContent=detail.purpose;document.getElementById('projectRole').textContent=detail.role;const list=document.getElementById('projectFeatures');list.replaceChildren(...detail.features.map(feature=>{const li=document.createElement('li');li.textContent=feature;return li;}));document.getElementById('projectTech').textContent=p[2];renderGallery(i);projectPanel.hidden=false;document.getElementById('projectClose').focus();}
document.getElementById('projectClose').onclick=closeProject;
document.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>showProject(Number(b.dataset.project)));
const audio=document.getElementById('roomAudio'), musicBtn=document.getElementById('musicToggle'), live=document.getElementById('liveMonitor');let monitorMode=false;
audio.volume=.35;
let audioCtx, analyser, bins, bassAvg=.12, lastBeat=-1, hue=0, targetHue=0, pulse=0, mix=0;
const rgbColor=new THREE.Color(), rgbEnabled=document.getElementById('rgbEnabled');
async function toggleMusic(){if(audio.paused){try{if(!audioCtx){const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioCtx=new AC();analyser=audioCtx.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.55;bins=new Uint8Array(analyser.frequencyBinCount);audioCtx.createMediaElementSource(audio).connect(analyser);analyser.connect(audioCtx.destination)}}if(audioCtx&&audioCtx.state==='suspended')await audioCtx.resume();await audio.play()}catch(e){musicBtn.textContent='Retry music';console.warn(e)}}else audio.pause()}
function updateRGB(ts){const active=!!(analyser&&!audio.paused&&rgbEnabled.checked&&!still);mix+=(Number(active)-mix)*.08;let bass=0,mid=0;if(active){analyser.getByteFrequencyData(bins);const hz=audioCtx.sampleRate/analyser.fftSize;const band=(lo,hi)=>{let sum=0,n=0;for(let i=Math.max(1,Math.ceil(lo/hz));i<=Math.floor(hi/hz)&&i<bins.length;i++){sum+=bins[i];n++}return sum/Math.max(1,n)/255};bass=band(35,180);mid=band(180,2000);bassAvg+=.025*(bass-bassAvg);if(bass>.22&&bass>bassAvg*1.22&&ts-lastBeat>.28){lastBeat=ts;targetHue+=.13;pulse=1}targetHue+=.0006;hue+=(targetHue-hue)*.065}pulse*=.91;for(let i=0;i<rgbTargets.length;i++){const t=rgbTargets[i];rgbColor.setHSL(((hue+i*.035)%1+1)%1,.92,.42+.12*pulse);const c=t.kind==='light'?t.obj.color:t.obj.material.color;c.copy(t.base).lerp(rgbColor,mix);if(t.kind==='light')t.obj.intensity=t.level*(1+mix*(.35*bass+.45*pulse));if(t.kind==='halo')t.obj.material.opacity=t.level*(1+mix*(.25*mid+.45*pulse));}}

function musicState(){musicBtn.textContent=audio.paused?'▶ Play music':'Ⅱ Pause music';musicBtn.setAttribute('aria-pressed',String(!audio.paused))}audio.addEventListener('play',musicState);audio.addEventListener('pause',musicState);musicBtn.onclick=toggleMusic;document.getElementById('musicVolume').oninput=e=>audio.volume=Number(e.target.value);
function updateMonitor(){const m=updateMonitor.on?3:1,active=monitorMode&&cur.t.distanceTo(goal.t)<.04*m&&Math.abs(cur.th-goal.th)<.02*m&&Math.abs(cur.ph-goal.ph)<.02*m&&Math.abs(cur.d-goal.d)<.06*m;updateMonitor.on=active;live.classList.toggle('active',active);if(!active)return;const project=(y,z)=>{const p=new THREE.Vector3(-2.672,y,z).project(camera);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]};const a=project(2,-.2+.8),b=project(2,-.2-.8),c=project(1.1,-.2+.8);live.style.transform=`matrix(${(b[0]-a[0])/1920},${(b[1]-a[1])/1920},${(c[0]-a[0])/1080},${(c[1]-a[1])/1080},${a[0]},${a[1]})`;}
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(w/h<1)home.d=15/Math.min(1,w/h*1.05)}
addEventListener('resize',resize);resize();if(!focused)goal.d=home.d;

// ---- curved monitor + canvas display (clickable, with contact page)
const R_=2.6,bend=(g,tz)=>{g.translate(0,0,tz);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getZ(i),a=p.getX(i)/R_;p.setX(i,(R_-t)*Math.sin(a));p.setZ(i,R_-(R_-t)*Math.cos(a))}g.computeVertexNormals();return g};
screen.geometry.dispose();screen.geometry=bend(new THREE.PlaneGeometry(1.6,.9,64,1),0);
const slab=new THREE.Mesh(sm(bend(new THREE.BoxGeometry(1.7,.96,.05,64,12,1),-.03)),M(0x15151a,{roughness:.32,metalness:.65}));slab.position.copy(screen.position);slab.rotation.copy(screen.rotation);slab.castShadow=true;scene.add(slab);
const glare=()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d'),gg=q.createLinearGradient(0,0,256,128);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.38,'rgba(255,255,255,0)');gg.addColorStop(.46,'rgba(255,255,255,.10)');gg.addColorStop(.52,'rgba(255,255,255,0)');gg.addColorStop(.62,'rgba(255,255,255,.05)');gg.addColorStop(.68,'rgba(255,255,255,0)');q.fillStyle=gg;q.fillRect(0,0,256,128);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t};
const gl=new THREE.Mesh(bend(new THREE.PlaneGeometry(1.6,.9,64,1),.004),new THREE.MeshPhysicalMaterial({map:glare(),transparent:true,opacity:1,roughness:.04,envMapIntensity:1.6,depthWrite:false}));gl.position.copy(screen.position);gl.rotation.copy(screen.rotation);scene.add(gl);
B(.12,.34,.1,0x16161a,-2.77,1.5,-.2);
const mp=(xl,yl,tz)=>{const a=xl/R_;return[screen.position.x+(R_-(R_-tz)*Math.cos(a)),screen.position.y+yl,screen.position.z-(R_-tz)*Math.sin(a)]};
B(.004,.012,.12,0xc4c4cc,...mp(0,-.472,.003),null,{metalness:.9,roughness:.25});glow(.006,.006,.006,0x3cff6a,...mp(.72,-.472,.004));
const F='"Sora",system-ui,sans-serif',K=1920/1672,mc=document.createElement('canvas');mc.width=1920;mc.height=1080;
const mg=mc.getContext('2d'),mt=new THREE.CanvasTexture(mc);mt.encoding=THREE.sRGBEncoding;mt.anisotropy=renderer.capabilities.getMaxAnisotropy();
screenMat.map=mt;screenMat.color.set(0xffffff);screenMat.needsUpdate=true;
let monImg=null,monPage='home',monHots=[],monHi=-1;
const NAV=[['home','Home',595,655],['about','About',708,766],['skills','Skills',822,871],['projects','Projects',929,1008],['experience','Experience',1066,1176],['contact','Contact',1235,1312]];
const PG={about:[['College','SKN Sinhgad Institute of Technology, Lonavala (SPPU)'],['Field','Computer Engineering student'],['Goal','Seeking technical internship opportunities.']],
skills:[['Development','Basic web development, Java and Python (learning)'],['Robotics','Robotics fundamentals.'],['Problem solving','Data structures and algorithms.']],
projects:[['Sikkim Monasteries','Project presentation on the monasteries of Northeast India, focused on Sikkim and its cultural heritage.'],['HOMIE','Hangout app for gaming friends: group chat, voice and video calls, screen sharing and synced music.','Firebase · WebRTC · Netlify'],['Pandhare Workshop','Website for a mortar and pipeline service workshop: catalogue, service jobs and WhatsApp invoices.','Firebase · Netlify · JavaScript']],
experience:[['Hackathon and leadership','Smart India Hackathon 2026 participant; student coordinator of college clubs. Java Basics certification; Python course pursuing.']]};
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function card(g,x,y,w,h){rr(g,x,y,w,h,24);g.fillStyle='#140f12';g.fill();g.strokeStyle='#4a2a31';g.lineWidth=2;g.stroke()}
function wrap(g,t,x,y,mw,lh){let l='';for(const w of t.split(' ')){const s=l+w+' ';if(g.measureText(s).width>mw&&l){g.fillText(l,x,y);l=w+' ';y+=lh}else l=s}g.fillText(l,x,y);return y+lh}
function buildHot(p){const h=[],n=(x,y,w,hh,a)=>h.push({x:x*K,y:y*K,w:w*K,h:hh*K,a});
if(p==='home'){n(700,18,75,40,'p:about');n(815,18,65,40,'p:skills');n(920,18,95,40,'p:projects');n(1058,18,127,40,'p:experience');n(1228,18,92,40,'p:contact');n(1361,17,167,44,'d:assets/resume.pdf');n(182,527,254,58,'p:projects');n(460,527,292,57,'d:assets/resume.pdf');for(const x of[175,424,672])n(x,640,224,138,'p:skills');n(1568,317,50,50,'u:'+CONTACT.linkedin);if(CONTACT.github)n(1568,389,50,50,'u:'+CONTACT.github);n(1568,461,50,50,'u:mailto:'+CONTACT.email)}
else{n(170,10,300,60,'p:home');for(const [id,,x1,x2] of NAV)n(x1-12,18,x2-x1+24,40,'p:'+id);n(1361,17,167,44,'d:assets/resume.pdf');
if(p==='contact')crow().forEach((r,i)=>{if(r[2])h.push({x:110+(i%2)*880,y:330+(i>>1)*230,w:830,h:200,a:'u:'+r[2]})})}return h}
function drawMon(){const g=mg;g.fillStyle='#0b0b0d';g.fillRect(0,0,1920,1080);
if(monPage==='home'){if(monImg)g.drawImage(monImg,0,0,1920,1080)}
else{const gr=g.createRadialGradient(1550,250,40,1550,250,1100);gr.addColorStop(0,'rgba(255,42,61,.22)');gr.addColorStop(1,'rgba(255,42,61,0)');g.fillStyle=gr;g.fillRect(0,0,1920,1080);
g.fillStyle='#fff';g.font='700 54px '+F;g.fillText('OC',176*K,56*K);g.fillStyle='#ff2a3d';g.fillText('.',176*K+g.measureText('OC').width,56*K);g.fillStyle='#fff';g.font='600 28px '+F;g.fillText('Omkar Chavan',303*K,48*K);
g.font='600 27px '+F;for(const [id,t,x1,x2] of NAV){g.fillStyle=id===monPage?'#ff2a3d':'#fff';g.fillText(t,x1*K,48*K);if(id===monPage)g.fillRect(x1*K,56*K,(x2-x1)*K,4)}
g.strokeStyle='#ff2a3d';g.lineWidth=3;rr(g,1361*K,17*K,167*K,44*K,10);g.stroke();g.fillStyle='#fff';g.fillText('Resume',1423*K,48*K);g.fillStyle='#2a1c20';g.fillRect(0,80*K,1920,2);
g.fillStyle='#fff';g.font='700 76px '+F;g.fillText(monPage[0].toUpperCase()+monPage.slice(1),110,250);
if(monPage==='contact')crow().forEach((r,i)=>{const x=110+(i%2)*880,y=330+(i>>1)*230;card(g,x,y,830,200);g.fillStyle='#ff6a78';g.font='600 26px '+F;g.fillText(r[0],x+36,y+62);g.fillStyle='#fff';g.font='600 40px '+F;g.fillText(r[1],x+36,y+132)});
else{const it=PG[monPage],w=it.length===1?1700:540;it.forEach((r,i)=>{const x=110+i*(w+30);card(g,x,330,w,460);g.fillStyle='#fff';g.font='700 40px '+F;g.fillText(r[0],x+36,410);g.fillStyle='#cfc6c8';g.font='400 30px '+F;const y=wrap(g,r[1],x+36,470,w-72,44);if(r[2]){g.fillStyle='#ff6a78';g.font='600 28px '+F;g.fillText(r[2],x+36,y+30)}})}}
const h=monHots[monHi];if(h){rr(g,h.x,h.y,h.w,h.h,14);g.fillStyle='rgba(255,42,61,.16)';g.fill();g.strokeStyle='#ff2a3d';g.lineWidth=3;g.stroke()}mt.needsUpdate=true}
function setPage(p){monPage=p;monHots=buildHot(p);monHi=-1;drawMon()}
function hotAt(uv){const x=uv.x*1920,y=(1-uv.y)*1080;return monHots.findIndex(h=>x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)}
function scrUV(e,m){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,camera);const r=ray.intersectObject(m);return r.length?r[0].uv:null}
function openURL(u){if(/^(tel|mailto)/.test(u))location.href=u;else window.open(u,'_blank','noopener')}
function act(a){const t=a[0],v=a.slice(2);if(t==='p')setPage(v);else if(t==='u')openURL(v);else{const l=document.createElement('a');l.href=v;l.download='';l.click()}}
function monClick(e){const uv=scrUV(e,screen);if(!uv)return;const i=hotAt(uv);if(i>=0)act(monHots[i].a)}
function lapClick(e){if(!window.lapScr)return false;const uv=scrUV(e,window.lapScr);if(!uv)return false;const r=crow()[Math.floor(((1-uv.y)*1152-455)/150)];if(r&&r[2]){openURL(r[2]);return true}return false}
cv.addEventListener('pointermove',e=>{if(!monitorMode)return;const uv=scrUV(e,screen),i=uv?hotAt(uv):-1;if(i!==monHi){monHi=i;drawMon()}});
setPage('home');

// ---- realism pass: glow halos, floating dust, desk cables
const hl=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const halos=[];const halo=(c,s,o,x,y,z)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:hl,color:lin(c),transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));sp.position.set(x,y,z);sp.scale.set(s,s,1);scene.add(sp);halos.push(sp);if(((c>>16)&255)>200&&((c>>8)&255)<100)rgbTrack(sp,'halo')};
halo(0xff2a3d,3.8,.2,1,1.65,-2.6);halo(0xff2a3d,2.8,.4,-2.9,1.55,-.2);halo(0xffe0d0,2.2,.14,-2.45,1.55,-.2);halo(0xff2638,1.2,.28,-2.4,1.2,-1.8);halo(0xff2638,1.6,.2,-2.7,.86,-.6);
for(const x of[-.1,.6,1.3,2])halo(0xff3d7a,1.3,.22,x,2.55,-2.85);
const cab=pts=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),24,.007,6),M(0x0d0d10,{roughness:.5}));m.castShadow=true;scene.add(m)};
cab([[-2.6,.955,-1.8],[-2.62,.946,-1.2],[-2.65,.946,-.5],[-2.7,.96,-.2]]);cab([[-2.28,.97,-.2],[-2.4,.946,-.3],[-2.6,.946,-.25],[-2.7,.946,-.2]]);cab([[-2.19,.96,.3],[-2.3,.946,.4],[-2.5,.946,.2],[-2.65,.946,0]]);
const dN=140,dp=new Float32Array(dN*3);for(let i=0;i<dN;i++){dp[i*3]=Math.random()*5.6-2.8;dp[i*3+1]=Math.random()*2.8+.2;dp[i*3+2]=Math.random()*5.6-2.8}
const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dustPts=new THREE.Points(dg,new THREE.PointsMaterial({map:hl,size:.06,color:0xffd8c8,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dustPts);
(function loop(){requestAnimationFrame(loop);const k=still?1:.065;
 ch.position.x+=(chTo.x-ch.position.x)*k;ch.position.z+=(chTo.z-ch.position.z)*k;ch.rotation.y+=(chTo.r-ch.rotation.y)*k;
 const ts=performance.now()/1000,si=Math.floor(ts/7)%PJ.length,ph=still?1:Math.min(1,(ts%7)/1.1);if(si!==lastS||ph!==lastP){drawTV(si,ph);tt.needsUpdate=true;lastS=si;lastP=ph}
 cur.t.lerp(goal.t,k);cur.th+=(goal.th-cur.th)*k;cur.ph+=(goal.ph-cur.ph)*k;cur.d+=(goal.d-cur.d)*k;
 camera.position.set(cur.t.x+cur.d*Math.sin(cur.ph)*Math.sin(cur.th),cur.t.y+cur.d*Math.cos(cur.ph),cur.t.z+cur.d*Math.sin(cur.ph)*Math.cos(cur.th));
 for(const s of halos)s.visible=!monitorMode;gl.visible=!monitorMode;dustPts.visible=!monitorMode;
 if(!monitorMode&&!focused){camera.position.x+=Math.sin(ts*.4)*.025;camera.position.y+=Math.sin(ts*.31)*.018}
 for(let i=0;i<dN;i++){dp[i*3+1]+=.0005+(i%5)*.0001;dp[i*3]+=Math.sin(ts*.3+i)*.0004;if(dp[i*3+1]>3)dp[i*3+1]=.2}dg.attributes.position.needsUpdate=true;
 camera.lookAt(cur.t);updateRGB(ts);renderer.render(scene,camera);updateMonitor();})();
