//1
let favoriteNumber = 13;

//2
const PI = 3.14;

//3

let name = "Sophio Sarsevanidze";
let age = 15;
console.log(`${name}, Age: ${age}`);

//4
let city = "Paris";
let country = "France";
console.log(`City: ${city}, Country: ${country}`);

//5
let number = Number("45.8");
console.log(number + 10);

//6
let str1 = String(false);
console.log(typeof str1);

//7
let string = "123abc";
let num1 = Number(string);
console.log(typeof num1);

//8
let c = 6;
let d = 8;
console.log(c * d);

//9
let a = 5;
let b = 9;
[a, b] = [b, a];
console.log(a, b);

//10
console.log((Math.random() * 20) + 1);

//11
console.log(Math.ceil(7.81));
console.log(Math.floor(7.81));

//12
console.log(Math.min(42, 17, 29, 5));
console.log(Math.max(42, 17, 29, 5));

//13

let str = "7";
let num = 2;
console.log(str + num);
console.log(str * num);

// "7" არის string ამიტომ "+" ოპერაციის დროს ის არ გარდაიქმნება რიცხვად, 2 გახდება string. ამიტომ გამოიბეჭდება 72
// * ის დროს "7" გახდაბა რიცხვი და ჩვეულებრივად შესრულდება ეს ოპერაცია
