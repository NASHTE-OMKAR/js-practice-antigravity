//practies 01

/*let yuio = prompt("Enter a number");
let up = 0;
if (yuio >= 1 && yuio <= 100) {




    for (let index = 1; index <= yuio; index++) {
        let uo = index;
        if (index % 2 !== 0) {

            console.log(index);
            up++;



        }
    }

}

alert(up); */




// practies 02 

let u2 = prompt("Enter 1st Number ");
let u3 = prompt("Enter 2nd Number ");
let count = 0;

if (u2 > u3) {
    console.log("First is Greater");
} else if (u2 < u3) {

    console.log("Second is Greater");
}

if (u2 === u3) {

    console.log("They are equal ");
    alert("1");


} else {
    for (let index = u2; index <= u3; index++) {

        console.log(index);
        count++;

    }
    alert(count);

}







