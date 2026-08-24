// input from terminal

// const input = process.argv[2];
// console.log(input);

// calculate BMI

const weight = process.argv[2];
const height = process.argv[3];

function calculateBMI(height, weight) {
    const bmi = weight / (height * height);
    return bmi;
}

const personBMI = calculateBMI(height, weight).toFixed(2);
console.log(`BMI: ${personBMI}`);

// bmi result upon weight

if (personBMI < 18.5) {
    console.log("Underweight");
} else if (personBMI <= 24.5) {
    console.log("Healthy Weight");
} else if (personBMI <= 29.99) {
    console.log("Overweight");
} else {
    console.log("Obesity Class 1 or above");
}
