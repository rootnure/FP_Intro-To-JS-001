// falsy value --> false, 0, "", null, undefined, NaN
// truthy value --> All value except above falsy values

let age;

// age = 0;
// age = undefined;
age = 20 * "string"; // age = NaN

age ? console.log('age found') : console.log('age not found');

// console.log(typeof null);
// console.log(typeof NaN);