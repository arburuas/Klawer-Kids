let stars=Number(localStorage.getItem("stars")||0);
const s=document.getElementById("stars");
s.textContent=stars;

document.getElementById("play").onclick=()=>{
 document.getElementById("game").classList.remove("hidden");
};

document.getElementById("fish").onclick=()=>{
 stars++;
 localStorage.setItem("stars",stars);
 s.textContent=stars;
 document.getElementById("msg").textContent="¡Muy bien! El gato está feliz 😺";
};
