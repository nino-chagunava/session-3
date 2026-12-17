// კარიბჭის ხარკი - ყველაფერი მხოლოდ ოპერატორებით ითვლება
const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// ვარაუდი: false, რადგან 17 18-ზე ნაკლებია. გამართლდა.
const isAdult = age >= 18;
console.log("სრულწლოვანია:", isAdult);

// ვარაუდი: false, რადგან სრულწლოვანი არ არის, && კი ორივე პირობას ითხოვს. გამართლდა.
const canDiscount = isAdult && isMember;
console.log("ფასდაკლება ეკუთვნის:", canDiscount);

// ვარაუდი: true, რადგან წევრია, || კი ერთ პირობასაც კმარობს. გამართლდა.
const freeEntry = !isAdult || isMember;
console.log("უფასოდ შედის:", freeEntry);

// ვარაუდი: 21, რადგან 7 * 3 = 21. გამართლდა.
const itemsFee = itemCount * baseFee;
console.log("ხარკი ნივთებზე:", itemsFee);

// ვარაუდი: 3, რადგან 7-ში ერთი ოთხიანი შეკვრა ეტევა და 3 რჩება. გამართლდა.
const leftover = itemCount % bundleSize;
console.log("დარჩენილი ნივთები:", leftover);

// ვარაუდი: 1, რადგან (7 - 3) / 4 = 1. გამართლდა.
const fullBundles = (itemCount - leftover) / bundleSize;
console.log("სრული შეკვრები:", fullBundles);

// ვარაუდი: 31, რადგან 10 + (7 * 3) = 31. გამართლდა.
const totalFee = entryFee + (itemCount * baseFee);
console.log("სულ ხარკი:", totalFee);

// ვარაუდი: false, რადგან 7 კენტია (7 % 2 არის 1). გამართლდა.
const isEvenCount = itemCount % 2 === 0;
console.log("ნივთების რაოდენობა ლუწია:", isEvenCount);

// ვარაუდი: "255" და 30. გამართლდა.
// coinsText ტექსტია, ამიტომ + მას 5-ს ტექსტად აწებებს ("25" + 5 = "255").
// Number(coinsText) ჯერ ტექსტს რიცხვად აქცევს, ამიტომ + ჩვეულებრივ კრებს (25 + 5 = 30).
console.log("ტექსტს + 5:", coinsText + 5);
console.log("რიცხვს + 5:", Number(coinsText) + 5);

// ვარაუდი: "7" - რიცხვი ტექსტად იქცევა. გამართლდა.
console.log("რიცხვი ტექსტად:", String(itemCount));

// ვარაუდი: 12, რადგან parseInt მთელ ნაწილს იღებს და .9-ს აგდებს (არ ამრგვალებს). გამართლდა.
console.log("parseInt:", parseInt("12.9"));
