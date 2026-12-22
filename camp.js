const students = 23;
const roomSize = 4 
const totalDays = 45


let left = students % roomSize
let fullRooms = (students - left) / roomSize //ჯერ გამოვაკლებთ იმას რაც რჩება ნაშთად
let isExact = left === 0 ? true : false //თუ 0 არ უდრის ესეიგი არ ნაწილდება ზუსტად
let week = parseInt (totalDays / 7) // გაყოფა არამტელ რიცხვს გამოოიტანს ამიტომ უნდა ამოვიღოთ მთელი
let extraDays = totalDays % 7 // დამატებითი გამოვა ის რაც ზედმეტად დარჩება, ნაშთად

console.log(`
  სრული ოთახი: ${fullRooms}
  დარჩა: ${left}
  ზუსტად ნაწილდება: ${isExact}
  კვირა: ${week}
  დამატებითი დღე: ${extraDays}
 `)

