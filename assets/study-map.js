// Study map: 외부 라이브러리 없이 캔버스에 그리는 3차원 관계도
{
const D=JSON.parse(document.getElementById("sm-data").textContent),EN=!!(window.LETO&&LETO.en);
const $=id=>document.getElementById(id),T=(k,e)=>EN?e:k;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const cats=Object.fromEntries(D.cats.map(c=>[c.id,c])),name=n=>T(n.ko,n.en);
const N=D.nodes,by=Object.fromEntries(N.map((n,i)=>(n.i=i,n.nb=[],[n.id,n])));
const E=D.edges.map(([a,b])=>{const o={a:by[a],b:by[b]};o.a.nb.push(o.b);o.b.nb.push(o.a);return o});

// 자리 잡기: 분야별 중심에서 시작해 연결된 것끼리 당기고 나머지는 밀어냄 (항상 같은 모양)
const HOME={ml:[0,-20,40],data:[-190,-60,20],train:[60,120,-120],reg:[200,60,40],eval:[130,-150,60]};
N.forEach((n,i)=>{const h=HOME[n.cat]||[0,0,0],u=1-2*((i*.618034)%1),a=i*2.399963,r=Math.sqrt(1-u*u);n.p=[h[0]+60*r*Math.cos(a),h[1]+60*u,h[2]+60*r*Math.sin(a)];n.v=[0,0,0]});
for(let k=0;k<420;k++){const cool=1-k/440;
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],d=[0,1,2].map(q=>a.p[q]-b.p[q]),s=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+40,f=5200/s/Math.sqrt(s);for(let q=0;q<3;q++){a.v[q]+=d[q]*f;b.v[q]-=d[q]*f}}
  for(const{a,b}of E){const d=[0,1,2].map(q=>b.p[q]-a.p[q]),l=Math.hypot(...d)||1,f=(l-(a.cat===b.cat?62:105))*.022/l;for(let q=0;q<3;q++){a.v[q]+=d[q]*f;b.v[q]-=d[q]*f}}
  for(const n of N){const h=HOME[n.cat]||[0,0,0];for(let q=0;q<3;q++){n.v[q]+=(h[q]-n.p[q])*.006;n.v[q]*=.78;n.p[q]+=n.v[q]*cool}}}
{const m=[0,1,2].map(q=>N.reduce((s,n)=>s+n.p[q],0)/N.length);N.forEach(n=>n.p=n.p.map((v,q)=>v-m[q]))}
const R=Math.max(...N.map(n=>Math.hypot(...n.p)));

const cv=$("sm-cv"),g=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let W=0,H=0,yaw=.5,pitch=-.22,zoom=1,to=null,sel=null,cat=null,hov=null,spin=!still,vis=true,vy=0,vp=0,raf=0;
const ask=()=>{if(!raf)raf=requestAnimationFrame(frame)};
function frame(){raf=0;
  if(to){yaw+=(to[0]-yaw)*.12;pitch+=(to[1]-pitch)*.12;zoom+=(to[2]-zoom)*.12;if(Math.abs(to[0]-yaw)+Math.abs(to[1]-pitch)+Math.abs(to[2]-zoom)<.002)to=null}
  else if(spin)yaw+=.0016;
  else if(!ptr.size&&Math.abs(vy)+Math.abs(vp)>.0002){yaw+=vy;turn(vp);vy*=.93;vp*=.93}
  draw();if(vis&&(to||spin||(!ptr.size&&Math.abs(vy)+Math.abs(vp)>.0002)))ask()}
const turn=d=>{pitch=Math.max(-1.45,Math.min(1.45,pitch+d))};
const lit=n=>sel?n===sel||sel.nb.includes(n):cat?n.cat===cat:true;
function draw(){
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),F=R*3.4,S=Math.min(W/1.9,H/2.15)/R*zoom;
  g.clearRect(0,0,W,H);
  for(const n of N){const[x,y,z]=n.p,X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp,q=y*sp+Z*cp,s=F/(F-q);n.x=W/2+X*S*s;n.y=H/2+Y*S*s;n.z=q;n.f=(q/R+1)/2;n.r=(3.2+n.size*2.1)*s*Math.sqrt(zoom)*Math.min(1.15,Math.max(.8,W/800))}
  for(const e of E){const on=sel?e.a===sel||e.b===sel:cat?e.a.cat===cat&&e.b.cat===cat:null,f=(e.a.f+e.b.f)/2;
    g.globalAlpha=on===null?.1+.32*f:on?.85:.05;g.strokeStyle=on&&sel?cats[sel.cat].color:"#1e3135";g.lineWidth=on&&sel?1.6:1;g.beginPath();g.moveTo(e.a.x,e.a.y);g.lineTo(e.b.x,e.b.y);g.stroke()}
  const o=[...N].sort((a,b)=>a.z-b.z);
  for(const n of o){const on=lit(n)||n===hov,c=cats[n.cat].color;
    g.globalAlpha=1;g.fillStyle="#fff";g.beginPath();g.arc(n.x,n.y,n.r+1.5,0,7);g.fill();
    g.globalAlpha=on?.45+.55*n.f:.13;g.fillStyle=g.strokeStyle=c;g.beginPath();
    g.arc(n.x,n.y,n.r,0,7);g.fill();
    if(n===sel||n===hov){g.globalAlpha=1;g.lineWidth=1.5;g.beginPath();g.arc(n.x,n.y,n.r+4,0,7);g.stroke()}}
  // 이름: 중요한 것부터 놓고, 겹치면 건너뜀
  const box=[],pr=n=>(n===hov?90:0)+(n===sel?80:0)+((sel||cat)&&lit(n)?40:0)+n.size*3+n.f*6;
  for(const n of[...N].sort((a,b)=>pr(b)-pr(a))){const on=lit(n)||n===hov;if(!on)continue;
    if(n.f<.3&&n.size<3&&!sel&&!cat&&zoom<1.5)continue;
    const big=n.size===3||n===sel,px=Math.round((big?15:13)*Math.min(1.12,.86+.26*n.f)*(W<500?.92:1));
    g.font=`${big?700:500} ${px}px Archivo, Pretendard, sans-serif`;
    const t=name(n),w=g.measureText(t).width,put=[[n.x+n.r+6,n.y],[n.x-n.r-6-w,n.y],[n.x-w/2,n.y+n.r+px*.8],[n.x-w/2,n.y-n.r-px*.8]].find(([x,y])=>x>4&&x+w<W-4&&y>10&&y<H-10&&!box.some(b=>x<b[2]&&x+w>b[0]&&y-px*.6<b[3]&&y+px*.6>b[1])&&!N.some(m=>m!==n&&lit(m)&&m.x>x-m.r&&m.x<x+w+m.r&&Math.abs(m.y-y)<m.r+px*.4));
    if(!put&&n!==sel&&n!==hov)continue;const[x,y]=put||[n.x+n.r+6,n.y];
    box.push([x-5,y-px*.6,x+w+5,y+px*.6]);
    g.textBaseline="middle";g.lineJoin="round";g.globalAlpha=.9;g.strokeStyle="#fff";g.lineWidth=4;g.strokeText(t,x,y);
    g.globalAlpha=sel||cat?1:.5+.5*n.f;g.fillStyle="#1e3135";g.fillText(t,x,y)}
  g.globalAlpha=1}

const dot=c=>`<i class="dt" style="--c:${c.color}"></i>`;
// 관련 글: 목록의 해당 개념(또는 분야) 바로 아래에 링크
const links=a=>(a||[]).map(l=>`<li class="lk"><a href="${esc(l.url)}"${/^http/.test(l.url)?' target="_blank" rel="noopener"':""}>${esc(EN&&l.en||l.title)}</a></li>`).join("");
function show(){
  document.querySelectorAll("#sm-cats button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===cat));
  // 누른 개념의 뜻
  const nt=$("sm-nt");nt.hidden=!sel;nt.innerHTML=sel?`<b>${dot(cats[sel.cat])}${esc(name(sel))}</b><p>${esc(T(sel.kd,sel.ed))}</p>`:"";
  ask()}
const near=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a));
const face=([x,y,z],k)=>{const t=[near(yaw,Math.atan2(-x,z)),Math.max(-1.1,Math.min(1.1,Math.atan2(y,Math.hypot(x,z)))),k];if(still)[yaw,pitch,zoom]=t;else to=t};
function pick(n){sel=n;cat=null;spin=false;vy=vp=0;if(n)face(n.p,Math.max(zoom,1.35));show()}
const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw()};

// 조작: 끌기 = 돌리기, 두 손가락 또는 버튼 = 확대, 누르기 = 연결 강조
const ptr=new Map();let moved=0,gap=0;
const at=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,pad=e.pointerType==="touch"?16:7;return[...N].filter(n=>Math.hypot(n.x-x,n.y-y)<n.r+pad).sort((a,b)=>(lit(b)-lit(a))||b.z-a.z)[0]||null};
const zoomBy=k=>{to=null;spin=false;zoom=Math.max(.6,Math.min(3.2,zoom*k));ask()};
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;gap=0;spin=false;to=null;vy=vp=0;cv.classList.add("drag")});
cv.addEventListener("pointermove",e=>{const p=ptr.get(e.pointerId);
  if(!p){const h=at(e);if(h!==hov){hov=h;cv.classList.toggle("hit",!!h);ask()}return}
  const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoomBy(d/gap);gap=d;return}
  if(moved>4){vy=dx*.006;vp=-dy*.006;yaw+=vy;turn(vp);ask()}});
const up=e=>{if(!ptr.delete(e.pointerId))return;gap=0;if(!ptr.size)cv.classList.remove("drag");if(e.type==="pointerup"&&!ptr.size&&moved<=6){vy=vp=0;pick(at(e))}else{if(still)vy=vp=0;ask()}};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("pointerleave",()=>{if(hov){hov=null;ask()}});
cv.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.006))},{passive:false});
cv.addEventListener("keydown",e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(k){e.preventDefault();spin=false;to=null;yaw+=k[0];turn(k[1]);ask()}else if(e.key==="+"||e.key==="=")zoomBy(1.2);else if(e.key==="-")zoomBy(1/1.2);else if(e.key==="Escape")pick(null)});
$("sm-in").onclick=()=>zoomBy(1.25);$("sm-out").onclick=()=>zoomBy(.8);
$("sm-reset").onclick=()=>{sel=cat=null;spin=false;to=[near(yaw,.5),-.22,1];if(still){[yaw,pitch,zoom]=to;to=null}show()};

$("sm-cats").innerHTML=D.cats.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="false">${dot(c)}${esc(T(c.ko,c.en))}</button>`).join("");
$("sm-cats").onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=cat===b.dataset.c?null:b.dataset.c;sel=null;to=null;spin=false;vy=vp=0;if(cat){const a=N.filter(n=>n.cat===cat);face([0,1,2].map(q=>a.reduce((s,n)=>s+n.p[q],0)/a.length),1.25)}show()};
$("sm-all").innerHTML=D.cats.map(c=>`<section><h3><button type="button" aria-expanded="false" aria-controls="sm-l-${c.id}">${dot(c)}${esc(T(c.ko,c.en))}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg></button></h3><ul id="sm-l-${c.id}" hidden>${links(c.links)}${N.filter(n=>n.cat===c.id).map(n=>`<li><button type="button" data-n="${n.id}">${esc(name(n))}</button></li>${links(n.links)}`).join("")}</ul></section>`).join("");
$("sm-all").addEventListener("click",e=>{const h=e.target.closest("[aria-expanded]");if(h){const o=h.getAttribute("aria-expanded")!=="true";h.setAttribute("aria-expanded",o);$(h.getAttribute("aria-controls")).hidden=!o;return}const b=e.target.closest("[data-n]");if(b){pick(by[b.dataset.n]);$("sm-top").scrollIntoView({behavior:still?"auto":"smooth",block:"start"})}});
new ResizeObserver(size).observe(cv);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)ask()}).observe(cv);
document.fonts&&document.fonts.ready.then(ask);
if(by[location.hash.slice(1)])pick(by[location.hash.slice(1)]);
}
