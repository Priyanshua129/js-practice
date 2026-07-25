let obj = {
    name: "Priyanshu",
    class: "BCA",
    rollNO: 14166
}
console.log(`Name is ${obj.name},Class is ${obj.class}, and rollno is ${obj.rollNO} `);
for (let keys in obj) {

    console.log(keys);
    console.log(obj[keys]);
}
// for (let keys in obj) {
//     console.log(`key is:${keys} and Value is:${obj[keys]}`);

// }