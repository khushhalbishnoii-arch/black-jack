let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.getElementById("card-el")
let AmountEl = document.querySelector("#nameAmount")
let cardsArr = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let blockStart = false
let message = ""
let nameAmountEl = {
    name: "buddy", 
    amountt: 50
}
AmountEl.textContent= nameAmountEl.name + ": " + "₹ " + nameAmountEl.amountt
function start() {
    if (blockStart === false ) {
        isalive()
        blockStart = true
    }
    else {
        start()
    }
}
function randomCard() {
    let randnum = Math.floor((Math.random() * 13 ) +1 )
    if ( randnum > 10 ) {
        return 10
    }    
     else if (randnum === 1) {
        return 11
    }
    else {
        return randnum
    }    
}
function isalive() {
    isAlive = true
    let firstCard = randomCard()
    let secondCard = randomCard()
    cardsArr = [ firstCard , secondCard ]
    sum = firstCard + secondCard
    render()
}
function render() {
    sumEl.textContent = "sum:  " + sum
    cardEl.textContent = "Cards:" + " "
    for (let  i = 0 ; i < cardsArr.length ; i++ ) {
    cardEl.textContent += cardsArr[i] + " "  
    }
    if (sum <= 20 ) {
        message = " you can still stand😊"
    }
    else if (sum === 21) {
        amountt = amountt + 10 
        message = "WHoo! you won the match!!🎉"
         hasBlackJack = true 
    }
    else {
        message = "you lost the game 😭"
        isAlive = false
    }   
    messageEl.textContent = message
}
function newcard() {
    blockStart = true
    if ( hasBlackJack === false && isAlive === true ) {
        console.log("cardEl")
        let thirdCard = randomCard()
        cardsArr.push(thirdCard)
        sum = sum + thirdCard
        render()
    }
    else {
        newcard()
    }
}    
