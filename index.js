let counter = document.getElementById("scoreHome");
let counterAway = document.getElementById("scoreAway");
let homeFaulCounter = document.getElementById("homeFauls");
let awayFaulCounter = document.getElementById("awayFauls");
let leadingTeamIs = document.getElementById("lead");
let periodCounter = document.getElementById("periodScreen");
let homeScore = 0;
let awayScore = 0;
let homeFauls = 0;
let awayFauls = 0;

function add1(){
    homeScore += 1;
    counter.textContent = homeScore;
}
function add2(){
    homeScore += 2;
    counter.textContent = homeScore;
}
function add3(){
    homeScore += 3;
    counter.textContent = homeScore;
}
function add1Away(){
    awayScore += 1;
    counterAway.textContent = awayScore;
}
function add2Away(){
    awayScore += 2;
    counterAway.textContent = awayScore;
}
function add3Away(){
    awayScore += 3;
    counterAway.textContent = awayScore;
}
function addHomefaul() {
    homeFauls += 1;
    homeFaulCounter.textContent = homeFauls;
}
function addAwayfaul() {
    awayFauls += 1;
    awayFaulCounter.textContent = awayFauls;
}
function leadingTeam(){
    if(homeScore > awayScore){
       leadingTeamIs.textContent = 'The Home Team is ahead' 
    }
    else if(awayScore > homeScore){
        leadingTeamIs.textContent = 'The Away Team is ahead' 
    }
    else{
        leadingTeamIs.textContent = leadingTeamIs.textContent;
    }
}
function startGame(){
    homeScore = 0;
    awayScore = 0;
    homeFauls = 0;
    awayFauls = 0;
    counterAway.textContent = 0;
    counter.textContent = 0;
    awayFaulCounter.textContent =  0;
    homeFaulCounter.textContent = 0;
    periodCounter.innerText = '---'
}

function select1Period(){
        periodCounter.textContent = '1st';
    }
    function select2Period(){
        periodCounter.textContent = '2nd';
    }
    function select3Period(){
        periodCounter.textContent = '3rd';
    }
    function select4Period(){
        periodCounter.textContent = '4th';
    }