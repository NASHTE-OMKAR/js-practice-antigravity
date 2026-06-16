const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 }
];


let productse;
let prid;

function filterProducts() {
    let maxprice = document.querySelector("#max-price").valueAsNumber;
    console.log(maxprice);

    productse = document.querySelectorAll(".product");

    for (produt of productse) {
        let dataid = Number(produt.getAttribute("data-id"));
        for (const pro of products) {

            if (pro.id === dataid) {

                produt.innerText = pro.price <= maxprice ? `${pro.name} - ${pro.price}` : "[Hidden]";


            }



        }

    }



}

