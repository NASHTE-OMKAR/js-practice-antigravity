//practies question 01 
/*
let studentName = ["om", "kar", "john", "trump", "kay"];

let ch = prompt("Enter Your Name").toLowerCase();
let fi = false;

for (let element of studentName) {
    if (element == ch) {

        console.log("Student Enrolled")
        fi = true;
    }
}

if (!fi) {
    console.log("Not Found");
}*/

//praties 02

/*
let items = [10, "hello", 25, true, "JS", null, "world"];
let numOnly = [], letOnly = [];
let couNum = 0, couLet = 0, couSt = 0;


for (let element of items) {
    if (typeof (element) === "number") {

        numOnly[couNum] = element;


        couNum++;

    } else if (typeof (element) === "string") {
        letOnly[couLet] = element;


        if (element.length >= 3) {
            couSt++;
        }
        couLet++;
    }

}

console.log(numOnly, letOnly);
console.log(`Total Number Of String Letter has More Than 3 Words is ${couSt}`);

*/

// practies 03

let userin = prompt("Enter your Name");
let space = false;
let startlet = Number(userin.charAt(0));
console.log(startlet);

for (let index = 0; index < userin.length; index++) {

    if (userin.charAt(index) === " ") {
        space = true;
        break;
    }
}

if ((userin.length >= 5) && (typeof (startlet) !== "number") && !space) {
    console.log("Valid User Name")
} else {

    console.log("Not Valid");
}
