const text = [
"Web Developer",
"CSE Student",
"GATE Aspirant",
"Problem Solver"
];

let i = 0;
let j = 0;
let deleting = false;

function typeEffect(){

let current = text[i];

if(!deleting){
document.getElementById("typing").innerHTML =
current.substring(0,j+1);
j++;

if(j===current.length){
deleting=true;
setTimeout(typeEffect,1500);
return;
}
}
else{
document.getElementById("typing").innerHTML =
current.substring(0,j-1);
j--;

if(j===0){
deleting=false;
i=(i+1)%text.length;
}
}

setTimeout(typeEffect,deleting?50:100);
}

typeEffect();