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

// Print 'n' natural numbers using nodejs

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function naturalNumbers2() {
  rl.question("Enter a number here : ", (num) => {
    for (let i = 1; i <= Number(num); i++) {
      process.stdout.write(`${i} `);
    }
    rl.close();
  });
}

naturalNumbers2();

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

/* 

  Print All Factors of a Number

  Description
  Write a program that accepts an integer "n" as input and prints all the factors of "n". A factor of a number is an integer that divides the number evenly without leaving a remainder. The program should print each factor on a single line, space-separated, in ascending order.

  Input Format
  • The input consists of a single integer n.

  Output Format
  • Print all factors of n, space-separated, in ascending order. • For JavaScript, use process.stdout.write() for printing.

*/

function printFactors(n) {
  for (let i = 1; i <= n / 2; i++) {
    if (n % i === 0) process.stdout.write(`${i} `);
  }
  process.stdout.write(String(n));
}

/* 

  Check if a Number is Prime
  
  Description
  Write a program that accepts an integer "n" as input and checks whether it is a prime number. A prime number is a number greater than 1 that has no positive divisors other than 1 and itself. • If the number is prime, print "Prime: • Otherwise, print "Not Prime".

  Input Format
  • The input consists of a single integer n.

  Output Format
  • Print "Prime" if n is a prime number • Print "Not Prime" otherwise. • For JavaScript: Return an ans instead of printing.

*/

function isPrime(n) {
  if (n === 1) return "Not Prime";
  if (n === 2) return "Prime";
  if (n % 2 === 0) return "Not Prime";
  for (let i = 3; i <= Math.trunc(n / 2); i += 2) {
    if (n % i === 0) return "Not Prime";
  }
  return "Prime";
}

/* 

  Calculate Power of a Number
  
  Description
  Write a program that accepts two integers, a and b, as input and calculates the value of a raised to the power of b (aAb). For example, if a = 2 and b 3, the result is 8 (since 23 = 8).

  Input Format
  • The first line contains an integer A (Base number). • The second line contains an integer B (Exponent).

  Output Format
  • Print the value of AAB. • For JavaScript: Return an ans instead of printing.

*/

function calculatePower(a, b) {
  if (a === 0 && b === 0) return "Undefined";
  if (a >= Math.pow(-10, 3) && a <= Math.pow(10, 3) && b >= 0 && b <= 30) {
    return Math.pow(a, b);
  }
}

/* 

  Sum of Even and Odd Numbers in a Range
  
  Description
  Write a program that accepts two integers start and end as input and calculates:
  1. The sum of all even numbers within the range [start, end] (inclusive). 
  2. The sum of all odd numbers within the range [start, end] (inclusive). • . If start is greater than end, swap the values before calculating the sum.

  Input Format
  • The first line contains an integer start(Lower bound of range). 
  • The second line contains an integer end (Upper bound of range).

  Output Format
  • Print the sum of even numbers first. 
  • Print the sum of odd numbers next. 
  • For JavaScript: Return an array containing two numbers—the sum of even numbers first, followed by the sum of odd numbers.

*/

function sumEvenOddInRange(start, end) {
  if (start > end) [start, end] = [end, start];
  let evenSum = 0,
    oddSum = 0;
  if (!(start >= 0 && end <= Math.pow(10, 3))) return [evenSum, oddSum];
  for (let i = start; i <= end; i++) {
    if (i % 2 === 0) evenSum += i;
    else oddSum += i;
  }
  return [evenSum, oddSum];
}

/* 

  ISBN Number

  Description: An ISBN (International Standard Book Number) is a unique 10-digit number assigned to books. The ISBN is valid if the sum of its digits, each multiplied by its position (1 to 10), is divisible by 11.

  Example:
  • Input 020131452
  • Output Invalid ISBN

  Explanation: The sum of the digits multiplied by their positions is not divisible by 11.

  • Input 0471958697
  • Output Valid ISBN

  Explanation: (Oxl + + + ... + is divisible by 11.

  Hint: Use a loop to multiply each digit by its respective position and check
  divisibility by 11.

*/

function checkISBN(isbn) {
  let count = 0,
    copy = isbn,
    sum = 0;
  while (isbn > 0) {
    count++;
    isbn = Math.floor(isbn / 10);
  }
  if (count !== 10) return `Invalid ISBN`;
  for (let i = 1; i <= count; i++) {
    let digit = Math.floor(copy / Math.pow(10, count - i));
    sum += digit * i;
    copy = copy % Math.pow(10, count - i);
  }

  return sum % 11 === 0 ? "Valid ISBN" : "Invalid ISBN";
}

/* 

  HCF/GCD

  Description: The Highest Common Factor (HCF) or Greatest Common Divisor (GCD) of two numbers is the largest number that divides both numbers without leaving a remainder.

  Example:
  - Input: a = 12, b = 1,
  - Output: 6

  - Explanation: Factors of 12: {1,2,3,4,6,12}, Factors of 18: {1,2,3,6,9,18}.
  - Common factors: {1,2,3,6}. The highest is 6.

  Hint: Use the Euclidean algorithm: GCD(a, b) = GCD(b, a % b).

*/

function findHCF(a, b) {
  while (b > 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/* 

  Harshad Number

  Description: A number is a Harshad number if it is divisible by the sum of its digits.

  Example:
  - Input: 18
  - Output: Harshad Number

  - Explanation: Sum of digits (1 + 8) = 9, and 18 is divisible by 9.

  Hint: Extract digits using modulo (%) and integer division (//).

*/

function checkHarshed(num) {
  if (num % ((num % 10) + Math.trunc(num / 10)) === 0) return "Harshad Number";
  return "Not a Harshad Number";
}

/* 

  Perfect Square

  Description: A number is a perfect square if it is the square of an integer.

  Example:
  - Input: 25
  - Output: Perfect Square

  - Explanation: 5 × 5 = 25.

  Hint: Use sqrt(N), check if it’s an integer.

*/

function perfectSquare(num) {
  if (!(Number.isInteger(num) && num >= 0)) return "Invalid Input!";
  return Number.isInteger(Math.sqrt(num))
    ? "Perfect Square"
    : "Not a Perfect Square";
}

/* 

  Abundant Number

  Description: A number is abundant if the sum of its proper divisors is greater than the number itself.

  Example:
  - Input: 12
  - Output: Abundant Number

  - Explanation: Proper divisors: 1, 2, 3, 4, 6 → Sum = 16 (greater than 12).

  Hint: Use a loop to find proper divisors.

*/

function isAbundant(num) {
  let sum = 0;
  for (let i = 1; i <= num / 2; i++) {
    if (num % i === 0) sum += i;
  }
  return sum > num ? "Abundant" : "Not an Abundant Number";
}

/* 

  Fibonacci Series

  Description: Print Fibonacci series up to N terms using a loop.

  Example:
  - Input: N = 6
  - Output: 0, 1, 1, 2, 3, 5

  Hint: Use a loop and store previous two numbers.

*/

function fibonacci(num) {
  let a = 0,
    b = 1;
  console.log(a, b);
  for (let i = 0; i <= num; i++) {
    console.log(a + b);
    b = a + b;
    a = b - a;
  }
}
