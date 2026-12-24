// Study map: 외부 라이브러리 없이 캔버스에 그리는 3차원 관계도 (지구본, 네트워크 두 모양)
{
const MAPS=JSON.parse(document.getElementById("sm-data").textContent),EN=!!(window.LETO&&LETO.en);
const $=id=>document.getElementById(id),T=(k,e)=>EN?e:k,name=n=>T(n.ko,n.en);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},Q=[0,1,2];

// 네트워크 자리: 분야별 중심에서 시작해 연결된 것끼리 당기고 나머지는 밀어냄
const HOME={ml:[0,-20,40],data:[-190,-60,20],train:[60,120,-120],reg:[200,60,40],eval:[130,-150,60]};
function net(N,E,C,CI){
  const O=N.map(n=>HOME[n.cat]||C[CI[n.cat]].map(x=>x*190)),P=N.map((n,i)=>{const u=1-2*((i*.618034)%1),a=i*2.399963,r=Math.sqrt(1-u*u);return[O[i][0]+60*r*Math.cos(a),O[i][1]+60*u,O[i][2]+60*r*Math.sin(a)]}),V=N.map(()=>[0,0,0]);
  for(let k=0;k<420;k++){const cool=1-k/440;
    for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const x=P[i][0]-P[j][0],y=P[i][1]-P[j][1],z=P[i][2]-P[j][2],s=x*x+y*y+z*z+40,f=5200/s/Math.sqrt(s);V[i][0]+=x*f;V[i][1]+=y*f;V[i][2]+=z*f;V[j][0]-=x*f;V[j][1]-=y*f;V[j][2]-=z*f}
    for(const{a,b}of E){const d=Q.map(q=>P[b.i][q]-P[a.i][q]),l=Math.hypot(...d)||1,f=(l-(a.cat===b.cat?62:105))*.022/l;for(const q of Q){V[a.i][q]+=d[q]*f;V[b.i][q]-=d[q]*f}}
    for(let i=0;i<N.length;i++)for(const q of Q){V[i][q]+=(O[i][q]-P[i][q])*.006;V[i][q]*=.78;P[i][q]+=V[i][q]*cool}}
  const m=Q.map(q=>P.reduce((s,v)=>s+v[q],0)/P.length),C0=P.map(v=>v.map((x,q)=>x-m[q])),r=Math.max(...C0.map(v=>Math.hypot(...v)));
  return C0.map(v=>v.map(x=>x/r*1.12))}

// 지구본 자리: 공 겉면에서 서로 밀어내고, 같은 분야와 연결된 것끼리 모음 (항상 같은 모양)
function build(D){
  const cats=Object.fromEntries(D.cats.map(c=>[c.id,c])),K=D.cats.length,CI=Object.fromEntries(D.cats.map((c,i)=>[c.id,i]));
  const N=D.nodes,by=Object.fromEntries(N.map((n,i)=>(n.i=i,n.nb=[],[n.id,n])));
  const E=D.edges.map(([a,b],i)=>{const o={a:by[a],b:by[b],h:(i*.618)%1};o.a.nb.push(o.b);o.b.nb.push(o.a);return o});
  const C=D.cats.map((c,i)=>{const u=.62*(1-2*(i+.5)/K),a=i*2.4+1.1,q=Math.sqrt(1-u*u);return[q*Math.cos(a),u,q*Math.sin(a)]});
  const P=N.map((n,i)=>unit(C[CI[n.cat]].map((x,q)=>x+.4*Math.sin(i*(7.1-q*1.7)+q)))),k0=.022*47/N.length;
  for(let k=0;k<500;k++){const F=P.map(()=>[0,0,0]),M=C.map(()=>[0,0,0]);
    P.forEach((v,i)=>Q.forEach(q=>M[CI[N[i].cat]][q]+=v[q]));M.forEach((v,i)=>M[i]=unit(v));
    for(let i=0;i<P.length;i++){const m=M[CI[N[i].cat]];
      for(let j=i+1;j<P.length;j++){const x=P[i][0]-P[j][0],y=P[i][1]-P[j][1],z=P[i][2]-P[j][2],f=k0/(x*x+y*y+z*z+.004)*(N[i].cat===N[j].cat?1:1.12);F[i][0]+=x*f;F[i][1]+=y*f;F[i][2]+=z*f;F[j][0]-=x*f;F[j][1]-=y*f;F[j][2]-=z*f}
      for(const q of Q)F[i][q]+=(m[q]-P[i][q])*.3}
    for(const{a,b}of E)for(const q of Q){const d=(P[b.i][q]-P[a.i][q])*.06;F[a.i][q]+=d;F[b.i][q]-=d}
    const c=.35*(1-k/520);P.forEach((v,i)=>{const l=Math.hypot(...F[i])*c,g=l>.25?.25/l:1;P[i]=unit(v.map((x,q)=>x+F[i][q]*c*g))})}
  const L=net(N,E,C,CI);N.forEach(n=>{n.g=P[n.i];n.w=L[n.i]});
  for(const e of E){e.pt=[];e.pw=[];for(let i=0;i<=18;i++){const t=i/18,v=unit(Q.map(q=>e.a.g[q]*(1-t)+e.b.g[q]*t)),far=Math.hypot(...Q.map(q=>e.a.g[q]-e.b.g[q])),h=1+.13*far*Math.sin(Math.PI*t);e.pt.push(v.map(x=>x*h));e.pw.push(Q.map(q=>e.a.w[q]*(1-t)+e.b.w[q]*t))}}
  return{D,cats,N,by,E}}
const id0=location.hash.slice(1),done={},get=m=>done[m.id]=done[m.id]||build(m);
let M=MAPS.find(m=>m.nodes.some(n=>n.id===id0))||MAPS[0],{D,cats,N,by,E}=get(M);

const cv=$("sm-cv"),g=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches,small=matchMedia("(max-width:600px)");
// 처음 화면: 첫 분야가 앞에 오게
const base=()=>{const v=Q.map(q=>N.reduce((s,n)=>s+(n.cat===D.cats[0].id?n.g[q]:0),0));return[Math.atan2(-v[0],v[2])+.35,Math.max(-.5,Math.min(.5,v[1]*.05)),small.matches?.9:1]};
let W=0,H=0,[yaw,pitch,zoom]=base(),to=null,sel=null,cat=null,hov=null,spin=!still,vis=true,vy=0,vp=0,raf=0,grow=still?1:0,shape="globe",mix=0;
const ask=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const turn=d=>{pitch=Math.max(-1.45,Math.min(1.45,pitch+d))};
function frame(now){raf=0;
  if(grow<1)grow=Math.min(1,grow+.02);
  {const w=shape==="net"?1:0;mix=still||Math.abs(w-mix)<.003?w:mix+(w-mix)*.09}
  if(to){yaw+=(to[0]-yaw)*.1;pitch+=(to[1]-pitch)*.1;zoom+=(to[2]-zoom)*.1;if(Math.abs(to[0]-yaw)+Math.abs(to[1]-pitch)+Math.abs(to[2]-zoom)<.002)to=null}
  else if(spin)yaw+=.0018;
  else if(!ptr.size&&Math.abs(vy)+Math.abs(vp)>.0002){yaw+=vy;turn(vp);vy*=.94;vp*=.94}
  draw(now||0);if(vis&&(!still||to||(!ptr.size&&Math.abs(vy)+Math.abs(vp)>.0002)))ask()}

// 사이트와 같은 흰 종이와 잉크색
const INK="#1e3135",PAPER="#ffffff";
const lit=n=>sel?n===sel||sel.nb.includes(n):cat?n.cat===cat:true;
function draw(now){
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sn=Math.sin(pitch),F=3.6,ez=1-(1-grow)**3,S=Math.min(W/2.3,H/2.42)*zoom;
  const pj=(p,k=1)=>{const x=p[0]*k,y=p[1]*k,z=p[2]*k,X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sn,q=y*sn+Z*cp,s=F/(F-q);return[W/2+X*S*s,H/2+Y*S*s,q,s]};
  const gm=1-mix,mid=(a,b)=>mix===0?a:mix===1?b:a.map((x,q)=>x*gm+b[q]*mix);
  const cx=W/2,my=H/2,rad=S*F/Math.sqrt(F*F-1);
  g.globalCompositeOperation="source-over";g.globalAlpha=1;
  g.fillStyle=PAPER;g.fillRect(0,0,W,H);
  // 공의 윤곽과 위도, 경도 선
  if(gm>.01){g.globalAlpha=ez*gm;g.fillStyle="#f8f9f9";g.strokeStyle=INK;g.lineWidth=1;g.beginPath();g.arc(cx,my,rad,0,7);g.fill();g.globalAlpha=.3*ez*gm;g.stroke();
  const ring=f=>{for(const front of[0,1]){g.globalAlpha=(front?.12:.04)*ez*gm;g.beginPath();let on=false;for(let i=0;i<=72;i++){const p=pj(f(i*Math.PI/36));if((p[2]>0)===!!front){on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=true}else on=false}g.stroke()}};
  for(const d of[-60,-30,0,30,60]){const t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t);ring(a=>[c*Math.cos(a),s,c*Math.sin(a)])}
  for(let m=0;m<6;m++){const c=Math.cos(m*Math.PI/6),s=Math.sin(m*Math.PI/6);ring(a=>[Math.cos(a)*c,Math.sin(a),Math.cos(a)*s])}}
  const k=Math.min(1.2,Math.max(.8,W/850))*Math.sqrt(zoom)*(N.length>60?.9:1);
  for(const n of N){const p=pj(mid(n.g,n.w),.35+.65*ez);n.x=p[0];n.y=p[1];n.f=(p[2]+1)/2;n.r=(3+n.size*2)*p[3]*k*.72}
  // 선. 개념을 고르면 연결된 선을 따라 작은 점이 움직임
  for(const e of E){const on=sel?e.a===sel||e.b===sel:cat?e.a.cat===cat&&e.b.cat===cat:null,P=e.pt.map((p,i)=>pj(mid(p,e.pw[i]),.35+.65*ez)),c=cats[(sel||e.a).cat].color;
    g.strokeStyle=c;g.lineWidth=on&&sel?1.8:1.1;
    for(const front of[0,1]){g.globalAlpha=(on===null?front?.5:.07+.25*mix:on?front?.95:.25+.5*mix:.05)*ez;g.beginPath();for(let i=0;i<18;i++)if((P[i][2]+P[i+1][2]>-.1)===!!front){g.moveTo(P[i][0],P[i][1]);g.lineTo(P[i+1][0],P[i+1][1])}g.stroke()}
    if(!still&&grow===1&&sel&&on){const t=((now/2600+e.h)%1)*18,i=Math.min(17,t|0),u=t-i,a=P[i],b=P[i+1];if(a[2]>-.05||mix>.5){g.globalAlpha=.9*Math.sin(Math.PI*t/18);g.fillStyle=INK;g.beginPath();g.arc(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,2,0,7);g.fill()}}}
  const o=[...N].sort((a,b)=>a.f-b.f);
  for(const n of o){const on=lit(n)||n===hov,bk=Math.max(.1,Math.min(1,(n.f-.32)*4))*gm+(.45+.55*Math.max(0,Math.min(1,n.f)))*mix,a=on?(sel?Math.max(.5,bk):bk):.14;
    g.beginPath();g.arc(n.x,n.y,n.r,0,7);g.globalAlpha=ez;g.fillStyle=PAPER;g.fill();g.globalAlpha=a*ez;g.fillStyle=cats[n.cat].color;g.fill();
    if(n===sel||n===hov){g.globalAlpha=1;g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.arc(n.x,n.y,n.r+4,0,7);g.stroke()}}
  // 이름: 중요한 것부터 놓고, 겹치면 건너뜀
  const box=[],pr=n=>(n===hov?90:0)+(n===sel?80:0)+((sel||cat)&&lit(n)?40:0)+n.size*3+n.f*8;
  for(const n of[...N].sort((a,b)=>pr(b)-pr(a))){if(!lit(n)&&n!==hov)continue;
    if((mix<.5?n.f<(sel?.35:.54):n.f<.3&&n.size<3&&!sel&&!cat&&zoom<1.5)&&n!==sel&&n!==hov)continue;
    const big=n.size===3||n===sel,px=Math.round((big?15:13)*Math.min(1.12,.86+.26*n.f)*(W<500?.92:1));
    g.font=`${big?700:500} ${px}px Archivo, Pretendard, sans-serif`;
    const t=name(n),w=g.measureText(t).width,put=[[n.x+n.r+6,n.y],[n.x-n.r-6-w,n.y],[n.x-w/2,n.y+n.r+px*.8],[n.x-w/2,n.y-n.r-px*.8]].find(([x,y])=>x>4&&x+w<W-4&&y>10&&y<H-10&&!box.some(b=>x<b[2]&&x+w>b[0]&&y-px*.6<b[3]&&y+px*.6>b[1])&&!N.some(m=>m!==n&&(m.f>.45||mix>.5)&&lit(m)&&m.x>x-m.r&&m.x<x+w+m.r&&Math.abs(m.y-y)<m.r+px*.4));
    if(!put&&n!==sel&&n!==hov)continue;const[x,y]=put||[n.x+n.r+6,n.y];
    box.push([x-5,y-px*.6,x+w+5,y+px*.6]);
    g.textBaseline="middle";g.lineJoin="round";g.globalAlpha=.9*ez;g.strokeStyle=PAPER;g.lineWidth=4;g.strokeText(t,x,y);
    g.globalAlpha=(sel||cat?1:Math.min(1,.25+.95*n.f))*ez;g.fillStyle=INK;g.fillText(t,x,y)}
  g.globalAlpha=1}

const dot=c=>`<i class="dt" style="--c:${c.color}"></i>`;
// 관련 글: 목록의 해당 개념(또는 분야) 바로 아래에 링크
const links=a=>(a||[]).map(l=>`<li class="lk"><a href="${esc(l.url)}"${/^http/.test(l.url)?' target="_blank" rel="noopener"':""}>${esc(EN&&l.en||l.title)}</a></li>`).join("");
function show(){
  document.querySelectorAll("#sm-cats button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===cat));
  // 누른 개념의 뜻
  const nt=$("sm-nt");nt.hidden=!sel;nt.innerHTML=sel?`<b>${dot(cats[sel.cat])}${esc(name(sel))}</b><p>${esc(T(sel.kd,sel.ed))}</p>`:"";
  ask()}
function lists(){
  document.querySelectorAll("#sm-tabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===M.id));
  $("sm-cats").innerHTML=D.cats.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="false">${dot(c)}${esc(T(c.ko,c.en))}</button>`).join("");
  $("sm-all").innerHTML=D.cats.map(c=>`<section><h3><button type="button" aria-expanded="false" aria-controls="sm-l-${c.id}">${dot(c)}${esc(T(c.ko,c.en))}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg></button></h3><ul id="sm-l-${c.id}" hidden>${links(c.links)}${N.filter(n=>n.cat===c.id).map(n=>`<li><button type="button" data-n="${n.id}">${esc(name(n))}</button></li>${links(n.links)}`).join("")}</ul></section>`).join("")}
const near=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a));
const go=t=>{if(still)[yaw,pitch,zoom]=t;else to=t};
const face=([x,y,z],k)=>go([near(yaw,Math.atan2(-x,z)),Math.max(-1.1,Math.min(1.1,Math.atan2(y,Math.hypot(x,z)))),k]);
const pos=n=>shape==="net"?n.w:n.g;
function pick(n){sel=n;cat=null;spin=false;vy=vp=0;if(n)face(pos(n),Math.max(zoom,(small.matches?1.05:1.15)*(shape==="net"?1.3:1)));show()}
const home=()=>{sel=cat=null;spin=!still;const b=base();go([near(yaw,b[0]),b[1],b[2]]);show()};
const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw(performance.now())};

// 조작: 끌기 = 돌리기, 두 손가락 또는 버튼 = 확대, 누르기 = 뜻과 연결
const ptr=new Map();let moved=0,gap=0;
const at=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,pad=e.pointerType==="touch"?16:7;return N.filter(n=>(shape==="net"||n.f>.42||(sel&&lit(n)))&&Math.hypot(n.x-x,n.y-y)<n.r+pad).sort((a,b)=>(lit(b)-lit(a))||b.f-a.f)[0]||null};
const zoomBy=k=>{to=null;spin=false;zoom=Math.max(.6,Math.min(3.2,zoom*k));ask()};
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;gap=0;spin=false;to=null;vy=vp=0;cv.classList.add("drag")});
cv.addEventListener("pointermove",e=>{const p=ptr.get(e.pointerId);
  if(!p){const h=at(e);if(h!==hov){hov=h;cv.classList.toggle("hit",!!h);ask()}return}
  const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoomBy(d/gap);gap=d;return}
  if(moved>4){const s=.0055/zoom;vy=dx*s;vp=-dy*s;yaw+=vy;turn(vp);ask()}});
const up=e=>{if(!ptr.delete(e.pointerId))return;gap=0;if(!ptr.size)cv.classList.remove("drag");if(e.type==="pointerup"&&!ptr.size&&moved<=6){vy=vp=0;pick(at(e))}else{if(still)vy=vp=0;ask()}};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("pointerleave",()=>{if(hov){hov=null;ask()}});
cv.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.006))},{passive:false});
cv.addEventListener("keydown",e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(k){e.preventDefault();spin=false;to=null;yaw+=k[0];turn(k[1]);ask()}else if(e.key==="+"||e.key==="=")zoomBy(1.2);else if(e.key==="-")zoomBy(1/1.2);else if(e.key==="Escape"&&!box.classList.contains("full"))pick(null)});
$("sm-in").onclick=()=>zoomBy(1.25);$("sm-out").onclick=()=>zoomBy(.8);$("sm-reset").onclick=home;

// 전체 화면: 브라우저 기능이 막힌 곳(아이폰 등)에서도 화면을 꽉 채움
const box=$("sm-box"),fb=$("sm-full"),fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const label=()=>{fb.textContent=box.classList.contains("full")?T("닫기","Close"):T("전체 화면","Full screen")};
const full=on=>{box.classList.toggle("full",on);document.documentElement.classList.toggle("sm-lock",on);label();
  try{const f=on?box.requestFullscreen||box.webkitRequestFullscreen:fsEl()&&(document.exitFullscreen||document.webkitExitFullscreen);if(f){const p=f.call(on?box:document);p&&p.catch&&p.catch(()=>{})}}catch(e){}};
label();fb.onclick=()=>full(!box.classList.contains("full"));
for(const v of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(v,()=>{if(!fsEl()&&box.classList.contains("full"))full(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&box.classList.contains("full"))full(false)});

$("sm-in").setAttribute("aria-label",T("확대","Zoom in"));$("sm-out").setAttribute("aria-label",T("축소","Zoom out"));$("sm-shp").setAttribute("aria-label",T("모양","Shape"));
lists();
$("sm-tabs").onclick=e=>{const b=e.target.closest("button");if(!b||b.dataset.m===M.id)return;M=MAPS.find(m=>m.id===b.dataset.m);({D,cats,N,by,E}=get(M));hov=null;grow=still?1:0;lists();home()};
$("sm-cats").onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=cat===b.dataset.c?null:b.dataset.c;sel=null;to=null;spin=false;vy=vp=0;if(cat){const a=N.filter(n=>n.cat===cat);face(Q.map(q=>a.reduce((s,n)=>s+pos(n)[q],0)),small.matches?1:1.1)}show()};
$("sm-all").addEventListener("click",e=>{const h=e.target.closest("[aria-expanded]");if(h){const o=h.getAttribute("aria-expanded")!=="true";h.setAttribute("aria-expanded",o);$(h.getAttribute("aria-controls")).hidden=!o;return}const b=e.target.closest("[data-n]");if(b){pick(by[b.dataset.n]);$("sm-top").scrollIntoView({behavior:still?"auto":"smooth",block:"start"})}});
$("sm-shp").onclick=e=>{const b=e.target.closest("button");if(!b)return;shape=b.dataset.s;document.querySelectorAll("#sm-shp button").forEach(x=>x.setAttribute("aria-pressed",x===b));if(sel)pick(sel);else home()};
new ResizeObserver(size).observe(cv);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)ask()}).observe(cv);
document.fonts&&document.fonts.ready.then(ask);
if(by[id0])pick(by[id0]);
}
