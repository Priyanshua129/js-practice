const cart = [
    { item: "Notebook", price: 60 },
    { item: "Pen", price: 40 },
    { item: "Bag", price: 500 }
];
let result = cart.reduce(function(total, item) {
    return total + item.price;
}, 0)
console.log(result);


// const cart = [
//     { item: "Notebook", price: 60 },
//     { item: "Pen", price: 40 },
//     { item: "Bag", price: 500 }
// ];
// let result = cart.reduce(function(acc, item) {
//     if (item.price > acc.price) {
//         return item;
//     } else {
//         return acc;
//     }
// }, cart[0])
// console.log(result);

// const cart = [
//     { item: "Bag", price: 500 },
//     { item: "Notebook", price: 600 },
//     { item: "Pen", price: 4000 }
// ];

// let mehngaItem = cart[0];

// for (let i = 1; i < cart.length; i++) {
//     if (cart[i].price > mehngaItem.price) {
//         mehngaItem = cart[i];
//     }
// }
// console.log(mehngaItem);