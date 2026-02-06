let f_movie = "Avtar";
let guess = prompt("Guess your movie");

while(true){
    if(guess == f_movie){
        console.log("Congratualtion! your guess is perfect");
        break;
    }
    else if(guess == 'quit'){
        console.log("User quited! Thanks for your appearance");
        break;
    }
    else{
        guess = prompt("Your assumption is wrong Please Try again!");
    }
}