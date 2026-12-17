const a = "8";
const b = 2;

//a სტრინგია და + ორივეს ტექსტად შეაწებებს - 82
console.log(a + b);
//8 რიცხვად იქცევა და გამოაკლებს - 6
console.log(a - b);
//Number(a) ჯერ რიცხვად აქცევს, მერე კრებს -10
console.log(Number(a) + b);
//String(b) ტექსტია, ამიტომ + აწებებს - 82
console.log(String(b) + a);
//parseInt მთელ ნაწილს იღებს - 3
console.log(parseInt("3.99"));

// შედეგი: ყველა სწორი იყო
