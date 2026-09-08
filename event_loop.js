const fs = require('fs');

console.log("Start");

setTimeout(() => {
    console.log("1st timeout")
}, 1000);

fs.readFile("./file.txt", "utf-8", (err, data) => {
    if (err) throw err;
    console.log("File reading complete - " + data)
})

Promise.resolve((res, rej) => {
    setTimeout(() => {
        console.log("1st promise")
    }, 1000);
})
setImmediate(() => {
    console.log("1st immediate")
}, 1000);

setTimeout(() => {
    console.log("2nd Timeout")
}, 1000);

process.nextTick(() => {
    console.log("next tick")
});
console.log("End")