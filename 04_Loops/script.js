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

/* 

  Sum of Digits of a Number

  Description
  Write a program that takes an integer "n" as input and computes the sum of its digits. • The input number is always positive.

  Input Format
  • The input consists of a single integer n.

  Output Format
  • Print the sum of digits of n. • For JavaScript : Return the sum of digits of n instead of print.

*/

function sumOfDigits(n) {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.trunc(n / 10);
  }
  return sum;
}

/* 

  Reverse a Number

  Description
  Write a program that accepts a positive integer "n" as input and return the reverse of the number.

  Input Format
  • The input consists of a single positive integer n.

  Output Format
  • Print the reverse of n. • For Javascript : Return the reverse of n.

*/

function reverseNumber(n) {
  let rev = 0;
  let rem = 0;
  while (n > 0) {
    rem = n % 10;
    rev = rev * 10 + rem;
    n = Math.floor(n / 10);
  }
  return rev;
}

/* 

  Check if a Number is Strong

  Description
  A number is called a strong number if the sum of the factorial of its digits is equal to the number itself. Write a program that accepts a number and checks if it is a strong number • If n is a strong number, print "Yes: • Otherwise, print "No".

  Input Format
  • The input consists of a single positive integer n.

  Output Format
  • Print "Yes" if n is a strong number otherwise "No". • For Javascript : Retum the result instead of printing.

*/

function isStrongNumber(n) {
  let copy = n,
    fact = 1,
    factSum = 0,
    value;
  while (n > 0) {
    value = n % 10;
    for (let i = 1; i <= value; i++) {
      fact *= i;
    }
    factSum += fact;
    fact = 1;
    value = 0;
    n = Math.floor(n / 10);
  }
  return copy === factSum ? "Yes" : "No";
}

/* 

  Check if a Number is Automorphic

  Description
  A number is called an Automorphic number if its square ends with the number itself. For example: • 25 is Automorphic because: 25A2 = 625 • The lasttwo digits are 25 (which matches the number itself). Write a program that accepts a positive integer n and checks whether it is an Automorphic number • If n is an Automorphic number, print "Yes". • Otherwise, print "NO".

  Input Format
  • The input consists of a single positive integer n.

  Output Format
  • Print "Yes" if n is an Automorphic number otherwise print "No". • For Javascript : Return the result instead of printing.

*/

function isAutomorphic(n) {
  let copy = n,
    count = 0,
    sqrt = n * n;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  if (sqrt % Math.pow(10, count) === copy) return "Yes";
  else return "No";
}