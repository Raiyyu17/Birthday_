function showSurprise(){

document.getElementById("surprise").style.display="block";

confetti();

}

function confetti(){

for(let i=0;i<150;i++){

let conf=document.createElement("div");

conf.style.position="fixed";
conf.style.width="10px";
conf.style.height="10px";
conf.style.backgroundColor="hsl(" + Math.random()*360 + ",100%,50%)";
conf.style.left=Math.random()*100+"vw";
conf.style.top="-10px";

document.body.appendChild(conf);

let fall=setInterval(()=>{
conf.style.top=parseFloat(conf.style.top)+5+"px";
},20);

setTimeout(()=>{
clearInterval(fall);
conf.remove();
},3000);

}
}