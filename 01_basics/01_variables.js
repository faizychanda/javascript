const accoundId = 144553
let accountEmail = "abc@abc.com"
var accoundPassword = "12345"
accountCity = "Karachi"
let accountState;

// accoundId = 2 // not allowed

accountEmail = "cde@cde.com"
accoundPassword = "2121212"
accountCity = "Lahore"

console.log(accoundId);
/*
Prefer not to use var
because of issue in block scope and functional scope
*/



console.table([accoundId,accountEmail,accoundPassword,accountCity,accountState])
