const params = new URLSearchParams(window.location.search);

const playerId = Number(params.get("id"));


let players = JSON.parse(localStorage.getItem("players")) || [];


const player = players.find(p => p.id === playerId);


if(!player){

    alert("找不到選手");

    location.href="index.html";

}



document.getElementById("targetPlayerName").innerText = player.name;



let currentScore = 0;



document.getElementById("targetScore").innerText = currentScore;



// 點擊靶面加分
function addScore(score){

    currentScore += score;


    document.getElementById("targetScore").innerText = currentScore;

}



// 儲存分數
function saveTargetScore(){


    player.score = (player.score || 0) + currentScore;


    if(!player.scores){

        player.scores = [];

    }


    player.scores.push(currentScore);



    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );



    alert(
        "已加入 " + currentScore + " 分"
    );


    location.href="index.html";

}