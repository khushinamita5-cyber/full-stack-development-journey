let promise = new Promise((resolve, reject) => {
    console.log("Promise is pending");

    let success = true;

    if (success) {
        resolve("Promise fulfilled");
    } else {
        reject("Promise rejected");
    }
});

console.log(promise);
