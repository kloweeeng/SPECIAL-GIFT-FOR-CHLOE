// Days Together Counter

const startDate = new Date("2026-07-03"); // Replace with your anniversary date

const today = new Date();

const diff = today - startDate;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

document.getElementById("daysTogether").textContent =
days + " Days";


// Random Love Reasons

const reasons = [

"Because you always make me smile ❤️",

"Because you support me every day ❤️",

"Because your laugh is my favorite sound ❤️",

"Because life is better with you ❤️",

"Because you're my safe place ❤️",

"Because every moment with you is magical ❤️",

"You are my greatest adventure ❤️"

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