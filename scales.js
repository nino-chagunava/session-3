const price = 20;
const count = 3;
const tax = 5;
// შეცდომა: * შეკრებაზე ადრე სრულდება, ამიტომ ფრჩხილები სჭირდება
const total = (price + tax) * count;
// შეცდომა: / შეკრებაზე ადრე სრულდება, საშუალოსთვის ჯერ უნდა შევკრიბოთ
const avg = (price + tax) / 2;
const coinsText = "10";
// შეცდომა: coinsText ტექსტია და + აწებებდა ("103"), ჯერ რიცხვად უნდა ვაქციოთ
const allCoins = Number(coinsText) + count;
// შეცდომა: == მკაცრი შედარება არ არის, უნდა იყოს ===
const isExact = allCoins === 13;
console.log(total, avg, allCoins, isExact);
