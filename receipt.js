const visitorName = "ნინო";
const age = 16;
const itemCount = 9;
const baseFee = 4;
const entryFee = 10;
const coinsText = "50";

const itemsFee = itemCount * baseFee;
const total = entryFee + itemsFee;
const paid = Number(coinsText);
const change = paid - total;
const canPay = paid >= total;

console.log(`==== ქვითარი ====
სტუმარი: ${visitorName} (${age})
ნივთები: ${itemCount} x ${baseFee} = ${itemsFee}
სულ: ${total}
გადაიხადა: ${paid}
ხურდა: ${change}
საკმარისია: ${canPay}
=================`);
