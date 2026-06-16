const users = [
    { name: "Omkar", age: 25, city: "Pune" },
    { name: "Ali", age: 17, city: "Mumbai" },
    { name: "Maya", age: 30, city: "Delhi" }
];
/*
function createUserCard(users) {
    let res = [];
    for (const key in users) {
        if (users[key].age > 18) {
            res[key] = `${users[key].name} (${users[key].age}) from ${users[key].city} - Status : adult`;
        } else {
            res[key] = `${users[key].name} (${users[key].age}) from ${users[key].city} - Status : minor`;
        }
    }
    return res;
}

for (const element of createUserCard(users)) {
    console.log(element);
}*/

function createUserCard1(user) {

    let status = (user.age > 18) ? "adult" : "minor";


    return `${user.name} (${user.age}) from ${user.city} - Status : ${status}`;

}



let btn = document.querySelector("#user-list");
/*
for (const key in users) {
    btn.innerHTML = btn.innerHTML + `<p> ${key} </p>`;
}

let no = document.querySelectorAll("p");
let c = 0;

for (po of no) {



    po.innerText = `${users[c].name} (${users[c].age}) from ${users[c].city} - Status : adult`;

    c++;
}*/

for (const user of users) {
    const p = document.createElement("p");
    p.innerText = createUserCard1(user);
    btn.appendChild(p);
}
