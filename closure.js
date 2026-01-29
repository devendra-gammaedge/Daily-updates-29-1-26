/* It is function that remembers and access the outer functions
variable even if had been retured or completed its execution*/

function outer(x) {
    return (function inner(y) {
        console.log(x + y);
    })(2)
}
outer(1);


console.log((function (outerPara) {
    const outerVar = 100;

    const innerGreeting = function () {
        console.log("Hello");
    }

    function inner(innerPara) {
        innerGreeting();
        return outerVar + outerPara + innerPara;
    }
    return inner(20);
}) (10));