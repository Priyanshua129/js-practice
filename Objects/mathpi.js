// let obje = Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(obje);
let record = {
    name: "priyanshu",
    class: "Bca",
    rollno: 14166
}
Object.getOwnPropertyDescriptor(record, "name")
Object.getOwnPropertyDescriptor(record, 'class')


Object.defineProperty(record, "name", {
        writable: false,
        enumerable: false
    })
    // Object.defineProperty(record, "class", {
    //         writable: false,
    //         enumerable: false
    //     })
    // 2 way to define multiple properties together
    // Object.defineProperties(record, {
    //         name: { writable: false, enumerable: false },
    //         class: { writable: false, enumerable: false },
    //         rollno: { writable: false, enumerable: false }
    //     })
console.log(Object.getOwnPropertyDescriptor(record, "name"))
    // console.log(Object.getOwnPropertyDescriptor(record, "class"))
for (let [keys, value] of Object.entries(record)) {

    console.log(` ${keys} : ${value}`)
}