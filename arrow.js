// function total(unitPrice = 10, quantity = 12) {
//     const billingAmount = unitPrice * quantity;
//     return billingAmount;
// }

const total = (unitPrice = 10, quantity = 12) => unitPrice * quantity;
// console.log(total(12, 10));

const add = (a, b) => a + b;
// console.log(add(5, 10));

// const sayHello = name => `Hello ${name}`;
// console.log(sayHello("Rafi"));

const sayHello = (name = 'Developer') => `Hello ${name}`;
// console.log(sayHello());
console.log(sayHello("Sakib"));