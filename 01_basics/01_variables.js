const accountId = 144553
let accounEmail = "abhishekgk22@gmail.com"
var accounPassword = "12345"
accounCity = "Jaipur"
let accounState;
//accountId = 2 // not allowed

accounEmail = "hc@hc.com"
accounPassword = "2121213"
accounCity = "Bangaluru"

console.log(accountId);


/*
Prefer not to use var
because of issue in block scope and functional scope
*/
console.table([accountId, accounEmail, accounPassword, accounCity, accounState])