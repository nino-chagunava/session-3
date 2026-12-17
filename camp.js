const students = 23;
const roomSize = 4;
const totalDays = 45;

// დარჩენილი შეგირდები: ნაშთი
const leftStudents = students % roomSize;
// სრული ოთახები: ჯერ ნაშთს ვაკლებთ, მერე ვყოფთ, რომ მთელი რიცხვი გამოვიდეს
const fullRooms = (students - leftStudents) / roomSize;
// ზუსტად ნაწილდება, თუ ნაშთი 0-ია
const isExact = leftStudents === 0;
// დამატებითი დღეები: კვირებზე გაყოფის ნაშთი
const extraDays = totalDays % 7;
// სრული კვირები
const weeks = (totalDays - extraDays) / 7;

console.log(`სრული ოთახი: ${fullRooms}`);
console.log(`დარჩა: ${leftStudents}`);
console.log(`ზუსტად ნაწილდება: ${isExact}`);
console.log(`კვირა: ${weeks}`);
console.log(`დამატებითი დღე: ${extraDays}`);
