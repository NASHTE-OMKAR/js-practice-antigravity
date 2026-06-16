// Question 01

function getGrade(score) {
    let grade;
    if (score >= 90) {
        grade = "A";
    } else if (score >= 80 && score <= 90) {
        grade = "B";
    } else if (score >= 70 && score <= 80) {
        grade = "C";
    } else { grade = "F"; }

    return grade;

}

console.log(getGrade(85));

// Que 02 

let arr = [1, 2, 3, 4, 5, 6];

let near = arr.map((val) => {
    let res = 0;
    if (val % 2 === 0) {
        res = val * 2;
    } else {
        res = val;
    }
    return res;
})

// que 03 

let ar2 = [1, 2, 3, 4, 5, 6];

let fitar = ar2.filter((val) => {
    return val % 2 === 0;
})

let fr = fitar.reduce((pre, curr) => {
    return pre * curr;
})