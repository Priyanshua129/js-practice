function step1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Step 1 is complete ');
            resolve(5);
        }, 1000)
    })
}

function step2(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Step 2 data mil gaya ', data);
            resolve(data * 2);
        }, 1000)
    })
}

function step3(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Step 3 data recieved ', data);
            if (data > 15) {
                reject(`value is large in the step 3`);
            } else {

                resolve(data + 10);
            }
        }, 1000)
    })
}
step1().then((value1) => step2(value1))
    .then((value2) => step3(value2))
    .then((finalVlaue) => {
        console.log(` final result = ${finalVlaue}`);
    })
    .catch((error) => {
        console.log(`Error occure: Data is greater than 15 `)
    })