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
async function tryCatch() {
    try {
        let value1 = await step1();
        let value2 = await step2(value1);
        let finalvalue = await step3(value2);
        console.log(`Final result = ${finalvalue}`)
    } catch (error) {
        console.log(`Error occuresd:${error}`);

    }
}
tryCatch();