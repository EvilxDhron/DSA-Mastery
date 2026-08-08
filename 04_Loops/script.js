/* 

    Print Natural Numbers from 1 to N
    
    Description
    Given an integer n, print all natural numbers from 1 to n.

    Input Format
    • The input consists of a single integer n.

    Output Format
    • Print all natural numbers from 1 to n, separated by a single space. • For
    JavaScript, use process.stdout.write(). 

*/

function naturalNumbers(n) {
  for (let i = 1; i <= n; i++) {
    process.stdout.write(`${i} `);
  }
}

/* 

    Print Natural Numbers from N to 1
    
    Description
    Given an integer n, print all natural numbers starting from n down to 1.

    Input Format
    • The input consists of a single integer n.

    Output Format
    • Print all natural numbers from nto 1, separated by a single space. • For
    JavaScript, use process.stdout.write().

*/

function printNumbers(n) {
  for (let i = n; i >= 1; i--) {
    process.stdout.write(`${i} `);
  }
}

/* 

    Sum Up to N Terms
    
    Description
    Write a program that accepts an integer "n" and calculates the sum of the first "n" natural numbers. Natural numbers Start from 1 and go up to "n".

    Input Format
    • The input consists of a single integer n.

    Output Format
    • Print the sum of the first n natural numbers. • For Javascript : return the sum
    instead of printing.

*/

function sumUpToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

/* 

    Factorial of a Number

    Description
    Write a program that accepts an integer "n" as input and calculates the factorial of "n: The factorial of a non-negative integer "n" is the product of all positive integers less than or equal to "n": n! = nx (n-1) x (n-2) x x2x1 • The factorial of O is defined as 1 O! = 1. print your Answer.

    Input Format
    • The input consists of a single integer n.

    Output Format
    • Print the factorial of n. • For Javascript : return the factorial of n instead of
    printing.

*/

function factorial(n) {
    let fact = 1;
    if (n === 0) {
        console.log(fact);
        return;
    }
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    console.log(fact);
}