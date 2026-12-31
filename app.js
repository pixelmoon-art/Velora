const m=document.getElementById('m');let name='',a=[],i=0;
function start(){document.getElementById('night').classList.remove('on');m.className='';a=[];i=0;
const f=el('input');f.placeholder='Write your name';f.maxLength=24;f.setAttribute('aria-label','Your name');
const b=go('Open my gift ୨୧',()=>{name=f.value.trim();name?ask():(f.placeholder='Your name first, cutie ♡',f.focus())});
f.onkeydown=e=>{if(e.key==='Enter')b.click()};
page(gift(),h('A little gift for you'),p('Ten tiny questions, then a surprise made only for you.'),f,b)}
function ask(){const q=Q[i],os=[0,1,2,3].map(k=>el('button',q[2+k*2],'opt',()=>{a[i]=k;++i<10?ask():flower()}));
page(el('div','♥'.repeat(i+1)+'♡'.repeat(9-i),'dots'),big(q[0]),h2(q[1]),...os)}
const h2=x=>el('h2',x),line=n=>Q[n][3+a[n]*2],pick=n=>Q[n][2+a[n]*2];
function envelope(){const e=el('button','','env');e.setAttribute('aria-label','Open the envelope');
['note','flap','front','seal'].forEach(c=>e.append(el('span',c==='seal'?'♡':'',c)));
e.onclick=()=>{e.onclick=null;e.classList.add('open');rain(['🌸','✧','♡','💮']);setTimeout(letter,2000)};
page(h('For '+name),e,p('Tap the envelope to open it ˚₊‧♡‧₊˚'))}
function letter(){const d=el('div','','paper');d.append(h2('Dear '+name+','),...[
'Before this year ends, I want you to know what makes you so special.',
[0,1,6].map(line).join(' '),[8,2,4].map(line).join(' '),[5,7,3,9].map(line).join(' '),
'Happy New Year. The world is sweeter with you in it.','With all my love ♡'].map(p));
page(d,go('There’s more for you ୨୧',gems))}
function gems(){const c=(t,x)=>{const d=el('div','','gem');d.append(h2(t),p(x));return d};
page(h('Your little treasures'),c('Your flower',pick(4)+' 🌷 '+line(4)),c('Your superpower',pick(6)+' ✧ '+line(6)),c('Your 2027 word',pick(9)+' ⋆˚'),go('Open the wish jar',jar))}
function promise(){const d=el('div','','paper');d.append(h2('Three tiny promises'),p('🌷 I, '+name+', will be gentle with myself.'),p('🧃 I will make time for what I love.'),p('🍪 I will celebrate small wins too.'));
page(big('🍧'),d,go('I promise! Take me to 2027',finale))}
function finale(){m.className='final';document.getElementById('night').classList.add('on');
const y=el('div','','year'),r=el('div','','roll');r.append(el('b','6'),el('b','7'));y.append(el('b','2'),el('b','0'),el('b','2'),r);y.setAttribute('aria-label','2027');
const who=big('🍂🍁🌾'),t=h('Goodbye, 2026…'),w=p('');
page(t,y,who,w,el('button','Replay the gift ↻','',start));
setTimeout(()=>r.style.transform='translateY(-1em)',100);
setTimeout(()=>{t.textContent='Happy New Year, '+name+'!';who.textContent='🥂🍹🍸';w.textContent='New year, same lovely you, shining a little brighter. Welcome to 2027 ♡';
let n=0;const go_=()=>{rain(['✧','🌸','☆','♡','🥂']);if(++n<3&&m.className)setTimeout(go_,1800)};go_()},3100)}

start();
