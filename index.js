// CONDITIONAL STATEMENTS
// 1
let age = 40;
if (age >= 18) {
    console.log("You are an adult");
}
else {
    console.log("You are a minor");
}

// 2
let grade = "A";

if (grade == "A") {
    console.log("Excellent");
} else if (grade == "B") {
    console.log("Good");
} else if (grade == "C") {
    console.log("Average");
} else if (grade == "D") {
    console.log("Below Average");
} else {
    console.log("Fail");
}

// 3
let weight = 60;

if(weight == 59) {
    console.log("Rejected");
}
else if(weight >= 60) {
    console.log("Accepted");
}
else if(weight < 59) {
    console.log("Refer Category B");
}

// 4
let bmi = 19;

if(bmi < 18.5) {
    console.log("Underweight");
} else if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("Healthy");
} else if (bmi >= 25 && bmi <= 29.9) {
    console.log("Overweight");
} else if (bmi >= 30 && bmi <= 39.9) {
    console.log("Obese");
} else {
    console.log("Severely Obese");
}

// 5
let domicile = "Punjab";
let userage = 17;

if (domicile == "Punjab" || userage >= 18) {
    console.log("Eligible for Voting");
}
else if (domicile == "Sindh" || userage >=18) {
    console.log("Eligible for voting");
}
else {
    console.log("Not Eligible");
}

// 6
let isRaining = false;

if (isRaining != true) {
    console.log("You can go outside");
}

let weekday = "Sunday";

if (weekday != "Sunday") {
    console.log("Go to work");
} else {
    console.log("Enjoy your day");
}

// FUNCTIONS
// 1
function greet() {
    console.log("Hello, Welcome to my website!");
}
greet();

// 2
function sum() {
    console.log(5 + 10);
}
sum();

// 3
// function with parameters
function calculateBMI(weight, height) {
    let bmi = weight / (height * height);
    console.log("Your BMI is: " + bmi);
}
// Function Arguments
calculateBMI(52, 1.702);

// 4
function areaofRectangle(length, width) {
    let area = length * width;
    console.log("Area of Rectangle is: " + area);
}
areaofRectangle(5, 10);

// 5
function simpleInterest(principal, rate, time) {
    let si = (principal * rate * time) / 100;
    return si;
}
let si = simpleInterest(1000, 5, 2);
if (si > 50) {
    console.log("Too much interest");
} else {
    console.log("Interest is fine");
}

// 6
function calculateAge(birthYear) {
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    return age;
}
let result = calculateAge(2003);
console.log("Your age is: " + result);
