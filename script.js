// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);
});


// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });

    });

});


// ==========================
// SURPRISE POPUP
// ==========================

const popup=document.getElementById("popup");

document.getElementById("surpriseBtn").onclick=()=>{

popup.style.display="flex";

confettiExplosion();

fireworks();

}

document.getElementById("close").onclick=()=>{

popup.style.display="none";

}


// ==========================
// FLOATING HEARTS
// ==========================

// ==========================
// CONFETTI
// ==========================

function confettiExplosion(){

for(let i=0;i<150;i++){

const conf=document.createElement("div");

conf.style.position="fixed";

conf.style.width="10px";
conf.style.height="10px";

conf.style.left=Math.random()*100+"vw";

conf.style.top="-20px";

conf.style.background=`hsl(${Math.random()*360},100%,50%)`;

conf.style.borderRadius="50%";

conf.style.pointerEvents="none";

document.body.appendChild(conf);

let y=0;

let rotate=Math.random()*360;

const speed=2+Math.random()*5;

const fall=setInterval(()=>{

y+=speed;

rotate+=5;

conf.style.transform=
`translateY(${y}px) rotate(${rotate}deg)`;

if(y>window.innerHeight){

clearInterval(fall);

conf.remove();

}

},20);

}

}


// ==========================
// SIMPLE FIREWORKS
// ==========================

function fireworks(){

for(let i=0;i<25;i++){

const spark=document.createElement("div");

spark.style.position="fixed";

spark.style.width="8px";
spark.style.height="8px";

spark.style.borderRadius="50%";

spark.style.background=`hsl(${Math.random()*360},100%,60%)`;

spark.style.left="50%";
spark.style.top="50%";

document.body.appendChild(spark);

const angle=Math.random()*360;

const distance=150+Math.random()*250;

const x=Math.cos(angle*Math.PI/180)*distance;

const y=Math.sin(angle*Math.PI/180)*distance;

spark.animate([

{
transform:"translate(0,0)",
opacity:1
},

{
transform:`translate(${x}px,${y}px)`,
opacity:0
}

],{

duration:1800,

easing:"ease-out"

});

setTimeout(()=>{

spark.remove();

},1800);

}

}


// ==========================
// GALLERY ZOOM
// ==========================

document.querySelectorAll(".gallery img").forEach(img=>{

img.onclick=()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.inset="0";
overlay.style.background="rgba(0,0,0,.95)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.zIndex="99999";

const image=document.createElement("img");

image.src=img.src;

image.style.maxWidth="90%";
image.style.maxHeight="90%";
image.style.borderRadius="20px";

overlay.appendChild(image);

overlay.onclick=()=>overlay.remove();

document.body.appendChild(overlay);

}

});


// ==========================
// TYPING EFFECT
// ==========================

const title=document.querySelector(".hero-content p");

const text=title.innerText;

title.innerText="";

let i=0;

function typing(){

if(i<text.length){

title.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,45);

}

}

typing();


// ==========================
// SCROLL FADE
// ==========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity=0;

sec.style.transform="translateY(80px)";

sec.style.transition="1s";

observer.observe(sec);

});


// ==========================
// END
// ==========================
// ==========================
// MUSIC BUTTON
// ==========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (isPlaying) {
        music.pause();
        musicBtn.innerHTML = "🎵";
    } else {
        music.play();
        musicBtn.innerHTML = "🔊";
    }

    isPlaying = !isPlaying;

});

// ==========================
// CAKE CLICK
// ==========================

const cake = document.getElementById("cake");

cake.addEventListener("click", () => {

    alert("🎉 Happy Birthday Ambika ❤️\n\nFrom Tilak");

    confettiExplosion();

    fireworks();

});

// ==========================
// COUNTDOWN
// ==========================

// 👇 Yaha birthday ki date change karna

const birthday = new Date("2026-06-29T00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const gap = birthday - now;

    const days = Math.floor(gap / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (gap % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (gap % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (gap % (1000 * 60)) /
        1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);
// Animated Stars

const stars=document.getElementById("stars-container");

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

star.style.animationDuration=(1+Math.random()*3)+"s";

stars.appendChild(star);

}
// =======================
// Falling Flower Petals
// =======================

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="💮";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=
(6+Math.random()*6)+"s";

petal.style.fontSize=
(20+Math.random()*20)+"px";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},12000);

}

setInterval(createPetal,700);

// =============================
// Cursor Glow
// =============================

const glow=document.createElement("div");

glow.id="cursorGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});
// =========================
// Hero Slideshow
// =========================

const heroSlide=document.getElementById("heroSlide");

const images=[

"assets/hero.jpg",
"assets/photo1.jpg",
"assets/photo2.jpg",
"assets/photo3.jpg",
"assets/photo4.jpg",
"assets/photo5.jpg",
"assets/photo6.jpg",
"assets/photo7.jpg"

];

let currentImage=0;

setInterval(()=>{

heroSlide.classList.add("fadeOut");

setTimeout(()=>{

currentImage++;

if(currentImage>=images.length){

currentImage=0;

}

heroSlide.src=images[currentImage];

heroSlide.classList.remove("fadeOut");

heroSlide.classList.add("fadeIn");

},1000);

},4000);
// ======================
// Netflix Intro
// ======================

const intro=document.getElementById("intro");

const introText=document.getElementById("introText");

const messages=[

"A Small Surprise...",

"For",

"Amba Mata 🤍",

"Happy Birthday 🎉"

];

let msg=0;

const change=setInterval(()=>{

msg++;

if(msg<messages.length){

introText.innerHTML=messages[msg];

}

},1800);

setTimeout(()=>{

clearInterval(change);

intro.style.opacity="0";

setTimeout(()=>{

intro.style.display="none";

},1500);

},7500);
document.getElementById("cake").addEventListener("click", () => {
  alert("🎉 Happy Birthday Ambika! Wish granted ❤️");
});