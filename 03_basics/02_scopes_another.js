function one(){
    const username = "Sayandip"

    function two(){
        const website = "Hiji"
        console.log(username)
    }

    two()
}

one()


console.log(addone(5))
function addone(num){
    return num + 1
}

// console.log(addTwo(5)) -> Error dega
const addTwo = function(num){
    return num + 2
}