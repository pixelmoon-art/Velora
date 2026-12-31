const WISHES=['A surprise that makes you cry happy tears ♡','Good news when you least expect it ✿','A new memory you will replay forever ❀','Healthy days and peaceful sleep ☾','Money luck and a treat just because 🍩','Someone who truly gets you ♡','One big dream coming closer ☆'];
function jar(){
const star=(x,y,r)=>`<text x="${x}" y="${y}" font-size="${r}" fill="#c9a44c">★</text>`;
const box=svg(`<svg viewBox="0 0 200 280" aria-hidden="true" fill="none" stroke="#3a2c28" stroke-width="2.2" stroke-linecap="round">
<path fill="#fffc" d="M55 58C55 70 25 76 25 108V240C25 262 40 270 62 270H138C160 270 175 262 175 240V108C175 76 145 70 145 58Z"/>
<rect x="48" y="44" width="104" height="14" rx="7" fill="#fff"/><rect x="52" y="31" width="96" height="13" rx="6" fill="#fff"/><path d="M57 31V20Q100 10 143 20V31M66 23Q100 31 134 23"/>
<path d="M36 170V232M164 110Q160 92 145 84M50 258Q100 268 150 258"/>
<g stroke="none">${star(2,90,16)+star(180,70,20)+star(4,190,22)+star(184,160,14)+star(178,240,22)}</g></svg>`,'mason');
const spots=[[18,82],[40,83],[62,81],[24,72],[50,73],[66,71],[38,62]];
let n=Math.floor(Math.random()*7),busy=false;
const tip=p('Tap a candy to open your wish');
spots.forEach(([x,y],k)=>{const c=el('button','','sweet');c.style.cssText=`left:${x}%;top:${y}%;rotate:${k%2?18:-22}deg`;
c.setAttribute('aria-label','Open candy '+(k+1));for(let z=0;z<3;z++){const i=el('i');i.style.backgroundImage=`url(images/candy${k%3}.png)`;c.append(i)}
c.onclick=()=>{if(busy)return;busy=true;
const r=c.getBoundingClientRect(),b=box.getBoundingClientRect(),f=c.cloneNode(true);
c.style.visibility='hidden';f.classList.add('flying');f.style.left=r.left+'px';f.style.top=r.top+'px';document.body.append(f);
const move=(x,y,s)=>f.style.transform=`translate(${x-r.left-31}px,${y-r.top-16}px) scale(${s})`;
move(b.left+b.width/2,b.top,1.1);
setTimeout(()=>move(innerWidth/2,innerHeight/2,2),800);
setTimeout(()=>{f.classList.add('unwrap');rain(['✧','♡','☆'])},1900);
setTimeout(()=>{f.remove();const w=el('div','','wish'),done=go('Keep this wish ♡',()=>{w.remove();busy=false});
w.append(h2('Your wish'),p(WISHES[n++%7]),done);document.getElementById('m').append(w);done.focus()},2500)};
box.append(c)});
page(h('Wish candy jar'),box,tip,go('My promise page',promise))}
