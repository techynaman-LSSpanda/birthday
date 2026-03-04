const message = "To the most beautiful girl in the world... Happy Birthday ❤️";
let index = 0;

function type(){
if(index < message.length){
document.getElementById("typing").innerHTML += message.charAt(index);
index++;
setTimeout(type,60);
}
}

type();

const btn = document.getElementById("surpriseBtn");

btn.onclick = () => {

document.querySelector(".container").style.display="none";

createSurprisePage();

startConfetti();

}


// Bigger + more hearts

const heartsContainer = document.querySelector(".hearts");

setInterval(()=>{

const heart = document.createElement("span");
heart.innerHTML = "❤";
heart.style.left = Math.random()*100 + "vw";
heart.style.fontSize = (Math.random()*30+30) + "px";

heartsContainer.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

},150);


// Create new page

function createSurprisePage(){

const page = document.createElement("div");
page.id="surprisePage";

page.style.backgroundImage="url('background.gif')";

page.innerHTML=`

<h1 class="birthdayTitle">Happy Birthday My Princess ❤️</h1>

<div class="slideshow">
<div class="slides" id="slides">

<img src="photo1.jpg">
<img src="photo2.jpg" class="photo2">
<img src="photo3.jpg">
<img src="photo4.jpg">

</div>
</div>

<div class="envelope" id="envelope">

<div class="letter">
<h2>For You ❤️</h2>
<p>
Happy Birthday my love.  
Every moment with you feels magical.  

You make my world brighter, my days happier,
and my life more beautiful.

I am so lucky to have you.  
I love you more than words can say. 💗
</p>
</div>

<div class="flap"></div>

</div>

<p class="clickText">Click the envelope 💌</p>

`;

document.body.appendChild(page);

startSlideshow();
setupEnvelope();

}


// slideshow

function startSlideshow(){

const slides = document.getElementById("slides");
const images = slides.querySelectorAll("img");

let index = 0;
const total = images.length;

setInterval(()=>{

index++;

if(index >= total){
index = 0;
}

slides.style.transform = `translateX(-${index * 100}%)`;

},3000);

}


// envelope click

function setupEnvelope(){

const envelope = document.getElementById("envelope");

envelope.addEventListener("click", ()=>{

envelope.classList.toggle("open");

createLoveHearts(envelope);

});

}


// confetti

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function startConfetti(){

for(let i=0;i<200;i++){

confetti.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height- canvas.height,
r:Math.random()*6+2
})

}

drawConfetti();

}

function drawConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

confetti.forEach(c=>{

ctx.beginPath();
ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
ctx.fill();

c.y+=3;

});

requestAnimationFrame(drawConfetti);

}
function createLoveHearts(envelope){

for(let i=0;i<15;i++){

const heart=document.createElement("div");

heart.className="loveHeart";
heart.innerHTML="💖";

heart.style.left=(Math.random()*150-75)+"px";
heart.style.top="20px";

envelope.appendChild(heart);

setTimeout(()=>heart.remove(),3000);

}

}