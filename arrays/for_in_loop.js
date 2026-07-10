// const student = { name: "Priyanshu", course: "BCA", year: 3 };
// for (const keys in student) {
//     console.log(keys);// this print keys of object student for ex = name, course, year.
//     console.log(student[keys]); //this print values of object student. for example = Priyanshu, BCA
// }

const marks = [85, 90, 78];
for (const mark in marks) {
    console.log(mark); // it will give index values like 0,1,2. because arrays have also keys in the form of index that's why.
    console.log(marks[mark]); //it will return vales of the array
}