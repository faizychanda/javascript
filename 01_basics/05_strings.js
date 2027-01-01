const name = "Faiz"
const repoCount = 50

// console.log(name + repoCount +" Vlaue");

console.log(`hello my name is ${name}and my repo is ${repoCount}`);


const gameName = new String('Faiz-ch-com')

console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('a'));


const newString = gameName.substring(0,2)
console.log(newString);

const anotherString = gameName.slice(-7,4)

console.log(anotherString);

const newStringOne = "       Faiz   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://faiz.com/faiz%20chanda"

console.log(url.replace('%20','-'));
console.log(url.includes());
console.log(url.includes('faiz'));
console.log(gameName.split('-'));







