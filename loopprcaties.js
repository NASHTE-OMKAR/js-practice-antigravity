// for loop , for of loop , for in loop


let length1 = 0;
for (let i = 0; i <= 3; i++) {

    console.log(i);
    alert(i);
}

// for of loop 

let str = "omakr";
for (let i of str) {

    console.log(i);
    length1++;

}

alert(length1)



// for in loop

let student = {
    name1: "Omkar",
    mark: 54,
    age: 25,
    isPass: true
};

for (let key in student) {

    console.log("Key = ", key, " and Value = ", student[key]);


}