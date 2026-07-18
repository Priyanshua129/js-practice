let random = Number(Math.random().toFixed(2));
let promise = new Promise((resolve, reject) => {
    if (random > 0.5) {
        resolve(random)
    } else {
        reject(random)
    }
})
promise
    .then((value) => {
        console.log(`${value} is greater than 0.5`)
    }).catch((error) => {
        console.log(`${error} less than 0.5`)
    }).finally(function() {
        console.log('operation complete')
    })