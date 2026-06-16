//learn function , parameter fun
/*
// normal fun
function sum1() {
    console.log("First Fun");
}

sum1();

// parameter fun
function sum2(a, b) {

    let su = a + b;
    console.log(su);

}

sum2(2, 3);

// return Fun

function resu(a, b) {
    return a + b;
}

let s2 = resu(2, 3);

console.log(s2);

// Arrow fun

const sum3 = (a, b) => {

    console.log(a + b);
}

sum3(2, 3);

const sum4 = (a, b) => {

    console.log(a * b);
}

sum4(2, 3);   


// practies 01 

function Function(str) {

    let co = 0;
    let s1 = str.toLowerCase();
    for (let index = 0; index < str.length; index++) {

        if (s1.charAt(index) === "a" || s1.charAt(index) === "e" || s1.charAt(index) === "i" || s1.charAt(index) === "o" || s1.charAt(index) === "u") {
            co++;
        }
    }

    return co;
}


let ow = Function("omkare");
console.log(ow);  

// foreach fun for  array it is high order function (HOF)

let ar = [1, 2, 3, 4];

ar.forEach((val) => {

    console.log(val * val);
})    
// array methods flilter , map , reduce

let arr = [90, 91, 89, 45, 100];

let ar2 = arr.filter((val) => {
    return val >= 90;
})

console.log(ar2);   */

let unum = prompt("Enter a Number");

let arr = [];
let co = 0;

for (let index = 1; index <= unum; index++) {
    arr[co] = index;
    co++;

}

let su2 = arr.reduce((pre, cur) => {
    return pre + cur;
})

let pr2 = arr.reduce((pre, cur) => {
    return pre * cur;
})


console.log(arr, su2, pr2);
