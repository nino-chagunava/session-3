
// შეცდომით
const price = 20;
const count = 3;
const tax = 5;
let total = price + tax * count;
let avg = price + tax / 2;
let coinsText = "10";
let allCoins = coinsText + count;
let isExact = allCoins == 13;


//გასწორებული
total = (price + tax) * count

avg = (price + tax) / 2;
coinsText = "10";

allCoins = Number(coinsText) + count;

isExact = allCoins === 13;
console.log(total, avg, allCoins, isExact);
