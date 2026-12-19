// Menú móvil
const m=document.getElementById('menu'),n=document.querySelector('nav');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});

// Emociones (conceptos.html)
const E={Alegría:['#F5B400','😊','Nos acerca a los demás y refuerza los vínculos. Señala que algo nos hace bien.'],
Tristeza:['#2D7DBE','😢','Pide consuelo y nos ayuda a procesar una pérdida. Invita a la empatía de otros.'],
Miedo:['#7A5BB0','😨','Nos protege del peligro: prepara el cuerpo para huir o estar alerta.'],
Ira:['#D9432F','😠','Aparece ante una injusticia o un límite cruzado. Da energía para defenderse y poner límites.'],
Sorpresa:['#F58A1F','😮','Concentra la atención ante algo nuevo o inesperado y favorece el aprendizaje.'],
Asco:['#34A3A8','🤢','Nos aleja de lo que puede hacernos daño, como alimentos en mal estado.']};
const t=document.getElementById('tabs'),d=document.getElementById('emo');
if(t){Object.keys(E).forEach((k,i)=>{const b=document.createElement('button');b.textContent=E[k][1]+' '+k;b.setAttribute('role','tab');b.style.setProperty('--c',E[k][0]);
b.onclick=()=>{[...t.children].forEach(x=>x.setAttribute('aria-selected',x===b));d.style.borderColor=E[k][0];d.innerHTML='<h3>'+k+'</h3><p>'+E[k][2]+'</p>'};t.appendChild(b);if(!i)b.click()})}

// Carrusel (estrategias.html)
const tr=document.querySelector('.track');
if(tr){let i=0;const s=tr.children.length,dots=document.querySelector('.dots');
for(let k=0;k<s;k++){const b=document.createElement('button');b.setAttribute('aria-label','Paso '+(k+1));b.onclick=()=>go(k);dots.appendChild(b)}
function go(k){i=(k+s)%s;tr.style.transform='translateX(-'+i*100+'%)';[...dots.children].forEach((b,j)=>b.setAttribute('aria-current',j===i))}
document.querySelector('.p').onclick=()=>go(i-1);document.querySelector('.n').onclick=()=>go(i+1);
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
let a=setInterval(()=>go(i+1),6000);document.querySelector('.car').addEventListener('pointerenter',()=>clearInterval(a));go(0)}

// Formulario (contacto.html)
const f=document.getElementById('form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
const chk=(id,test,msg)=>{const el=f[id],er=document.getElementById('e-'+id);const v=test(el.value.trim());er.textContent=v?'':msg;if(!v)ok=false};
chk('nombre',v=>v.length>=3,'Escribe tu nombre (mínimo 3 letras).');
chk('correo',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Escribe un correo válido, por ejemplo nombre@correo.com.');
chk('rol',v=>v!=='','Elige el rol que desempeñas.');
chk('mensaje',v=>v.length>=10,'Cuéntanos tu duda en al menos 10 caracteres.');
if(ok){document.getElementById('ok').hidden=false;document.getElementById('ok').textContent='¡Gracias, '+f.nombre.value.trim()+'! Recibimos tu mensaje y te responderemos pronto.';f.reset()}});
