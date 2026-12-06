const accountId = 14453
let accountEmail = "dipsayan@gmail.com"
var accountPassword = "12345"
accountCity = "Vododara"

// accountId = 2 const can't be changed

accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity])
/*
Prefer not to use var
because of issue in block scope and functional scope
*/