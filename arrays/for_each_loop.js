// const courses = [
//     { name: "JS", fee: 2999 },
//     { name: "Python", fee: 1999 },
//     { name: "Excel", fee: 999 }
// ];
// courses.forEach(function(keys) {
//     // console.log(keys.name); // it will print only keys of names.
//     // console.log(keys.fee); // it will print only fee's keys.
//     console.log(keys);// it will print full object { name: "JS", fee: 2999 }.
// })

const courses = [
    { name: "JS", fee: 2999 },
    { name: "Python", fee: 1999 },
    { name: "Excel", fee: 999 }
];
courses.forEach((elements, index) => {
    console.log(index, ":", elements.name);
})