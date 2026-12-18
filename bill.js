// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const canPay = wallet >= share && bill > 0;

console.log(`Bill: ${bill}`);
console.log(`Friends: ${friends}`);
console.log(`Each person pays: ${share}`);
console.log(`Leftover amount: ${leftover}`);
console.log(`Wallet: ${wallet}`);
console.log(`Can I pay my share? ${canPay}`);
console.log(`Is the leftover exactly zero? ${leftover === 0}`);
