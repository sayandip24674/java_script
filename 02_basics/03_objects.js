// singleton  ->  A creational design pattern that ensures  a class has 
//only one instance and provides a shared access point to it.
// Constructor se banega tabhi singleton create hoga

const mySym = Symbol("key1")

const JsUser = {
    name: "Sayandip",
    "full name": "Sayandip Samanta",
    [mySym]: "mykey1",
    age: 23,
    location: "Vododara",
    email: "dipsayan638@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])


JsUser.email = "dipsayan@chatgpt.com"
// Object.freeze(JsUser)
// JsUser.email = "dipsayan@google.com"
console.log(JsUser)



JsUser.greeting = function(){
    console.log("Hello JS user")
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`)
}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())