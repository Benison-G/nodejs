require('dotenv').config();
const crypto = require("crypto");
const fs = require("fs");

fs.readFile("./file.txt", (err, data) => {
  if (err) throw err;
  console.log(data.toString());
});

/**
 * All the below statements will be assigned with different threads in the thread pool and will be executed in parallel. 
 * The order of completion is not guaranteed.
 */

crypto.pbkdf2("password", "salt", 500000, 64, "sha512", (err, derivedKey) => {
  if (err) throw err;
  console.log("1st crypto operation completed");
});

crypto.pbkdf2("password", "salt", 500000, 64, "sha512", (err, derivedKey) => {
  if (err) throw err;
  console.log("2nd crypto operation completed");
});
crypto.pbkdf2("password", "salt", 500000, 64, "sha512", (err, derivedKey) => {
  if (err) throw err;
  console.log("3rd crypto operation completed");
});
crypto.pbkdf2("password", "salt", 500000, 64, "sha512", (err, derivedKey) => {
  if (err) throw err;
  console.log("4th crypto operation completed");
});

crypto.pbkdf2("password", "salt", 500000, 64, "sha512", (err, derivedKey) => {
  if (err) throw err;
  console.log("5th crypto operation completed");
});


console.log(process.env.UV_THREADPOOL_SIZE); // Default value is 4. You can change it to 1, 2, 3, 4, 5, 6, 7, or 8. The maximum value is 128.