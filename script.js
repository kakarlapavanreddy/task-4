alert();
// INTERMEDIATE LEVEL - FUNCTIONS FULL
// ASSIGNMENT

// SECTION 1 – Real-Time Function Logic
// 1. Payroll System:
// Create calculateSalary(basicSalary, bonusPercentage)
// - Calculate bonus
// - Deduct 5% tax
// - Return final salary
// - Print full salary breakdown

function calculateSalary(basicSalary, bonusPercentage) {
  let bonus = (basicSalary * bonusPercentage) / 100;
  let grossSalary = basicSalary + bonus;
  let tax = grossSalary * 0.05;
  let finalSalary = grossSalary - tax;

  console.log("Basic Salary:", basicSalary);
  console.log("Bonus:", bonus);
  console.log("Tax:", tax);
  console.log("Final Salary:", finalSalary);

  return finalSalary;
}

calculateSalary(20000, 10);

// 2. Student Result System:
// Create generateResult(name, marksArray)
// - Calculate total
// - Calculate average
// - Decide Grade (A/B/C/Fail)
// - Return result object
// SECTION 2 – Scope & Hoisting (Debugging)

function generateResult(name, marksArray) {
  let total = marksArray.reduce((sum, m) => sum + m, 0);
  let avg = total / marksArray.length;
  let grade;

  if (avg >= 75) grade = "A";
  else if (avg >= 60) grade = "B";
  else if (avg >= 40) grade = "C";
  else grade = "Fail";

  return {
    name,
    total,
    average: avg,
    grade,
  };
}

console.log(generateResult("Arun", [70, 80, 75]));

// 3. Debug This Code:
// function demo(){
// if(true){
// var a = 10;
// let b = 20;
// }
// console.log(a);
// console.log(b);
// }
// Questions:
// - What will happen?

// - Why?
// - Fix it properly.

function demo() {
  let b;
  if (true) {
    var a = 10;
    b = 20;
  }
  console.log(a);
  console.log(b);
}

// 4. Hoisting Analysis:
// console.log(x);
// var x = 100;
// console.log(y);
// let y = 200;
// Predict output and explain.

// SECTION 3 – Callback & Higher Order (Industry Simulation)
// 5. Order Processing System:
// Create processOrder(orderId, callback)
// - Print "Order Processed"
// - Call generateInvoice(orderId)

function processOrder(orderId, callback) {
  console.log("Order Processed:", orderId);
  callback(orderId);
}

function generateInvoice(orderId) {
  console.log("Invoice Generated for", orderId);
}

processOrder(101, generateInvoice);

// 6. Bank Transaction System:
// Create transaction(amount, type, callback)
// - If deposit → add
// - If withdraw → subtract
// - Call sendSMS()

function transaction(amount, type, callback) {
  let balance = 1000;

  if (type === "deposit") balance += amount;
  if (type === "withdraw") balance -= amount;

  callback(balance);
}

function sendSMS(balance) {
  console.log("Balance:", balance);
}

transaction(500, "deposit", sendSMS);

// SECTION 4 – Currying (E-Commerce)
// 7. Dynamic Price Builder:
// Create priceBuilder(basePrice)(discount)(tax)
// Return final price
// Example: priceBuilder(2000)(15)(18)

function priceBuilder(basePrice) {
  return function (discount) {
    return function (tax) {
      let priceAfterDiscount = basePrice - (basePrice * discount) / 100;
      let finalPrice = priceAfterDiscount + (priceAfterDiscount * tax) / 100;
      return finalPrice;
    };
  };
}

console.log(priceBuilder(2000)(15)(18));

// SECTION 5 – IIFE (Security + Encapsulation)
// 8. Secure Company Module:

// - Store private variable companyCode
// - Expose getCompanyStatus()
// - companyCode should not be directly accessible

const company = (function () {
  let companyCode = "STACK123";

  return {
    getCompanyStatus: function () {
      return "Active";
    },
  };
})();

console.log(company.getCompanyStatus());

// SECTION 6 – Generator (Advanced Logic)
// 9. Unique Order ID Generator:
// Generate ORD1001, ORD1002, ORD1003, etc.

function* orderGenerator() {
  let id = 1001;
  while (true) {
    yield `ORD${id++}`;
  }
}

const gen = orderGenerator();
console.log(gen.next().value);
console.log(gen.next().value);

// 10. Coupon Spin System:
// Yield:
// - 10% OFF
// - 20% OFF
// - 50% OFF
// - No Luck
// - Jackpot
// Simulate multiple spins.

function* couponGenerator() {
  yield "10% OFF";
  yield "20% OFF";
  yield "50% OFF";
  yield "No Luck";
  yield "Jackpot";
}

const spin = couponGenerator();
console.log(spin.next().value);
console.log(spin.next().value);
