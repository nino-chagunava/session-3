const hasKey = true;
const isNight = false;
const isBlocked = false;

const canOpen = hasKey && !isBlocked;
const nightPass = hasKey && isNight;
const canEnter = hasKey || isNight;
const mustWait = !hasKey && !isNight;

console.log(`კარი იღება: ${canOpen}`);
console.log(`ღამის ბილიკი: ${nightPass}`);
console.log(`შედის: ${canEnter}`);
console.log(`ელოდება: ${mustWait}`);
