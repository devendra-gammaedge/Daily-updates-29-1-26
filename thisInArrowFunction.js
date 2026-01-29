// here this contains reference of global object

// console.log(this);

function fun() {
    console.log(this);
}
// fun();

const fun1 = function () {
    console.log(this);
    
}
// fun1()


const arrowFunction = (() => {
    console.log(this);
})()


const obj = {
    id: 1,
    name: "dev",
    anotherMethod: () => this.name,
    tempMethod: function () {
        return this.name
    }
}
// console.log(obj.tempMethod())
console.log(obj.anotherMethod())