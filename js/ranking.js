const rankingList = document.getElementById("rankingList");


let players = JSON.parse(localStorage.getItem("players")) || [];


// 分數由高到低排序

players.sort((a,b)=>{

    return b.score - a.score;

});



players.forEach((player,index)=>{


    const tr = document.createElement("tr");


    tr.innerHTML = `

        <td>
            ${index + 1}
        </td>

        <td>
            ${player.name}
        </td>

        <td>
            ${player.score || 0}
        </td>

    `;


    rankingList.appendChild(tr);


});