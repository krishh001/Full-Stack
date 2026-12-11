//Math Object & Mathematical Operations:-
//Math.max()

const marks4 = [75, 90, 65, 88, 95];
console.log(Math.max(...marks4));

//Math.min()

console.log(Math.min(...marks4));

//Math.round()

console.log(Math.round(4.3));
console.log(Math.round(4.7));
console.log(Math.round(4.5));

//Math.floor()

console.log(Math.floor(4.9));
console.log(Math.floor(4.2));
console.log(Math.floor(-4.2));

//Math.ceil()

console.log(Math.ceil(4.2));
console.log(Math.ceil(4.9));
console.log(Math.ceil(-4.2));

//Math.trunc()

console.log(Math.trunc(4.9));
console.log(Math.trunc(4.2));
console.log(Math.trunc(-4.9));

//Math.PI & Circumference

const radius = 7;

const sideA = 3;
const sideB = 4;

console.log(Math.PI);
// console.log(Math.abs(Math.PI));

const circumference = 2 * Math.PI * radius;
console.log(circumference);

//Math.pow()

const square = Math.pow(radius, 2);
console.log(square);

//Math.sqrt()

const positiveRoot = Math.sqrt(25);
const negativeRoot = Math.sqrt(-25);

console.log(positiveRoot);
console.log(negativeRoot);

//Math.cbrt()

const cubeRoot = Math.cbrt(27);
console.log(cubeRoot);

//Math.hypot()

const a = 3;
const b = 4;
console.log(Math.hypot(a, b));

//**
const power = 5 ** 3;
console.log(power);

//Math.sign()

console.log(Math.sign(25));
console.log(Math.sign(-25));
console.log(Math.sign(0));






