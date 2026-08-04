/* Increment & Decrement Operators */

/* 

// Q.1 ❓ 
let i = 11;
i = i++ + ++i;
console.log(i);     // Output -> 24

// Q.2 ❓ 
let a = 11, b = 22, c;
c = a + b + a++ + b++ + ++a + ++b;
console.log('a = ' + a);    // Output -> 13
console.log('b = ' + b);    // Output -> 24
console.log('c = ' + c);    // Output -> 103

// Q.3 ❓ 
let j = 0;
j = j++ - --j + ++j - j--;
console.log(j);     // Output -> 0

// Q.4 ❓ 
let d = true;
d++;
console.log(d);

*/

/* Complex Increment & Decrement Operators */

/* 

// Q.5 ❓ 
let i = 1, j = 2, k = 3;
let t = i-- - j-- - k--;
console.log('i = ' + i);    // Output -> 0
console.log('j = ' + j);    // Output -> 1
console.log('k = ' + k);    // Output -> 2
console.log('m = ' + t);    // Output -> -4

// Q.6 ❓ 
let a = 1, b = 2;
console.log(--b - ++a + ++b - --a);     // Output -> 0

// Q.7 ❓ 
let m = 19, n = 29, o;
o = m-- - m++ + --n - ++n + --m - n-- + ++m - n++;
console.log('m = ' + m);
console.log('n = ' + n);
console.log('o = ' + o);

*/

/* Syntax Errors & Logical Issues */

/* 

// Q.8 ❓
let i = 11;
let j = --(i++);    // Output -> 🚫 Uncaught SyntaxError: Invalid left-hand side expression in prefix operation

// Q.9 ❓
let m = 0, n = 0;
let p = --m * --n * n-- * m--;
console.log(p);     // Output -> 1

// Q.10 ❓
let a = 1;
a = a++ + ++a * --a - a--;
console.log(a);     // Output -> 5

// Q.11 ❓
let l = 11++;       // Output -> 🚫 Uncaught SyntaxError: Invalid left-hand side expression in postfix operation

// Q.12 ❓
let b = 0, c = 0;
console.log(--b * b++ * ++c * c++);     // Output -> 1 

*/