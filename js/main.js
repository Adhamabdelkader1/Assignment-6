// 1. Personalized Greeting
/*
var name = window.prompt("Enter your name: ");
var age = Number(window.prompt("Enter your age: "));

console.log("Hello, " + name + "! You are " + age + " years old and you were born around " + (2025 - age) + ".");
*/
// 2. Currency Converter
/*
var num = Number(window.prompt("Enter amount in EGP: "));
var usd = (num / 47.22).toFixed(2);
var eur = (num / 54.35).toFixed(2);
var gbp = (num / 61.95).toFixed(2);
console.log(num + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
*/
// 3. Even or Odd Checker
/*
var num = Number(window.prompt("Enter a number: "));
if (num % 2 === 0) {
    console.log(num + " is an even number.");
} else {
    console.log(num + " is an odd number.");
}
*/
// 4. Time of Day Greeting
/*
var hour = Number(window.prompt("Enter the current hour (0-23): "));
if (hour >= 0 && hour < 12) {
    console.log("Good morning!");
} else if (hour >= 12 && hour < 18) {
    console.log("Good afternoon!");
}else if (hour >= 18 && hour < 24) {
    console.log("Good evening!");
}
*/
// 5. Average Score Calculator
/*
var score1 = Number(window.prompt("Enter the first score: "));
var score2 = Number(window.prompt("Enter the second score: "));
var score3 = Number(window.prompt("Enter the third score: "));
var average = (score1 + score2 + score3) / 3;
//var status = average >= 50 ? "Pass" : "Fail";
//console.log("Average: " + average.toFixed(2)+" Status: " + status );
if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + " Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + " Status: Fail");
}
*/
// 6. Simple Calculator
/*
var num1 = Number(window.prompt("Enter the first number: "));
var num2 = Number(window.prompt("Enter the second number: "));
var operator = window.prompt("Enter an operator (+, -, *, /): ");
switch (operator) {
    case "+":
        console.log(num1 + " + " + num2 + " = " + (num1 + num2));
        break;
    case "-":
        console.log(num1 + " - " + num2 + " = " + (num1 - num2));
        break;
    case "*":
        console.log(num1 + " * " + num2 + " = " + (num1 * num2));
        break;
    case "/":
        console.log(num1 + " / " + num2 + " = " + (num1 / num2));
        break;
    default:
        console.log("Invalid operator");
}
*/
// 7. Multiplication Table
/*
var num = Number(window.prompt("Enter a number to generate its multiplication table: "));
for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
*/
// 8. Even Numbers Printer
/*
for (var i =1 ;i<=10 ;i++){
    if(i%2==0){
        console.log(i);
    }
}
*/
// 9. Factorial Calculator
/*
var factorial = 1;
for (var i=5;i>=1;i--){
    factorial *= i;
}
console.log( factorial);
*/
//10. Smallest Integer Finder
/*
var smallest = 1;
while (smallest*smallest <=50){
    smallest++;
}
console.log(smallest);
*/
// 11. Value Swapper
/*
var num1 = Number(window.prompt("Enter the first number: "));
var num2 = Number(window.prompt("Enter the second number: "));
var temp = num1;
num1 = num2;
num2 = temp;
///////// or \\\\\\\\\
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
console.log("After swapping: num1 = " + num1 + ", num2 = " + num2);
*/

// 12. Movie Access Checker
/*
var age = Number(window.prompt("Enter your age: "));
var hasTicket = (window.prompt("Do you have a ticket? (yes/no): ")).toLowerCase() === "yes";

if (age >= 18 || hasTicket) {
    console.log("Access granted: true");
} else {
    console.log("Access granted: false");
}
*/
// 13. Largest Number Finder
/*
var num1 = Number(window.prompt("Enter the first number: "));
var num2 = Number(window.prompt("Enter the second number: "));
var num3 = Number(window.prompt("Enter the third number: "));
// if (num1 >= num2 && num1 >= num3) {
//     console.log("Largest number is: " + num1);
// } else if (num2 >= num1 && num2 >= num3) {
//     console.log("Largest number is: " + num2);
// } else {
//     console.log("Largest number is: " + num3);
// }
////////or\\\\\\\\\\
if (num1 >= num2) {
    if (num1 >= num3) {
        console.log("Largest number is: " + num1);
    } else {
        console.log("Largest number is: " + num3);
    }
} else {
    if (num2 >= num3) {
        console.log("Largest number is: " + num2);
    } else {
        console.log("Largest number is: " + num3);
    }
  }
*/

// 14. Salary Calculator
/*
var hours = Number(window.prompt("Enter the number of hours worked: "));
var rate = Number(window.prompt("Enter the hourly rate: "));
var regular;
var overtime;
if (hours <= 40) {
    regular = hours * rate;
    console.log("Regular: $" + regular + ", Overtime: $0" + ", Total: $" + regular);
} else {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
    console.log("Regular: $" + regular+ ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
}
*/

// 15. BMI Calculator
/*
var weight = Number(window.prompt("Enter your weight in kilograms: "));
var height = Number(window.prompt("Enter your height in meters: "));
var bmi = weight / (height * height);
if (bmi < 18.5) {
    console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
}else if (bmi >= 18.5 && bmi < 24.9) {
    console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
} else if (bmi >= 25 && bmi < 29.9) {
    console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
}else {
    console.log("BMI: " + bmi.toFixed(2) + " - Obese");
}
*/
// 16. Shopping Cart Total
/*
var amount = Number(window.prompt("Enter the total amount of your shopping cart: "));
var tax = amount * 0.10;
var discount;
if (amount > 100) {
    discount = amount * 0.05;
}else {
    discount = 0;
}
var subtotal = amount + tax - discount;
console.log("Subtotal: $" + amount.toFixed(2) + ", Tax: $" + tax.toFixed(2) + ", Discount: $" + discount.toFixed(2) + ", Final: $" + subtotal.toFixed(2));
*/

// 17. ATM Simulator
/*
var operation = Number(window.prompt("Enter operation number (1:Balance, 2:Withdraw, 3:Deposit):"));
var currentBalance = Number(window.prompt("Enter current balance:"));
switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance.toFixed(2));
        break;
    case 2:
        var amount = Number(window.prompt("Enter amount to withdraw:"));
        if (amount <= currentBalance) {
            currentBalance -= amount;
            console.log("Withdrew: $" + amount.toFixed(2) + ", New Balance: $" + currentBalance.toFixed(2));
        } else {
            console.log("Insufficient funds.");
        }
        break;
    case 3:
        var amount = Number(window.prompt("Enter amount to deposit:"));
        currentBalance += amount;
        console.log("Deposited: $" + amount.toFixed(2) + ", New Balance: $" + currentBalance.toFixed(2));
        break;
    default:
        console.log("Invalid operation.");
}
*/

// 18. FizzBuzz
/*
for (var i = 1; i <= 100; i++) {
  if (i%3 === 0 && i%5 === 0) {
    console.log("FizzBuzz");
  } else if (i%3 === 0) {
    console.log("Fizz");
  } else if (i%5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/

// 19. Star Pattern Printer
/*
var rows = Number(window.prompt("Enter the number of rows for the star pattern:"));
for (var i = 1; i <= rows; i++) {
    for (var j = 1; j <= i; j++) {
        console.log("*");
    }
    console.log("\n");
}  
*/

// 20. Sum of Digits
/*
var num = window.prompt("Enter a number:");
var sum = 0;
for (var i = 0; i < num.length; i++) {
    sum += Number(num[i]);
}
console.log("Sum of digits: " + sum);
*/