let add = () => {
    let aray = [2, 3, 4, 5, 6];
    let sum = 0;
    for (let i of aray) {
        sum += i + i;
    }
    console.log("sum of arr ", sum);
}
add();