/* 

    Q.1 Problem Statement: Indian Currency Notes Breakdown You need to write a program where the user inputs an amount in Indian Rupees, and the program should output the number of currency notes required to make up that amount using the largest denominations first. Denominations Available (Indian Rupees): *2000, *500 *200, *100, *50, 

    Example 1:
    
        Input: 
        Amount 4327

        Output:
        ₹2000 x 2
        ₹500 x 0
        ₹200 x 1
        ₹100 x 1
        ₹50 x 0
        ₹20 x 2
        ₹10 x 0
        ₹5 x 1
        ₹2 x 1
        ₹1 x 0

*/

function notesBreakdown(amount) {
  if (amount <= 0) return;
  const noteArr = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
  for (let i of noteArr) {
    let note = 0;
    note = Math.trunc(amount / i);
    console.log(`₹${i} x ${note}`);
    amount %= i;
  }
}

notesBreakdown(327);

/* 

    2. Write a program to accept rating of the movie as double and Movie name as String. Check and print the category of movie based on rating.

        Example -

        INPUT
        4.9
        RRR
        OP - RRR is a super Hit. 
        
*/

function movieCategory(ratings, name) {
  if (ratings < 0 || ratings > 5) return;
  if (ratings >= 4.6) console.log(`${name} is a Super Hit.`);
  else if (ratings >= 3.5) console.log(`${name} is a Hit.`);
  else if (ratings >= 2.1) console.log(`${name} is a Semi-hit.`);
  else if (ratings >= 0.0) console.log(`${name} is a Flop.`);
}
movieCategory(4.9, "RRR");

/* 

    Q.3 Write a program to calculate the salary of an Employee.

*/

function calcSalary(Gender, Exp, Edu) {
    if(typeof Gender != 'string' || typeof Exp !== 'number' || typeof Edu !== 'string'){
        console.error("Not a valid input!");
        return;
    }

    Gender = Gender.trim().toLowerCase();
    Edu = Edu.trim().toLowerCase();

    if (Gender === "male") {
        if (Exp >= 10) {
            if (Edu === "post-graduate") return 15000;
            else if (Edu === "graduate") return 10000;
        } else if (Exp < 10) {
            if (Edu === "post-graduate") return 10000;
            else if (Edu === "graduate") return 7000;
        }
    } else if (Gender === "female") {
        if (Exp >= 10) {
            if (Edu === "post-graduate") return 12000;
            else if (Edu === "graduate") return 9000;
        } else if (Exp < 10) {
            if (Edu === "post-graduate") return 10000;
            else if (Edu === "graduate") return 6000;
        }
    }
}

console.log(calcSalary('male', 11, 'post-graduate'));
