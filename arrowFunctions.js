
/* Hoisting */

// console.log(logName);
// logName("Dev")

const logName = (name) => {
    console.log(name);
}

// console.log(greet); //undefined
// greet()

var greet = () => {
    console.log("Hello");
}


/* arrow function body */
const add = (a, b) => console.log(a + b)
add(10, 20)

const sub = ((a, b) => {
    console.log(a - b);
}) (20, 10)