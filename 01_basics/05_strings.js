const name = "Sayan"
const repoCount = 1

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)


const gameName = new String("Sayandip")

console.log(gameName)
console.log(gameName[0])
console.log(gameName.__proto__)

console.log(gameName.toUpperCase())



const gameName2 = new String("Sayandip")
console.log(gameName.length)
const newString = gameName2.substring(0,5)
console.log(newString)

const anotherString = gameName2.slice(-8,5)
console.log(anotherString)


console.log(".........")
const newStringOne = "   Sayandip   "
console.log(newStringOne)
console.log(newStringOne.trim())


const url = "https://sayandip.com/sayandip%20samanta"
console.log(url.replace('%20', '-'))
console.log(url.includes('sundar'))


console.log(gameName.split('-'))