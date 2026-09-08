const fs = require("fs");
const process = require("process")

console.log("Start")

setImmediate(() => {
    console.log("1st Set Immediate callback")
})

setTimeout(() => {
    console.log("1st Set timeout callback")
}, 0);

Promise.resolve().then(() => console.log("promise"))

fs.readFile("./test.txt", "utf-8", () => {
    // This runs last as the node loop is at poll, hence executes next phase i.e check phase
    setTimeout(() => {
        console.log("2nd Set timeout callback")
    }, 0);
    process.nextTick(() => console.log("2nd next tick"))

    setImmediate(() => {
        console.log("2nd Set immediate callback")
    });
})

process.nextTick(() => console.log("1st next tick"))

function printA() {
    console.log("Print A function")
}

printA();

console.log("Last line of the code")