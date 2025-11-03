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


function getHumanChoice(){
    let choice = Number(prompt(`Ingrese el numero deseado:
        1 - Rock
        2 - Paper
        3 - Scissors`))
        
        if(choice === 1){
            return choice = "Rock"
        }else if(choice === 2){
            return choice = "Paper"
        } else if (choice === 3){
            return choice = "Scissors"
        }
        
        return choice
    }
    
    

    let humanScore = 0
    let computerScore = 0

function playRound(humanChoice,computerChoice){
    
    let message = ""
    switch(humanChoice){
        case "Rock":
            if(computerChoice === "Rock"){
                message = `Draw
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if(computerChoice === "Paper"){
                computerScore += 1
                message = `Paper wins, Computer wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if (computerChoice === "Scissors"){
                humanScore += 1
                message = `Rock wins, Human wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            }
            break
        case "Paper":
            if(computerChoice === "Paper"){
                message = `Draw
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if(computerChoice === "Scissors"){
                computerScore += 1
                message = `Scissors wins, Computer wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if (computerChoice === "Rock"){
                humanScore += 1
                message = `Paper wins, Human wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            }
            break
        case "Scissors":
            if(computerChoice === "Scissors"){
                message = `Draw
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if(computerChoice === "Rock"){
                computerScore += 1
                message = `Rock wins, Computer wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            } else if (computerChoice === "Paper"){
                humanScore +=1
                message = `Scissors wins, Human wins
                Human Score: ${humanScore}
                Computer Score: ${computerScore}`
            }
            break
        }
    return message
}


function playGame(){
    let round
    for(let i = 0; i < 5; i++){
        let computerChoice = getComputerChoice()
        let humanChoice = getHumanChoice()
        round =playRound(humanChoice,computerChoice)
        console.log(round)
    }
    return round
}
playGame()