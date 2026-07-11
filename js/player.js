// 取得網址上的玩家ID
const params = new URLSearchParams(window.location.search);
const playerId = Number(params.get("id"));

let players = JSON.parse(localStorage.getItem("players")) || [];

const player = players.find(p => p.id === playerId);

if (!player) {
    alert("找不到選手資料");
    location.href = "index.html";
}

// 顯示選手名稱
document.getElementById("playerName").innerText = player.name;

// 箭數量（可改）
const arrowCount = 10;

const scoreTable = document.getElementById("scoreTable");
const totalScore = document.getElementById("totalScore");

let scores = player.scores || Array(arrowCount).fill(0);


// 建立輸入表格
scores.forEach((score, index) => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>第 ${index + 1} 箭</td>
        <td>
            <input 
                type="number" 
                min="0" 
                max="10"
                value="${score}"
                class="score-input"
            >
        </td>
    `;

    scoreTable.appendChild(tr);

});


// 計算總分
function updateTotal(){

    let total = 0;

    document.querySelectorAll(".score-input").forEach(input=>{
        total += Number(input.value) || 0;
    });

    totalScore.innerText = total;
}


document.querySelectorAll(".score-input").forEach(input=>{
    input.addEventListener("input", updateTotal);
});


updateTotal();


// 儲存成績
function saveScore(){

    let newScores = [];

    document.querySelectorAll(".score-input").forEach(input=>{
        newScores.push(Number(input.value) || 0);
    });


    player.scores = newScores;
    player.score = newScores.reduce((a,b)=>a+b,0);


    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );


    alert("成績已儲存！");

    location.href="index.html";
}