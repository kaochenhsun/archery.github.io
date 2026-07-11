let players = JSON.parse(localStorage.getItem("players")) || [];


const adminList = document.getElementById("adminList");


// 顯示選手列表
function showPlayers(){

    adminList.innerHTML = "";


    players.forEach((player,index)=>{

        const div = document.createElement("div");

        div.className = "player-card";


        div.innerHTML = `
            <div class="player-name">
                ${player.name}
            </div>

            <button onclick="deletePlayer(${index})">
                刪除
            </button>
        `;


        adminList.appendChild(div);

    });

}


function addPlayer(){

    const name = document.getElementById("newName").value.trim();


    if(name === ""){
        alert("請輸入姓名");
        return;
    }


    let newId = 1;


    if(players.length > 0){

        newId = Math.max(
            ...players.map(p=>p.id)
        ) + 1;

    }


    players.push({

        id:newId,

        name:name,

        score:0,

        scores:Array(10).fill(0)

    });


    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );


    document.getElementById("newName").value="";


    showPlayers();

}



function deletePlayer(index){

    if(confirm("確定刪除此選手？")){

        players.splice(index,1);


        localStorage.setItem(
            "players",
            JSON.stringify(players)
        );


        showPlayers();

    }

}



showPlayers();