// if...else, switch...case, ternary
let age;
// age = 18;
// age = 20;
age = 15;

// if...else
if (age >= 18) {
    // console.log('adult');
} else {
    // console.log('child');
}

age >= 18 ? console.log("adult") : console.log('child'); // ternary operator

let marks;
// marks = 80;
marks = 70;


// if...else if...else
if (marks >= 80) {
    // console.log("A+");
} else if (marks >= 70) {
    // console.log("A");
} else if (marks >= 60) {
    // console.log("A-");
} else {
    // console.log("Need improvement");
}

// switch...case
switch (true) {
    case marks >= 80:
        // console.log("A+");
        break;
    case marks >= 70:
        // console.log("A");
        break;
    case marks >= 60:
        // console.log("A-");
        break;
    default:
    // console.log("Need improvement");
}