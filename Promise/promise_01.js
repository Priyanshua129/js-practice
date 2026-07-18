 const promise = new Promise((resolve, reject) => {
     setTimeout(function() {
         console.log("Data mil gaya");
         resolve()
     }, 2000)
 })
 promise.then()