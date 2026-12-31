const TRAIL='M8 250C60 235 120 195 160 140C190 100 215 50 200 25C185 0 145 5 125 40C115 55 110 70 108 78C100 65 85 40 60 42C30 45 10 65 20 90C35 130 100 145 150 148C200 150 260 115 300 75';
const HEART='M0 5C-12-3-7-12 0-5C7-12 12-3 0 5Z';
function flower(){
const stage=svg(`<svg viewBox="-20 0 350 280" aria-hidden="true" fill="none">
<mask id="rv" maskUnits="userSpaceOnUse" x="-20" y="0" width="350" height="280"><path id="draw" d="${TRAIL}" stroke="#fff" stroke-width="12"/></mask>
<path d="${TRAIL}" stroke="#6b4450" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 9" mask="url(#rv)"/>
<g id="hearts"></g>
<g id="plane" stroke="#6b4450" stroke-width="2" stroke-linejoin="round" opacity="0"><path d="M26 0L-18-19L-8 0L-18 19Z" fill="#ffc0cb"/><path d="M26 0L-8 0L-14 9Z" fill="#f58a9b"/></g></svg>`,'stage');
const btn=el('button','','flower');const img=el('img');img.src='images/flower.png';img.alt='';btn.append(img);btn.setAttribute('aria-label','Send the paper plane');stage.append(btn);
const tip=p(name+', tap the little flower ❀');
page(h('Your gift is blooming'),stage,tip);
const draw=stage.querySelector('#draw'),plane=stage.querySelector('#plane'),len=draw.getTotalLength();
draw.style.strokeDasharray=len;draw.style.strokeDashoffset=len;
const hearts=[.12,.3,.5,.68,.86].map((at,n)=>{const q=draw.getPointAtLength(len*at),x=document.createElementNS('http://www.w3.org/2000/svg','path');
x.setAttribute('d',HEART);x.setAttribute('transform',`translate(${q.x+(n%2?18:-18)} ${q.y+18})`);x.setAttribute('fill','#f58a9b');x.setAttribute('class','heart');stage.querySelector('#hearts').append(x);return[at,x]});
btn.onclick=()=>{btn.onclick=null;tip.textContent='Your gift is on the way ♡';let t0;
function fly(t){t0=t0||t;const k=Math.min(1,(t-t0)/3200),d=len*k;
const a=draw.getPointAtLength(Math.max(0,d-2)),b=draw.getPointAtLength(Math.min(len,d+2)),q=draw.getPointAtLength(d);
draw.style.strokeDashoffset=len-d;plane.setAttribute('opacity',1);
plane.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})`);
hearts.forEach(([at,x])=>k>at&&x.classList.add('on'));
if(k<1)return requestAnimationFrame(fly);
tip.textContent='ping! ✧';tip.className='ping';rain(['🌸','♡','✧']);setTimeout(envelope,1300)}
requestAnimationFrame(fly)}}
