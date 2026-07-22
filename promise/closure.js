// what is closure: a closure in js is created when a funciton remember AND access variable from its outerscope , even after outer function has finished executing ....
// what is lexical scope: lexical scope is the ability of the js engine to search for the varialbe from its parent scope 

// function outer(){
//     let count=10;
//     function inner(){
//         console.log(count);
//         count++;      
//     }
// inner();

// }

function outer(){
    let count=10;
    // console.log(count);
    
    function inner(){
        console.log(count);
        count++ 
    }
     return inner
}
let out=outer()
out()
out()
out()
out()