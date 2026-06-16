// Step to append the string to h2 heading element text using js
// 1st step or checklist 
// A ="Acess Element"
//B ="Find Property"
//C = "Change"


// HOW ? working or Progress of A
//we find  out or know the tag, class , id


// How ? change uesing property for Next step B   for text specific
//use innerText 

let h3 = document.querySelector("h3");
console.dir(h3.innerText);

h3.innerText = h3.innerText + " I Love ";

//Practies 02 
// acess box and add some uniqe text each 
// ascess = queryselector 
// add = innertext


let divs = document.querySelectorAll(".box");
/*
divs[0].innerText = "unquie 01 ";
divs[1].innerText = "unquie 02 ";
divs[2].innerText = "unquie 03 ";*/


let idx = 0;
for (div of divs) {

    div.innerText = `unquie ${idx}`;
    idx++;
}






