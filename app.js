const $=id=>document.getElementById(id);
playBtn.onclick=()=>{menu.classList.add('hidden');worlds.classList.remove('hidden');};
cats.onclick=()=>{worlds.classList.add('hidden');catworld.classList.remove('hidden');};

let fish=$('fish');
let cat=$('cat');
let dragging=false,ox=0,oy=0;

function start(e){
 dragging=true;
 let p=e.touches?e.touches[0]:e;
 ox=p.clientX-fish.offsetLeft; oy=p.clientY-fish.offsetTop;
}
function move(e){
 if(!dragging)return;
 e.preventDefault();
 let p=e.touches?e.touches[0]:e;
 fish.style.left=(p.clientX-ox)+'px';
 fish.style.top=(p.clientY-oy)+'px';
}
function end(){
 dragging=false;
 let fr=fish.getBoundingClientRect();
 let cr=cat.getBoundingClientRect();
 if(!(fr.right<cr.left||fr.left>cr.right||fr.bottom<cr.top||fr.top>cr.bottom)){
   star.classList.remove('hidden');
   localStorage.setItem('catFeed','done');
   setTimeout(()=>alert('🎉 ¡Muy bien!'),200);
 }else{
   fish.style.left='30px';
   fish.style.top='50%';
 }
}
fish.addEventListener('mousedown',start);
window.addEventListener('mousemove',move);
window.addEventListener('mouseup',end);
fish.addEventListener('touchstart',start);
window.addEventListener('touchmove',move,{passive:false});
window.addEventListener('touchend',end);
