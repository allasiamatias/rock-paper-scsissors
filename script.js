const btnRock = document.querySelector(".rock")
const btnPaper = document.querySelector(".paper")
const btnScissors = document.querySelector(".scissors")
let userChoice = document.querySelector(".user-choice")
let computerChoice = document.querySelector(".computer-choice")
let battleResult = document.querySelector(".battle-result")
let computerScore = document.querySelector(".computer-score")
let userScore = document.querySelector(".user-score")

btnRock.addEventListener("click", HandleHumanChoice)

btnPaper.addEventListener("click", HandleHumanChoice)

btnScissors.addEventListener("click",HandleHumanChoice)

function getComputerChoice(){
    let number = Math.floor(Math.random()*3) + 1
    let choice = ""
    if (number === 1){
        return choice = "Rock"
    } else if(number === 2){
        return choice = "Paper"
    } else if (number === 3){
        return choice = "Scissors"
    }
    return choice
}

function HandleHumanChoice(e){
    let option = e.target.dataset.option
    let computerOption = getComputerChoice()
    computerChoice.textContent = computerOption
    userChoice.textContent = option.charAt(0).toUpperCase() + option.slice(1)
    let result = playRound(option,computerOption)
    if (result === "Computer Wins"){
        computerScore.textContent = Number(computerScore.textContent) +1
    } else if(result === "User Wins"){
        userScore.textContent = Number(userScore.textContent) +1
    }
    battleResult.textContent = result

    if(userScore.textContent === "5"){
        battleResult.textContent = "USER WINS THE GAME"
        userScore.textContent = "0"
        computerScore.textContent = "0"
    }else if( computerScore.textContent === "5"){
        battleResult.textContent = "COMPUTER WINS THE GAME"
        userScore.textContent = "0"
        computerScore.textContent = "0"
    }
}
    

function playRound(userChoice,computerChoice){
    let message = ""
    switch (userChoice.toLowerCase()){
        case "rock":
            if(computerChoice.toLowerCase() === "rock"){
                message = "Draw"
            } else if(computerChoice.toLowerCase() === "paper"){
                message = "Computer Wins"
            } else if(computerChoice.toLowerCase() === "scissors"){
                message = "User Wins"
            }
            break
        
        case "paper":
            if(computerChoice.toLowerCase() === "paper"){
                message = "Draw"
            } else if(computerChoice.toLowerCase() === "scissors"){
                message = "Computer Wins"
            } else if(computerChoice.toLowerCase() === "rock"){
                message = "User Wins"
            }
            break

        case "scissors":
            if(computerChoice.toLowerCase() === "scissors"){
                message = "Draw"
            } else if(computerChoice.toLowerCase() === "rock"){
                message = "Computer Wins"
            } else if(computerChoice.toLowerCase() === "paper"){
                message = "User Wins"
            }
            break
    }
    return message
}


