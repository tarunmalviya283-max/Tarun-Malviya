(()=>{const rows=[...document.querySelectorAll('.xr')],all=document.querySelector('.xall button');
const rf=()=>setTimeout(()=>{if(window.ScrollTrigger)ScrollTrigger.refresh()},520);
const set=(r,o)=>{r.classList.toggle('open',o);const b=r.querySelector('.xb');b.setAttribute('aria-expanded',o);b.querySelector('.pm').textContent=o?'–':'+';r.querySelector('.xp').inert=!o};
const sync=()=>{if(all)all.textContent=rows.every(r=>r.classList.contains('open'))?'[ collapse all ]':'[ expand all ]'};
rows.forEach(r=>{set(r,false);r.querySelector('.xb').addEventListener('click',()=>{set(r,!r.classList.contains('open'));sync();rf()})});
if(all)all.addEventListener('click',()=>{const o=!rows.every(r=>r.classList.contains('open'));rows.forEach(r=>set(r,o));sync();rf()});sync()})();
