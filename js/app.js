const players = [
    { id: 1, name: "王小明", score: 0 },
    { id: 2, name: "李大華", score: 0 },
    { id: 3, name: "陳小華", score: 0 },
    { id: 4, name: "林志明", score: 0 },
    { id: 5, name: "黃建宏", score: 0 },
    { id: 6, name: "張雅婷", score: 0 }
];

// 從 LocalStorage 讀取已儲存的分數
const savedPlayers = JSON.parse(localStorage.getItem("players"));

if (savedPlayers) {
    savedPlayers.forEach(saved => {
        const player = players.find(p => p.id === saved.id);
        if (player) {
            player.score = saved.score;
        }
    });
}

const playerList = document.getElementById("playerList");

// 依照分數排序（高到低）
players.sort((a, b) => b.score - a.score);

players.forEach((player, index) => {

    const card = document.createElement("div");
    card.className = "player-card";

    card.innerHTML = `
        <div>
            <div class="player-name">
                ${index + 1}. ${player.name}
            </div>
        </div>

        <div class="player-score">
            ${player.score}
        </div>
    `;

    card.onclick = () => {
        window.location.href = `player.html?id=${player.id}`;
    };

    playerList.appendChild(card);

});

// 儲存目前資料
localStorage.setItem("players", JSON.stringify(players));