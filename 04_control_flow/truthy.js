const userEmail = "dip@gmail.com"

if(userEmail){
    console.log("Got user Email")
}
else{
    console.log("Don't have user Email")
}

//  +++++++...+++++++

const userEmail2 = ""

if(userEmail2){
    console.log("Got user Email")
}
else{
    console.log("Don't have user Email")
}


// Falsy Value -->
// false, 0, -0, BigInt, "", null, undefined, NaN


//Truthy Value -->
// "0", "false", " ",[], {}, function(){}

const emptyObj = {}

if(Object.keys(emptyObj).length === 0){
    console.log("Object is Empty")
}


// Nullish Coalescing Operator (??): null undefined

let age = undefined;

let result = age ?? 18;

console.log(result);


const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("Less than 80") : console.log("More than 80")
