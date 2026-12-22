const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// გამოიტანს "არასრულწლოვანია" რადგან 18 წელზე ნაკლებისაა
let isAdult = age >=18 ? "სრულწლოვანია" : "არასრულწლოვანია"
console.log(isAdult);

// ფასდაკლება არ ეკუთვნის რადგან არასრულწლოვანია
let canDiscount = age >= 18 && isMember ? "ფასდაკლება ეკუთვნის" : "ფასდაკლება არ ეკუთვნის"
console.log(canDiscount)

// შედის რადგან არასრულწლობანია
let freeEntry = age < 18 ||isMember ? "უფასოდ შედის" : "უფასოდ ვერ შედის"
console.log(freeEntry)

// 7*3=21
let itemsFee = itemCount * baseFee
console.log(itemsFee)

// 7 % 4 = 3
let leftover = itemCount % bundleSize
console.log(leftover)

// (7-3)/4=1
let fullBundles = (itemCount - leftover) / bundleSize
console.log(fullBundles)

// 10+21=31
let totalFee = entryFee + itemsFee // ფრჩხილებით entryFee + (itemCount * baseFee)
console.log(totalFee)

/* ტექსტი + 5 = 255, 25+5=30
+ ტექსტს და რიცხვს ერთმანეთზე აწებებს. რიცხვად გარდაქმნის შემდეგ კი შეიკრიბება*/
let isEvenCount = itemCount % 2 === 0;
console.log(coinsText + 5);
console.log(Number(coinsText) + 5);

//გამოვა 7
console.log(String(itemCount))

//მთელს ამოიღებს მხოლოდ და გამოვა 12
console.log(parseInt("12.9"))
