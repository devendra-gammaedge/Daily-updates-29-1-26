const globalVar = 1;

function outer() {
    const first = "1st";

    console.log(first);

    const inner1 = (function () {
        const second = "2nd";

        console.log(first, second);

        function inner2() {
            const thrid = "3rd";

            console.log(first, second, thrid);
            
        }

        inner2();
    }) ()
}

outer();