let obj1 = { name: "Priyanshu", city: "Rohtak", class: "BCA" };
let obj2 = { 'roll no': 14166, city: "Rohtak", marks: 2379 };
let obj3 = {...obj1, ...obj2 }; // this is the spread methos it doing also same work marging
// console.log(obj3);
let obj4 = {};
obj4 = Object.assign(obj4, obj1, obj2); // this .assign method help us to marge two or more obj in another one obj
// console.log(obj4);
for (let key in obj1) {
    obj4[key] = obj1[key];
}
for (let keys in obj2) {
    obj4[keys] = obj2[keys]
}
console.log(obj4);