function el(t,x,c,f){const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(f)e.onclick=f;return e}
function page(...n){const old=document.getElementById('m');old.style.animation='none';old.offsetWidth;old.style.animation='';old.replaceChildren(...n);scrollTo(0,0)}
const h=x=>el('h1',x),p=x=>el('p',x),big=x=>el('div',x,'big'),go=(x,f)=>el('button',x,'go',f);
function rain(set){for(let k=0;k<36;k++){const s=el('span',set[k%set.length],'fall');s.style.cssText=`left:${Math.random()*96}%;animation-duration:${3+Math.random()*3}s;animation-delay:${Math.random()}s`;document.body.append(s);setTimeout(()=>s.remove(),7500)}}
