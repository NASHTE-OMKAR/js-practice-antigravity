// practies question 1

/*let marks = [85, 97, 44, 37, 76, 60];
let sum = 0;
for (let element of marks) {
    sum = sum + element;
}

let avg = sum / marks.length;
console.log(avg);



// question 2
let prices = [250, 645, 300, 900, 50];

let offer = 0.10;

for (let index = 0; index < prices.length; index++) {

    prices[index] = prices[index] - (prices[index] * offer);

}

console.log(prices);*/



// array methods 

// push , pop , concat , toString , silce , unshift, spilce

//question 3 

let com = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

com.shift();
com.splice(1, 2, "Ola");
com.push("Amazon");

console.log(com);
