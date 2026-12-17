const groupSize = 7;
const pricePerPerson = 10;

// groupSize > 5 იძლევა true-ს ან false-ს.
// Number(true) არის 1, Number(false) კი 0, ამიტომ 1 * 10 = 10% ან 0 * 10 = 0%.
// ასე პირობის ოპერატორის გარეშე ვიღებთ ფასდაკლებას მხოლოდ 5-ზე მეტ ჯგუფზე.
const discountPercent = Number(groupSize > 5) * 10;
const feeBefore = groupSize * pricePerPerson;
const feeAfter = feeBefore - (feeBefore * discountPercent) / 100;

console.log(`ჯგუფი: ${groupSize} კაცი`);
console.log(`ფასდაკლება: ${discountPercent}%`);
console.log(`ხარკი ფასდაკლებამდე: ${feeBefore}`);
console.log(`ხარკი ფასდაკლების შემდეგ: ${feeAfter}`);
