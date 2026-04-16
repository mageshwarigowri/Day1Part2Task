// Task 1: Basic arithmetic operations
let num1 = 10, num2 = 5;
console.log(num1 + num2, num1 - num2, num1 * num2, num1 / num2);

// Task 2: Remainder
console.log(45 % 7);

// Task 3: Swap using arithmetic
let a = 5, b = 10;
a = a + b;
b = a - b;
a = a - b;
console.log(a, b);

// Task 4: Even or Odd
let n = 4;
console.log(n % 2 === 0 ? "Even" : "Odd");

// Task 5: Square
let x = 6;
console.log(x * x);

// Task 6: Simple Interest
let p = 1000, r = 5, t = 2;
console.log((p * r * t) / 100);

// Task 7: Celsius to Fahrenheit
let c = 30;
console.log((c * 9/5) + 32);

// Task 8: KM to meters & cm
let km = 2;
console.log(km * 1000, km * 100000);

// Task 9: Average
let m1=50,m2=60,m3=70,m4=80,m5=90;
console.log((m1+m2+m3+m4+m5)/5);

// Task 10: Increment
let counter = 0;
counter++;counter++;counter++;counter++;counter++;
counter++;counter++;counter++;counter++;counter++;
console.log(counter);

// Task 11: Decrement
let stock = 10;
stock--;
console.log(stock);

// Task 12: Comparisons
console.log(10>5, 10<5, 10>=10, 10<=5);

// Task 13: String equality
console.log("hi" == "hi");

// Task 14: Strict equality
console.log(5 === "5");

// Task 15: Not equal
console.log(5 != 10);

// Task 16: Strict not equal
console.log(5 !== "5");

// Task 17: Age >=18
let age = 20;
console.log(age >= 18);

// Task 18: Salary check
let salary = 25000;
console.log(salary < 30000);

// Task 19: AND operator
let username="admin", password="1234";
console.log(username==="admin" && password==="1234");

// Task 20: OR operator
let role="admin";
console.log(role==="admin" || role==="manager");

// Task 21: Between 10 and 50
let num = 25;
console.log(num>10 && num<50);

// Task 22: Marks & attendance
let marks=40, attendance=80;
console.log(marks>35 && attendance>75);

// Task 23: Stock & money
let inStock=true, hasMoney=true;
console.log(inStock && hasMoney);

// Task 24: NOT operator
let flag=true;
console.log(!flag);

// Task 25: Toggle
let login=false;
login=!login;
console.log(login);

// Task 26: Pass/Fail
let score=40;
console.log(score>=35?"Pass":"Fail");

// Task 27: Bigger number
let n1=10,n2=20;
console.log(n1>n2?n1:n2);

// Task 28: Even/Odd ternary
console.log(n1%2===0?"Even":"Odd");

// Task 29: Free delivery
let total=600;
console.log(total>500?"Free Delivery":"Paid Delivery");

// Task 30: Discount
let hasCoupon=true;
console.log(hasCoupon? "20% discount":"No discount");

// Task 31: Leap year
let year=2024;
console.log(year%4===0 && year%100!==0 || year%400===0);

// Task 32: Largest of 3
let a1=10,b1=20,c1=15;
console.log(a1>b1 && a1>c1?a1:b1>c1?b1:c1);

// Task 33: Electricity bill
let units=100, rate=5;
console.log(units*rate);

// Task 34: Password length
let pass="12345678";
console.log(pass.length===8);

// Task 35: Older person
let age1=25,age2=30;
console.log(age1>age2?"Person1":"Person2");

// Task 36: Total seconds
let h=1,m=1,s=1;
console.log(h*3600 + m*60 + s);

// Task 37: BMI
let weight=70,height=1.7;
console.log(weight/(height*height));

// Task 38: Temperature below zero
let temp=-5;
console.log(temp<0);

// Task 39: Nested ternary marks
let mark=80;
console.log(mark<35?"Fail":mark<75?"Pass":"Distinction");

// Task 40: Positive/Negative/Zero
let val=0;
console.log(val>0?"Positive":val<0?"Negative":"Zero");

// Task 41: Voting
if(age>=18) console.log("Can vote");

// Task 42: Login check
let isLoggedIn=true;
if(isLoggedIn) console.log("Logged in"); else console.log("Not logged in");

// Task 43: Adult/Minor
if(age>=18) console.log("Adult"); else console.log("Minor");

// Task 44: Positive/Negative/Zero (if)
if(val>0) console.log("Positive");
else if(val<0) console.log("Negative");
else console.log("Zero");

// Task 45: Bigger number (if)
if(n1>n2) console.log(n1); else console.log(n2);

// Task 46: Largest of 3 (if)
if(a1>b1 && a1>c1) console.log(a1);
else if(b1>c1) console.log(b1);
else console.log(c1);

// Task 47: Marks result
if(mark<35) console.log("Fail");
else if(mark<75) console.log("Pass");
else console.log("Distinction");

// Task 48: Grade system
if(mark>=90) console.log("A");
else if(mark>=75) console.log("B");
else if(mark>=60) console.log("C");
else if(mark>=50) console.log("D");
else console.log("Fail");

// Task 49: Leap year (if)
if(year%4===0 && year%100!==0 || year%400===0) console.log("Leap year");
else console.log("Not leap year");

// Task 50: Vowel check
let ch="a";
if("aeiou".includes(ch)) console.log("Vowel"); else console.log("Consonant");

// Task 51: Divisible by 5 and 11
let numCheck=55;
console.log(numCheck%5===0 && numCheck%11===0);

// Task 52: Login system
let userType="admin";
if(userType==="admin") console.log("Admin page");
else if(userType==="user") console.log("User page");
else console.log("Guest page");

// Task 53: Username empty
let uname="";
console.log(uname? "Valid":"Empty");

// Task 54: Password strength
let pwd="12345678";
console.log(pwd.length>=8?"Strong":"Weak");

// Task 55: ATM withdrawal
let balance=1000, withdraw=500;
console.log(balance>=withdraw?"Success":"Insufficient");

// Task 56: Shipping
let amt=900;
console.log(amt>1000?"Free":"100 charge");

// Task 57: Electricity slab
if(units<=100) console.log(units*5);
else console.log(units*10);

// Task 58: Tax slab
let income=500000;
if(income<300000) console.log("No tax");
else console.log("Tax applicable");

// Task 59: Movie pricing
if(age<18) console.log("100");
else console.log("200");

// Task 60: Bus discount
if(age>60) console.log("Discount"); else console.log("No discount");

// Task 61: Weekend
let day="Sunday";
switch(day){case "Saturday":case "Sunday":console.log("Weekend");break;default:console.log("Weekday");}

// Task 62: Month name
let month=1;
switch(month){case 1:console.log("Jan");break;}

// Task 63: Days in month
switch(month){case 1:console.log(31);break;}

// Task 64: Language
let lang="en";
switch(lang){case "ta":console.log("Tamil");break;case "en":console.log("English");}

// Task 65: Theme
let theme="dark";
switch(theme){case "dark":console.log("Dark Mode");break;}

// Task 66: Food menu
let food="idli";
switch(food){case "idli":console.log("Idli selected");}

// Task 67: Traffic
let signal="red";
switch(signal){case "red":console.log("Stop");break;}

// Task 68: Role dashboard
switch(role){case "admin":console.log("Admin dashboard");}

// Task 69: Browser
let browser="chrome";
switch(browser){case "chrome":console.log("Chrome browser");}

// Task 70: Season
month=12;
switch(month){case 12:console.log("Winter");}

// Task 71
let bonus=true;
console.log(bonus?"Bonus":"No Bonus");

//Task 72
let status=true;
console.log(status?"Online":"Offline");

//Task 73
let stockAvail=true;
console.log(stockAvail?"Available":"Out of stock");

//Task 74
if(attendance>75 && marks>35) console.log("Eligible");

//Task 75: Mini Calculator
let op="+";
let aCalc=5,bCalc=3;
switch(op){
case "+":console.log(aCalc+bCalc);break;
case "-":console.log(aCalc-bCalc);break;
case "*":console.log(aCalc*bCalc);break;
case "/":console.log(aCalc/bCalc);break;
}
