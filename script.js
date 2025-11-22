/* let and const are block-scoped: variables exist only inside the { } block.
   var ignores block scope: it "leaks" out and can still be accessed afterwards.
   console.log() before the block → variables are not declared yet.
   console.log() inside the block → all variables declared in the block are accessible.
   console.log() after the block → let/const cannot be accessed (error), var still works. */
// strings
{
let hello = "Hello, World!";
let goodbye = "Goodbye, World!";
console.log(hello);
console.log(goodbye);
}
// 
{
const pi = 3.14;
const course = "DynamWebb"; 
console.log(pi);
console.log(course);
}

/* console.log(pi);
console.log(course); */


// 
{
var globalCount = 0;
var isEnabled = true;
console.log(globalCount);
console.log(isEnabled);
}
console.log(globalCount);
console.log(isEnabled);

// uppgf 3
// Comparisons with == and ===
console.log("'3' == 3:", '3' == 3);
console.log("'3' === 3:", '3' === 3);

// Special values
console.log("NaN === NaN:", NaN === NaN);           // false — NaN is not equal to itself
console.log("Number.isNaN(NaN):", Number.isNaN(NaN)); // true — correct way to test NaN
console.log("null == undefined:", null == undefined);   // true
console.log("null === undefined:", null === undefined); // false

// Ternary: is undefined truthy or falsy?
let maybe;
console.log("maybe is", (maybe ? "truthy" : "falsy"));

/* 
1,
'3' == 3 , type coercion makes them equal.
'3' === 3 , checks type and value, so not equal.
NaN is never equal to itself; Number.isNaN() is used to check it.
null == undefined , treated as loosely equal.
null === undefined , different types.
standalone expressions (in ternary or if parentheses) evaluate by truthiness.
2, when an expression stands alone (such as inside a ternary operator or the
parentheses of an if‑statement), JavaScript evaluates its truthiness. Values like
undefined, null, 0, NaN, "", and false are treated as falsy; everything else is truthy.
In the ternary example, 'maybe' has the value undefined, which is falsy, so the output
becomes "falsy".
3, NaN = invalid number, undefined = unassigned value, null = intentional empty value. */

// uppgf 4
function greet(name) {
    return `Hello, ${name}!`;
}

let name = "Rasmus";
console.log( greet(name) );

{
let name = "Nielsen";
console.log( greet(name) );
}

console.log( greet(name) );

/* 
1,
function 'declarations' can be called before they appear in the code,
function 'expressions' and 'arrow' functions can only be used after they are created.
I chose a function declaration for simplicity and readability.
2,
functions must be called after they exist unless they are declarations.
3,
changing the parameter 'name' only affects the function internally,
changing the global 'name' affects calls outside the block.
4,
parameters are placeholders inside functions,
variables store values in scope,
arguments are the actual values passed into the function. */