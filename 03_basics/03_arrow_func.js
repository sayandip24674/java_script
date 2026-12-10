const user = {
    username: "Sayandip",
    price: 99,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`)
        console.log(this)
    }
}

user.welcomeMessage()
user.username = "Dip"
user.welcomeMessage()
console.log(this) 




//<------------------------------>

function hello(){
    console.log(this)
    console.log(this.username)
}
hello()

const cha = () => {
    let username = "Deep"
    console.log(this)
}
cha()


const x = (num) => ({username: "Sayan"})
console.log(x(3))