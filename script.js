function companyWelcome() {
    console.log("Welcome to Stackly IT");
}
companyWelcome();

function employeeDetails(name, department, salary) {
    console.log("Employee Name : " + name);
    console.log("Department : " + department);
    console.log("Salary : " + salary);
}
employeeDetails("Naveen", "Developer", 30000);

function calculateBonus(salary, bonus) {
    let totalSalary = salary + bonus;
    console.log("Total Salary : " + totalSalary);
}
calculateBonus(40000, 5000);

function studentResult(marks) {
    if (marks >= 35) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
}
studentResult(45);

function getEmployeeName() {
    return "Naveen";
}
let employeeName = getEmployeeName();
console.log(employeeName);

function getProductPrice() {
    return 25000;
}
let price = getProductPrice();
let gst = 4500;
let totalPrice = price + gst;
console.log("Price : " + price);
console.log("GST : " + gst);
console.log("Total Price : " + totalPrice);

function demo() {
    if (true) {
        var x = 10;
        let y = 20;
        const z = 30;
    }

    console.log(x);

    try {
        console.log(y);
    } catch (e) {
        console.log(e.message);
    }

    try {
        console.log(z);
    } catch (e) {
        console.log(e.message);
    }
}
demo();

console.log(a);
var a = 100;

try {
    console.log(b);
} catch (e) {
    console.log(e.message);
}
let b = 200;

function greet() {
    console.log("Good Morning");
}
greet();

let welcome = function () {
    console.log("Welcome Employee");
};

welcome();


const training = () => {
    console.log("JavaScript Training");
};

training();


function getCompany() {
    return "Stackly";
}

let company = getCompany();

console.log("Welcome " + company);



function dashboard() {
    console.log("Dashboard Loaded");
}

function login(callback) {
    console.log("Login Successful");
    callback();
}

login(dashboard);




function delivered() {
    console.log("Delivered");
}

function preparingFood(callback) {
    console.log("Preparing Food");
    callback();
}

function orderReceived(callback) {
    console.log("Order Received");
    callback(delivered);
}

orderReceived(preparingFood);



function* couponGenerator() {
    yield "10% Discount";
    yield "20% Discount";
    yield "30% Discount";
    yield "Better Luck Next Time";
}

let coupon = couponGenerator();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);




function* fruits() {
    yield "Apple";
    yield "Orange";
    yield "Banana";
}

let fruit = fruits();

console.log(fruit.next().value);
console.log(fruit.next().value);
console.log(fruit.next().value);


function discount(price) {
    return function(discountPercent) {
        let finalPrice = price - (price * discountPercent / 100);
        console.log("Final Price : " + finalPrice);
    };
}

discount(1000)(10);




function salary(salaryAmount) {
    return function (bonus) {
        return function (allowance) {
            console.log(salaryAmount + bonus + allowance);
        };
    };
}

salary(30000)(5000)(2000);




function loadDashboard() {
    console.log("Load Dashboard");
}

function loginSuccessful() {
    console.log("Login Successful");
    loadDashboard();
}

function verifyPassword() {
    console.log("Verify Password");
    loginSuccessful();
}

function enterUsername() {
    console.log("Enter Username");
    verifyPassword();
}

enterUsername();





