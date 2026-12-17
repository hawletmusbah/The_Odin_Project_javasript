// console.log("hyh")
let human_score = 0
let computer_score = 0

function getComputerChoice(){
    let random_num = Math.random();
    
    if (random_num <= 0.3 ){
        return "rock"
    } else if (random_num <= 0.6){
        return "paper"

    
    }else{
        return "scissor"
    }
}

console.log(getComputerChoice())


function getHumanChoice() {
    let computer_choice = getComputerChoice()

    let user_input = prompt("choose : ")

    if (user_input == computer_choice ){
        return "withdraw";
    } else if ((user_input == "scissor" && computer_choice == "rock" ) ||
     (user_input == "paper" && computer_choice == "scissor" ) || 
     (user_input == "rock" && computer_choice == "paper" ))
     {
        computer_score += 1;
        return "computer win";
        
    } else {
        human_score += 1
        return "I win";
        

    }
}
for (let i = 0 ; i < 5 ;i++)

    {
        console.log(getHumanChoice())
        console.log(`computer : ${computer_score}`)
        console.log(`human : ${human_score}`)
    }





