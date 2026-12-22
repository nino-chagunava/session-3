const groupSize = 7
const pricePerPerson = 10


/* groupSize > 5 იძლევა true-ს ან false-ს.
Number(true) - 1, Number(false) - 0, 1 * 10 = 10% ან 0 * 10 = 0%.
ასე if-ის გარეშე ფასდაკლებას ვიღებთ მხოლოდ 5-ზე მეტ ჯგუფზე.*/

let discountPercent = Number(groupSize > 5) * 10;
let taxBefore = groupSize * pricePerPerson;
let taxAfter = taxBefore - (taxBefore * discountPercent) / 100;


console.log(`ჯგუფი: ${groupSize} კაცი
ფასდაკლება: ${discountPercent}%
ხარკი ფასდაკლებამდე: ${taxBefore}
ხარკი ფასდაკლების შემდეგ: ${taxAfter}`);
