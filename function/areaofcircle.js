function circle() {
    let pi = 3.14;
    let radius = 4;
    // let areaOf_Circle = (pi * (radius ** 2)); //** find square of the value */
    let areaOf_Circle = (pi * Math.pow(radius, 2)); //Math.pow also find the square of that value
    return (areaOf_Circle);
};
console.log(circle());