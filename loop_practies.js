// print all even from 1 to 100 useing loop


let n2 = prompt("enter Number");

let l2 = 0;

for (let index = 0; index <= n2; index++) {

    if (index % 2 === 0) {
        console.log(index);
        l2++;
    }

}

alert(l2);

// 2nd question 
//Guess the number

let ran = 25;
let inp = prompt("Gusess the number");
while (ran != inp) {
    inp = prompt("Gusess the number again");
}
alert("Correct Number");
console.log("Correct Number ", ran);

