// ===============================
// Mouse Glow
// ===============================

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(
".section, .skill-card, .software-card, .project-card, .timeline-item, .contact-box");

function reveal(){

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("show");
            item.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active");

}

});

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

// ===============================
// Hero Typing Effect
// ===============================

const roles=[

"Creative Designer",

"Web Developer",

"Content Creator",

"Video Editor"

];

const roleContainer=document.querySelector(".roles");

let roleIndex=0;

function typing(){

roleContainer.innerHTML=roles[roleIndex];

roleIndex++;

if(roleIndex>=roles.length){

roleIndex=0;

}

}

typing();

setInterval(typing,2500);

// ===============================
// GitHub Projects Loader
// ===============================

const username = "zenitsu2404";

fetch(`https://api.github.com/users/zenitsu2404/repos?sort=updated`)

.then(res=>res.json())

.then(data=>{

const container=document.getElementById("github-projects");

container.innerHTML="";

data.slice(0,6).forEach(repo=>{

container.innerHTML+=`

<div class="project-card fade-up">

<h3>${repo.name}</h3>

<p>${repo.description || "No description available."}</p>

<a href="${repo.html_url}" target="_blank">

View Project →

</a>

</div>

`;

});

});

// ===============================
// Navbar Background On Scroll
// ===============================

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>80){

navbar.style.background="rgba(20,25,45,.8)";

navbar.style.boxShadow="0 0 35px rgba(90,170,255,.3)";

}else{

navbar.style.background="rgba(255,255,255,.08)";

navbar.style.boxShadow="0 0 25px rgba(70,145,255,.25)";

}

});

// ===============================
// Floating Particles
// ===============================

for(let i=0;i<25;i++){

let particle=document.createElement("span");

particle.className="particle";

particle.style.left=Math.random()*100+"vw";

particle.style.animationDuration=(6+Math.random()*6)+"s";

particle.style.animationDelay=Math.random()*5+"s";

document.body.appendChild(particle);

}