/* 

    Q.1 Accept the principal amount(p), annual interest rate(r), the number of years(t), and number of times interest is compounded per year (n) write a program to calculate the compound interest. The formula to calculate compound interest is: A = px(l+r/n) (n*t) Where: A is the amount of money accumulated after n years, including interest. P is the principal amount (the initial sum of money). r is the annual interest rate (in decimal). t is the time the money is invested for in years. n is the number of times that interest is compounded per year. The compound interest is then calculated as CI=A-P. 

*/

function calculateCompoundInterest(P, r, t, n) {
  const A = P * Math.pow(1 + r / n, n * t);
  const CI = A - P;
  return CI.toFixed(2);
}

/* 

    Q.2 Accept the lengths of the three sides of a triangle, write a program to calculate the area of the triangle using Heron's formula. The formula states that if the sides of the triangle are a, b, and c, then the area A is calculated as: s = (a+b+c)12A = sqrt of s* (s-a) * (s-b)* (s-c) Where s is the semi-perimeter of the triangle.

*/

function calculateTriangleArea(a, b, c) {
  if (!(a + b <= c || b + c <= a || c + a <= b)) {
    const s = (a + b + c) / 2;
    const A = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    return A.toFixed(2);
  }
}

/* 

    Q.3 Accept the radius of a circle as float, write a program to calculate both the circumference and area of the circle. Use the following formulas: Circumference C of a circle: Area A of a circle : Tt•rA2 Where r is the radius of the circle. Hint : For getting pi value you can use Math.Pl Note: Do not use Math.pow to calculate the answer to the correct decimal place.

*/

function calculateCircleProperties(r) {
  const C = 2 * Math.PI * r;
  const A = Math.PI * (r * r);
  return [C.toFixed(2), A.toFixed(2)];
}
