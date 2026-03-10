let allowedName="bhumika";
let page=1;
let titles=["A Little Angel Arrived","Happiness Grew","A Star Was Growing","A Smile Started Shining","Joy Everywhere","Dreams Began","Someone Special","A Colorful Life","Sweet Moments","A Bright Journey","A Shining Heart","Precious Soul","Beautiful Story","Unforgettable Smile","Magical Smile","Truly Special","Your 17th Chapter"];
let wishes=["The day you turned 1 the world received a little angel.","At 2 your smile started making everyone happy.","At 3 the world became brighter.","At 4 happiness followed you.","At 5 laughter surrounded you.","At 6 dreams slowly began.","At 7 you became someone special.","At 8 life became colorful.","At 9 sweetness filled your world.","At 10 your journey shined brighter.","At 11 your heart started glowing.","At 12 you became precious.","At 13 your story became beautiful.","At 14 you became unforgettable.","At 15 magic followed your smile.","At 16 you became truly special.","This year now you are 17 and even from far away my heart celebrates you."];

// LOGIN
function checkName(){
let name=document.getElementById("nameInput").value.toLowerCase();
if(name===allowedName){
document.getElementById("music").play();
loginPage.classList.add("hidden");
flowerPage.classList.remove("hidden");
}else alert("This surprise is not for you ❤️");
}

// FLOWER
function openFlower(){flowerPage.classList.add("hidden");birthdayPage.classList.remove("hidden");showWish();}

// BIRTHDAY WISHES
function showWish(){
const titleEl=document.getElementById("ageTitle");
const wishEl=document.getElementById("wishText");
const effectArea=document.getElementById("effectArea");
titleEl.innerText=titles[page-1];
wishEl.innerText=wishes[page-1];
effectArea.innerHTML="";
let icons=["🎈","🎊","⭐","🌸","🎁","✨","🎉","🌈","🍭","💖","🎂","💎","🎶","🌺","💫","🌟","🌹"];
let icon=icons[page-1];
for(let i=0;i<30;i++){
let el=document.createElement("span");
el.innerText=icon;
el.style.position="absolute";
el.style.left=Math.random()*90+"%";
el.style.bottom="0";
effectArea.appendChild(el);
el.animate([{transform:"translateY(0) rotate(0deg)",opacity:1},{transform:`translateY(-${200+Math.random()*100}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:2500+Math.random()*1000,iterations:1,easing:"ease-out"});
}
}

// NEXT PAGE
function nextPage(){
  page++;
  if(page<=17) showWish();
  else {
    birthdayPage.classList.add("hidden");
    slideshowPage.classList.remove("hidden");
    startSlideshow();
  }
}

// SLIDESHOW
let slideIndex=0;
function startSlideshow(){
const slides=document.querySelectorAll("#slideshow .slide");
slides.forEach(s=>s.classList.remove("active"));
slides[slideIndex].classList.add("active");
setInterval(()=>{
slides[slideIndex].classList.remove("active");
slideIndex=(slideIndex+1)%slides.length;
slides[slideIndex].classList.add("active");
},3000);
}

function openLetter(){slideshowPage.classList.add("hidden");letterPage.classList.remove("hidden");openPaper();}

// LOVE LETTER
function openPaper(){
let letterText=`My Dearest ❤️,

Do you remember the first time we met playing carrom? 
Those two days made my heart yours. 
I never imagined love could start this quickly 🌸.

Your birthday was on 8 January and I missed it this year… 
but distance can’t stop me from celebrating the most amazing person in my life.

So today, I made this little surprise 🎁 just for you. 
Every time you see it, remember: 
You are loved deeply, more than words can say 💖.`;
document.querySelector(".letterText").innerHTML="";
typeWriter(letterText, document.querySelector(".letterText"),40);
}

// LOVE STORY
function openStory(){
letterPage.classList.add("hidden");
storyPage.classList.remove("hidden");
let storyText=`It all started with a simple game of carrom. 
Two days were enough to make me fall for you 💕. 
Even if I missed your birthday this year, 
my heart has always been with you ❤️.

Every moment with you made me realize, 
I want you in my life forever. 
And today, with this little surprise, 
I hope you see how deeply I care 🌹.

Now, I have one final question for you… 💍`;
document.getElementById("chatText").innerHTML="";
typeWriter(storyText, document.getElementById("chatText"),40);
}

// TEDDY
function openTeddy(){storyPage.classList.add("hidden");teddyPage.classList.remove("hidden");}

// PROPOSAL
function openProposal(){teddyPage.classList.add("hidden");proposalPage.classList.remove("hidden");}

// Proposal buttons
function yes(){proposalPage.classList.add("hidden");yesPage.classList.remove("hidden");typeWriter("I love you ❤️", document.getElementById("yesText"),100);fireworks();}
function no(){proposalPage.classList.add("hidden");maybePage.classList.remove("hidden");typeWriter("Waiting for you 🌸", document.getElementById("maybeText"),100);}

// Floating hearts & petals
setInterval(()=>{let h=document.createElement("div");h.className="heart";h.innerText="❤️";h.style.left=Math.random()*100+"vw";document.body.appendChild(h);setTimeout(()=>h.remove(),6000)},400);
setInterval(()=>{let p=document.createElement("div");p.className="petal";p.innerText="🌹";p.style.left=Math.random()*100+"vw";document.body.appendChild(p);setTimeout(()=>p.remove(),8000)},700);

// Heart explosion
function heartExplosion(e){for(let i=0;i<10;i++){let h=document.createElement("div");h.innerText="💖";h.style.position="fixed";h.style.left=e.clientX+"px";h.style.top=e.clientY+"px";h.style.fontSize="20px";document.body.appendChild(h);setTimeout(()=>h.remove(),1000);}}

// Typing
function typeWriter(text,element,speed){let i=0;function type(){if(i<text.length){element.innerHTML+=text.charAt(i);i++;setTimeout(type,speed)}}type()}

// Shooting stars
setInterval(()=>{let star=document.createElement("div");star.className="shootingStar";star.innerText="✨";star.style.left=Math.random()*100+"vw";star.style.top=Math.random()*50+"vh";document.body.appendChild(star);star.animate([{transform:"translateX(0) rotate(0deg)",opacity:1},{transform:"translateX(500px) rotate(360deg)",opacity:0}],{duration:2000});setTimeout(()=>star.remove(),2000)},2000);

// Balloons
setInterval(()=>{let b=document.createElement("div");b.className="balloon";b.innerText="🎈";b.style.left=Math.random()*100+"vw";document.body.appendChild(b);b.animate([{transform:"translateY(0)"},{transform:"translateY(-600px)"}],{duration:8000});setTimeout(()=>b.remove(),8000)},3000);

// Fireworks
function fireworks(){for(let i=0;i<30;i++){let f=document.createElement("div");f.className="shootingStar";f.innerText="💖";f.style.left=Math.random()*100+"vw";f.style.top=Math.random()*50+"vh";document.body.appendChild(f);f.animate([{transform:"scale(0) translateY(0)",opacity:1},{transform:"scale(2) translateY(-200px)",opacity:0}],{duration:1500});setTimeout(()=>f.remove(),1500);}}

// Music visualizer
const audio=document.getElementById("music");
const visualizer=document.getElementById("visualizer");
const audioCtx=new (window.AudioContext || window.webkitAudioContext)();
const analyser=audioCtx.createAnalyser();
const source=audioCtx.createMediaElementSource(audio);
source.connect(analyser);
analyser.connect(audioCtx.destination);
analyser.fftSize=64;
const bufferLength=analyser.frequencyBinCount;
const dataArray=new Uint8Array(bufferLength);
for(let i=0;i<bufferLength;i++){
    const bar=document.createElement("div");
    bar.className="bar";
    visualizer.appendChild(bar);
}
function animateBars(){
    requestAnimationFrame(animateBars);
    analyser.getByteFrequencyData(dataArray);
    const bars=document.querySelectorAll("#visualizer .bar");
    bars.forEach((bar,i)=>{
        let scale=(dataArray[i]/255)*100 + 10;
        bar.style.height=scale+"px";
    });
}
animateBars();
document.body.addEventListener('click',()=>{if(audioCtx.state==='suspended'){audioCtx.resume();}});