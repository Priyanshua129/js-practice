let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log(`1`);
        resolve();
    }, 1000)
})
let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log(`2`);
        resolve();
    }, 2000)
})
let promise3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log(`3`);
        reject();
    }, 3000)
})
Promise.all([promise1, promise2, promise3])
    .then((result) => {
        console.log(`All Done:`)
    }).catch((error) => {
        console.log(`ho gya naas koni chalya`);

    })