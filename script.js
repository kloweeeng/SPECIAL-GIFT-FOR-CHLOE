// Days Together Counter

const startDate = new Date("2026-07-03"); // Replace with your anniversary date

const today = new Date();

const diff = today - startDate;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

document.getElementById("daysTogether").textContent =
days + " Days";


// Random Love Reasons

const reasons = [

" u always make me smile ❤️",

" u support me every single day ❤️",

" i fucking love your smile ❤️",

" u make my life easier ❤️",

" u are my safe place ❤️",

" u da prettiest girlfriend in da world ❤️",

" cuz its you ❤️",

];

document.getElementById("reasonBtn").onclick = () => {

const random =
reasons[Math.floor(Math.random()*reasons.length)];

document.getElementById("reasonText").textContent =
random;

};


// Album Lightbox

const images =
document.querySelectorAll(".gallery img");

const lightbox =
document.getElementById("lightbox");

const lightImg =
document.getElementById("lightbox-img");

images.forEach(img=>{

img.onclick=()=>{

lightbox.style.display="flex";

lightImg.src=img.src;

}

});

lightbox.onclick=()=>{

lightbox.style.display="none";

};


// Music

const music=document.getElementById("music");

const btn=document.getElementById("musicBtn");

let playing=false;

btn.onclick=()=>{

if(!playing){

music.play();

btn.textContent="⏸ Pause Music";

playing=true;

}else{

music.pause();

btn.textContent="🎵 Play Music";

playing=false;

}

};