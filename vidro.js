/* Tema Vidro: desenha o estádio ao fundo. Só trabalha quando o tema está escolhido e a página não está encaixada em outra. */
(()=>{let naTela=false;try{naTela=!!window.frameElement}catch(e){}if(naTela)return;
const DE=document.documentElement;let cv,fo,to,K="",tm;
function cena(){if(DE.dataset.theme!=="glass")return;
if(!cv){cv=document.createElement("canvas");cv.id="cena";fo=document.createElement("div");fo.id="fosco";to=document.createElement("div");to.id="tons";[cv,fo,to].forEach(e=>e.setAttribute("aria-hidden","true"));document.body.prepend(cv,fo,to);new ResizeObserver(()=>{const h=document.body.scrollHeight;to.style.setProperty("--th",(h/Math.max(1,Math.round(h/3200))).toFixed(1)+"px")}).observe(document.body)}
const PW=cv.clientWidth,PH=cv.clientHeight;if(!PW||!PH)return;
const z=PW>700?1.6:1,W=PW/z,H=PH/z,tp=document.querySelector(".topo"),O=tp?Math.max(0,tp.offsetHeight-55)/z:0,k=PW+"|"+PH;if(k===K)return;K=k;
const D=Math.min(2,window.devicePixelRatio||1);cv.width=PW*D;cv.height=PH*D;const c=cv.getContext("2d");c.scale(D*z,D*z);let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const lg=(y0,y1,st)=>{const g=c.createLinearGradient(0,y0,0,y1);st.forEach(([o,q])=>g.addColorStop(o,q));return g};
const halo=(x,y,r,st)=>{const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach(([o,q])=>g.addColorStop(o,q));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
c.fillStyle=lg(0,180+O,[[0,"#0a1122"],[.6,"#1a2b4d"],[1,"#3c5478"]]);c.fillRect(0,0,W,H);
for(let i=0;i<14;i++){c.fillStyle="rgba(150,175,215,.07)";c.beginPath();c.ellipse(R()*W,O+50+R()*90,60+R()*70,5+R()*9,0,0,7);c.fill()}
const curva=(y,q)=>x=>y-q*(1-Math.pow((x-W/2)/(W/2),2));
const faixa=(a,b,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,a(0));for(let x=0;x<=W;x+=6)c.lineTo(x,a(x));c.lineTo(W,a(W));for(let x=W;x>=0;x-=6)c.lineTo(x,b(x));c.closePath();c.fill()};
const gy=Math.round(Math.max(H*.6,O+330)),r0=curva(128+O,-22),t0=curva(144+O,-22),t1=curva(250+O,-20),f1=curva(262+O,-20),b2=curva(gy-26,-14),g0=curva(gy,-10);
faixa(r0,t0,"#0d1526");c.strokeStyle="#5d7197";c.lineWidth=.9;for(let x=0;x<=W;x+=14){c.beginPath();c.moveTo(x,r0(x));c.lineTo(x+7,t0(x+7));c.lineTo(x+14,r0(x+14));c.stroke()}
const roupa=["#2d3d5e","#3b4f75","#4d638c","#6d82a8","#1f2c47","#8d9dbb","#3b4f75","#2d3d5e","#a58f6a","#c9d2e2"];
const PS=[],gente=(a,b)=>{faixa(a,b,"#0c1425");for(let r=0;r<120;r++){let ok=false;for(let x=(r%2)*2.5;x<W;x+=5){const y=a(x)+5+r*6;if(y>b(x)-2)continue;ok=true;if(R()<.07)continue;const j=R()*1.5;c.fillStyle=roupa[Math.floor(R()*10)];c.fillRect(x-1.9,y+j,3.9,4);c.fillStyle=R()<.5?"#94765f":"#6b5446";PS.push([x,y+j]);c.beginPath();c.arc(x,y-1+j,1.45,0,7);c.fill()}if(!ok)break}};
gente(t0,t1);faixa(t1,f1,"#18243d");c.strokeStyle="rgba(255,222,160,.55)";c.lineWidth=1.4;c.beginPath();for(let x=0;x<=W;x+=6)c.lineTo(x,t1(x)+1);c.stroke();gente(f1,b2);
for(let i=-3;i<=3;i++){const x=W/2+i*W/6.2;c.strokeStyle="rgba(8,14,27,.75)";c.lineWidth=5;c.beginPath();c.moveTo(x,t0(x));c.lineTo(x+i*9,b2(x));c.stroke()}
for(let i=0;i<60*Math.max(1,W/500);i++)halo(R()*W,O+175+R()*Math.max(40,gy-O-210),2.5+R()*4,[[0,"rgba(255,246,222,.85)"],[1,"rgba(255,246,222,0)"]]);
faixa(b2,g0,"#0e1830");c.strokeStyle="rgba(160,190,235,.5)";c.lineWidth=1;c.beginPath();for(let x=0;x<=W;x+=6)c.lineTo(x,b2(x)+2);c.stroke();
c.save();c.beginPath();c.moveTo(0,g0(0));for(let x=0;x<=W;x+=6)c.lineTo(x,g0(x));c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle=lg(gy,Math.max(H,gy+1),[[0,"#3f6b52"],[.5,"#28503d"],[1,"#122b22"]]);c.fill();c.clip();
let y=gy;for(let i=0;y<H;i++){const h=14+i*7;if(i%2){c.fillStyle="rgba(210,235,215,.07)";c.fillRect(0,y,W,h)}y+=h}
halo(W/2,gy+40,W*.6,[[0,"rgba(255,238,195,.2)"],[1,"rgba(255,238,195,0)"]]);
c.strokeStyle="rgba(235,242,250,.6)";c.lineWidth=3;c.beginPath();c.moveTo(-20,H-46);c.lineTo(W+20,H-64);c.stroke();
for(let i=0;i<W*2.6;i++){const q=H-90+R()*92,x=R()*W;c.strokeStyle=R()<.4?"rgba(150,190,160,.4)":"rgba(8,28,20,.55)";c.lineWidth=1;c.beginPath();c.moveTo(x,q);c.lineTo(x+R()*4-2,q-4-R()*5);c.stroke()}c.restore();
[.09,.91].forEach(p=>{const x=p*W,y=98+O;c.strokeStyle="#141d31";c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x,152+O);c.stroke();
const g=c.createLinearGradient(0,y,0,gy+60);g.addColorStop(0,"rgba(255,240,205,.2)");g.addColorStop(1,"rgba(255,240,205,0)");c.fillStyle=g;c.beginPath();c.moveTo(x-18,y);c.lineTo(x+18,y);c.lineTo(W*(1-p)+130,gy+60);c.lineTo(W*(1-p)-110,gy+60);c.fill();
halo(x,y,105,[[0,"rgba(255,244,214,.85)"],[.22,"rgba(255,226,165,.32)"],[1,"rgba(255,220,150,0)"]]);
c.fillStyle="#fffaf0";for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.beginPath();c.arc(x-14+i*9.3,y-8+j*8.5,3.2,0,7);c.fill()}});
const bx=W*.5,by=H-34,br=20;c.fillStyle="rgba(0,0,0,.45)";c.beginPath();c.ellipse(bx,by+br,27,5,0,0,7);c.fill();
const bg=c.createRadialGradient(bx-6,by-9,2,bx,by,br);bg.addColorStop(0,"#fff");bg.addColorStop(.6,"#cfd6e3");bg.addColorStop(1,"#77839b");c.fillStyle=bg;c.beginPath();c.arc(bx,by,br,0,7);c.fill();c.save();c.clip();
const pen=(x,y,r,a)=>{c.fillStyle="#141b2c";c.beginPath();for(let i=0;i<5;i++)c.lineTo(x+r*Math.cos(a+i*1.2566),y+r*Math.sin(a+i*1.2566));c.fill()};
pen(bx,by,7,-1.57);for(let i=0;i<5;i++){const a=-1.57+i*1.2566;c.strokeStyle="#141b2c";c.lineWidth=1.2;c.beginPath();c.moveTo(bx+7*Math.cos(a),by+7*Math.sin(a));c.lineTo(bx+14*Math.cos(a),by+14*Math.sin(a));c.stroke();pen(bx+19*Math.cos(a),by+19*Math.sin(a),6.6,a+3.14)}c.restore();
c.globalCompositeOperation="saturation";c.globalAlpha=.72;c.fillStyle="hsl(0,0%,50%)";c.fillRect(0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation="source-over";
/* céu da noite: azul em cima, verde perto da arquibancada, luz quente nos refletores */
c.save();c.beginPath();c.moveTo(0,0);c.lineTo(W,0);for(let x=W;x>=0;x-=6)c.lineTo(x,r0(x));c.lineTo(0,r0(0));c.closePath();c.clip();
const yc=128+O;c.globalCompositeOperation="color";c.globalAlpha=.7;c.fillStyle=lg(0,yc,[[0,"#1c3fa8"],[.55,"#1f5fc4"],[1,"#129a86"]]);c.fillRect(0,0,W,yc+30);
c.globalCompositeOperation="screen";c.globalAlpha=1;c.fillStyle=lg(0,yc,[[0,"rgba(20,48,140,.3)"],[.5,"rgba(24,82,170,.24)"],[1,"rgba(20,150,120,.24)"]]);c.fillRect(0,0,W,yc+30);
[.09,.91].forEach(p=>halo(p*W,98+O,80,[[0,"rgba(255,214,130,.5)"],[.4,"rgba(255,196,110,.18)"],[1,"rgba(255,190,100,0)"]]));
c.globalCompositeOperation="source-over";c.fillStyle="#fff8ea";[.09,.91].forEach(p=>{for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.beginPath();c.arc(p*W-14+i*9.3,90+O+j*8.5,3.2,0,7);c.fill()}});
c.globalCompositeOperation="source-over";for(let i=0;i<W/9;i++){c.fillStyle="rgba(235,243,255,"+(.25+R()*.5).toFixed(2)+")";c.beginPath();c.arc(R()*W,O+R()*92,.4+R()*.6,0,7);c.fill()}
c.restore();
/* camisas coloridas espalhadas na torcida, por cima do cinza */
{const T=["#2ee6a0","#22b573","#f5cf5b","#f5cf5b","#ff5c6c","#4d8dff","#ffffff","#ff9f43"],V=(x,y)=>{for(let i=-3;i<=3;i++){const p=W/2+i*W/6.2,q=(y-t0(p))/(b2(p)-t0(p));if(Math.abs(x-p-i*9*q)<4.5)return true}return false};
PS.forEach(([x,y])=>{const a=R(),k=Math.sin(x*.045+1.3)*Math.sin(y*.06+x*.012),n=.15+(k>.45?.18:0);if(a>n||V(x,y))return;c.globalAlpha=.72+R()*.28;c.fillStyle=T[Math.floor(R()*T.length)];c.fillRect(x-1.9,y,3.9,4)});c.globalAlpha=1}
c.fillStyle=lg(0,H,[[0,"rgba(5,9,18,.35)"],[.16,"rgba(5,9,18,0)"],[.7,"rgba(5,9,18,0)"],[1,"rgba(5,9,18,.35)"]]);c.fillRect(0,0,W,H)}
const ja=()=>{cena();new MutationObserver(cena).observe(DE,{attributeFilter:["data-theme"]});addEventListener("resize",()=>{clearTimeout(tm);tm=setTimeout(cena,150)})};
document.body?ja():addEventListener("DOMContentLoaded",ja)})();
