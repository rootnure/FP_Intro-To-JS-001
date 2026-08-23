// function --> reusable block of code to perform a particular task

// function total(unitPrice = 10, quantity) {
// function total(unitPrice, quantity = 12) {
function total(unitPrice = 10, quantity = 12) {
    const billingAmount = unitPrice * quantity;
    return billingAmount;
}

let cost;
cost = total(10);
cost = total(10, 5);
cost = total();
// console.log(cost);

// void type function (function without a return statement)
function sayHello(name) {
    console.log(`Hello ${name}`);
}

sayHello('Rakib');