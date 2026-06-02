// Compund interest calculation

let a = null;
let p = 50000; // Principal amount
let r = 0.10 // Rate of Intest 10%
let n = 12 //number of times interest is compounded per year (in this case every month interest in compound)
let t = 3//Time in year 3 years

a = p*(1+(r/n))**(n*t);

console.log("##Compound Int calculation on 50000 principal amount##")
console.log(">>The compound interest after three years is",  a)



// Formula breakdown
let x = p*(1+r/n);
console.log(">>First Month", x)
let y = p*(1+(r/n))**12;
console.log(">>1 year int", y)
let z = p*(1+(r/n))**36
console.log(">>Total 3 years int", z)