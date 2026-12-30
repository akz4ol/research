const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
let n=0;
function plot(step){
 const presets=[[13,5],[9,4],[17,6],[7,3]];
 n=(n+step+presets.length)%presets.length;
 const [R,r]=presets[n],a=R-r,k=a/r;
 let g='<circle r="181" fill="none" stroke="#90a9a1" stroke-dasharray="2 5"/>';
 const pt=(t,b)=>[a*Math.cos(t)+b*Math.cos(k*t),a*Math.sin(t)-b*Math.sin(k*t)].map(v=>(v*181/R).toFixed(2));
 for(let j=0;j<21;j++){
  let d='';for(let h=0;h<=1800;h++)d+=(h?'L':'M')+pt(h*Math.PI*r/900,r*(.28+j*.035)).join(' ');
  g+='<path fill="none" stroke="'+(j===20?'#cf5628':'#00665e')+'" stroke-width="'+(j===20?1.65:.8)+'" opacity="'+(j===20?1:.74)+'" d="'+d+'"/>';
 }
 for(let j=0;j<R;j++){const [x,y]=pt(2*Math.PI*j*r/R,r*.98);g+='<circle cx="'+x+'" cy="'+y+'" r="3.3" fill="#c65223"/>'}
 $('#drawing').innerHTML=g;$('#ratio').textContent='Hypotrochoids  /  R : r = '+R+' : '+r;
}
plot(0);$('#prev').onclick=()=>plot(-1);$('#next').onclick=()=>plot(1);
all('.filters button').forEach((b,i)=>b.onclick=()=>{
 all('.filters button').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
 all('article').forEach(x=>x.hidden=!!i&&Number(x.dataset.type)!==i);
 $('sup').textContent=String(all('article:not([hidden])').length).padStart(2,'0');
});
const modal=$('dialog');
all('.gallery').forEach(g=>{
 const images=Array.from(g.querySelectorAll('.figurelink'));let index=0;
 const show=()=>{const a=images[index];$('dialog img').src=a.href;$('dialog img').alt=a.dataset.caption;$('dialog p').textContent=a.dataset.caption;modal.showModal()};
 images.forEach((a,i)=>{a.hidden=i!==0;a.onclick=e=>{e.preventDefault();show()}});
 g.querySelector('.zoom').onclick=show;
 const cycle=g.querySelector('.cycle');
 if(cycle)cycle.onclick=()=>{images[index].hidden=true;index=1-index;images[index].hidden=false;cycle.textContent='Figure '+(index+1)+' / 2  →'};
});
$('#close').onclick=()=>modal.close();
