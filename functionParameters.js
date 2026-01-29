
//Default parameter
function random (num1, num2 = 10, num3) {
    console.log(num1 + num2 + num3);
}
random(20,30, 40)


//rest parameter
function addStrings (...arr) {
    const result = arr.reduce((prevResult, currStr) => {
        return prevResult += ` ${currStr}`
    } , "")
    return result
}
console.log(addStrings("hello", "my", "name", "is", "Dev"))


//argument object
function display () {
    const result = Array.prototype.reduce.call(arguments, (prev, curr) => {
        return prev + curr
    })
    console.log(result);
}
display(1, 2, 3, 4)