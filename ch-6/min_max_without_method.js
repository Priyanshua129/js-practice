let arr = [3, 1, 4, 1, 5, 9, 2, 6];
// let max = Math.max(...arr); //direct array acept nhi karta spread(...)method us ekarna padta hai
// let min = Math.min(...arr);// ya fir numbers accept karta hai like Math.min(1,2,3,4,5)
// console.log(max);
// console.log(min);
let max = arr[0];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
    if (arr[i] < min) {
        min = arr[i];
    }
}
console.log("Max value is :", max);
console.log("Min value is :", min);