//const rockButton = document.querySelector("#rockButton");

//const paperButton = document.querySelector("#paperButton");

//const scissorsButton = document.querySelector("#scissorsButton");

const resultElem = document.querySelector("#resultElem");

const movesElem = document.querySelector("#movesElem");

const scoreElem = document.querySelector("#scoreElem");

const resetButton = document.querySelector("#resetButton");


/*

let score = {
	wins: 0,
	losses: 0,
	ties: 0
}

 */

let score = JSON.parse(localStorage.getItem('score'));

if(!score) {
	score = {
	wins: 0,
	losses: 0,
	ties: 0
};
}

/* Scripts For The Reset Button */

resetButton.onclick = function(){
	score.wins = 0;
	score.losses = 0;
	score.ties = 0;
	
	scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	
	saveToStorage();
	window.alert("Scores has been Reset!");
}




let autoPlaying = false;
let intervalId;





function autoPlay() {

if(!autoPlaying){

	intervalId = setInterval(() => {
		let playerMove = Math.floor(Math.random()*3);
		let computerMove = Math.floor(Math.random()*3);
		

// When Player Move Is Rock

		
		if(playerMove === 0 && computerMove === 0){
			if(playerMove === 0 && computerMove === 0){
				score.ties += 1;
			}
			
			resultElem.innerText = "A Tie!";
			
			movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
			
		else if(playerMove === 0 && computerMove === 1){
			if(playerMove === 0 && computerMove === 1){
				score.losses += 1;
			}
			
			resultElem.innerText = "You Lose!";
			
			movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		
		else if(playerMove === 0 && computerMove === 2){
			if(playerMove === 0 && computerMove === 2){
				score.wins += 1;
			}
			
			resultElem.innerText = "You Win!";
			
			movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		

// When Player Move Is Paper
		
		else if(playerMove === 1 && computerMove === 0){
			if(playerMove === 1 && computerMove === 0){
				score.wins += 1;
			}
			
			resultElem.innerText = "You Win!";
			
			movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		
		else if(playerMove === 1 && computerMove === 1){
			if(playerMove === 1 && computerMove === 1){
				score.ties += 1;
			}
			
			resultElem.innerText = "A Tie!";
			
			movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		else if(playerMove === 1 && computerMove === 2){
			if(playerMove === 1 && computerMove === 2){
				score.losses += 1;
			}
			
			resultElem.innerText = "You Lose!";
			
			movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		
// When Player Move Is Scissors
		
		else if(playerMove === 2 && computerMove === 0){
			if(playerMove === 2 && computerMove === 0){
				score.losses += 1;
			}
			
			resultElem.innerText = "You Lose!";
			
			movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		
		else if(playerMove === 2 && computerMove === 1){
			if(playerMove === 2 && computerMove === 1){
				score.wins += 1;
			}
			
			resultElem.innerText = "You Win!";
			
			movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}
		
		else if(playerMove === 2 && computerMove === 2){
			if(playerMove === 2 && computerMove === 2){
				score.ties += 1;
			}
			
			resultElem.innerText = "A Tie!";
			
			movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
			
			scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
		}

}, 1000);


autoPlaying = true;
document.querySelector('.jsAutoPlay').innerHTML = 'Stop Auto Play';
}
else{
	clearInterval(intervalId);
	autoPlaying = false;
	document.querySelector('.jsAutoPlay').innerHTML = 'Auto Play';
}

saveToStorage();
}



function saveToStorage() {
	localStorage.setItem('score', JSON.stringify(score));
}



/* Scripts For The Rock Button */

function jsRockBtn(){
	let computer = Math.floor(Math.random()*3);
	
	if(computer === 0){
		if(computer === 0){
			score.ties += 1;
		}
		
		resultElem.innerText = "A Tie!";
		
		movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else if(computer === 1){
		if(computer === 1){
			score.losses += 1;
		}
		
		resultElem.innerText = "You Lose!";
		
		movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else {
		if(computer === 2){
			score.wins += 1;
		}
		
		resultElem.innerText = "You Win!";
		
		movesElem.innerHTML = `You <img src="images/rock.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	saveToStorage();
}





/* Scripts For The Paper Button */

function jsPaperBtn(){
	let computer = Math.floor(Math.random()*3);
	
	if(computer === 0){
		if(computer === 0){
			score.wins += 1;
		}
		
		resultElem.innerText = "You Win!";
		
		movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else if(computer === 1){
		if(computer === 1){
			score.ties += 1;
		}
		
		resultElem.innerText = "A Tie!";
		
		movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else {
		if(computer === 2){
			score.losses += 1;
		}
		
		resultElem.innerText = "You Lose!";
		
		movesElem.innerHTML = `You <img src="images/paper.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	saveToStorage();
}





/* Scripts For The Scissors Button */

function jsScissorsBtn(){
	let computer = Math.floor(Math.random()*3);
	
	if(computer === 0){
		if(computer === 0){
			score.losses += 1;
		}
		
		resultElem.innerText = "You Lose!";
		
		movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/rock.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else if(computer === 1){
		if(computer === 1){
			score.wins += 1;
		}
		
		resultElem.innerText = "You Win!";
		
		movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/paper.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	else {
		if(computer === 2){
			score.ties += 1;
		}
		
		resultElem.innerText = "A Tie!";
		
		movesElem.innerHTML = `You <img src="images/scissors.png" class="img-class"> <img src="images/scissors.png" class="img-class"> Ai`;
		
		scoreElem.innerHTML = `Score: Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
	}
	
	saveToStorage();
}

/*
document.body.addEventListener('keydown', () => {
	if(event.key === 'r'){
		jsRockBtn();
	}
	
});
*/