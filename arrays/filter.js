// const students = [
//     { name: "A", marks: 45 },
//     { name: "B", marks: 78 },
//     { name: "C", marks: 33 },
//     { name: "D", marks: 90 }
// ];
// let result = students.filter((items) => { return items.marks > 50 });
// console.log(result);

const students = [
    { name: "A", marks: 45 },
    { name: "B", marks: 78 },
    { name: "C", marks: 33 },
    { name: "D", marks: 90 }
];
let result = students.filter(function(item) {
    return (item.name === "A" || item.name === "B" && item.marks > 40);
})
console.log(result);