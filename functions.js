/* Hoisting  */

// console.log(f);
// console.log(fun);

// f()
// fun()
const fun = function f() {
    console.log("Hello");
}
console.log(fun);
// console.log(f);
fun()
// f()

/* IIFE */

const add = (function(a, b) {
    console.log(a + b);
}) (1, 2)
