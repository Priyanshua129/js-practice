let obj1 = { name: "Priyanshu", city: "Rohtak", class: "BCA" };
let obj2 = { roll_no: 14166, city: "Rohtak", marks: 2379 };
// let obj3 = {...obj1, ...obj2 }; // this is the spread methos it doing also same work marging
// console.log(obj3);
let obj4 = {};
obj4 = Object.assign(obj4, obj1, obj2); // this .assign method help us to marge two or more obj in another one obj
// console.log(obj4);
// for (let [key] of Object.entries(obj1)) {
//     obj4[key] = obj1[key];
// }
for (let value in obj2) {
    obj4[value] = obj2[value]
}
console.log(obj4);