function svg(markup,cls){const d=el('div','',cls);d.innerHTML=markup;return d}
function gift(){return svg(`<svg viewBox="0 0 120 120" aria-hidden="true" stroke="#8a4a55" stroke-width="2.5" stroke-linejoin="round">
<rect x="20" y="55" width="80" height="55" rx="8" fill="#ffc4d2"/><rect x="12" y="40" width="96" height="20" rx="7" fill="#ffd6e0"/>
<path d="M52 40h16v70H52z" fill="#c92f40"/><path d="M60 40C35 40 22 14 40 14c12 0 18 16 20 26C62 30 68 14 80 14c18 0 5 26-20 26z" fill="#e8546a"/>
<path d="M30 74q4-6 8 0-4 7-8 9-4-2-8-9 4-6 8 0zM90 74q4-6 8 0-4 7-8 9-4-2-8-9 4-6 8 0z" fill="#fff" stroke="none"/></svg>`,'gift')}
