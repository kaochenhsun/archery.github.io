let players = JSON.parse(localStorage.getItem("players")) || [];


const exportList = document.getElementById("exportList");


// 顯示資料

players.forEach(player => {


    const tr = document.createElement("tr");


    tr.innerHTML = `

        <td>
            ${player.name}
        </td>

        <td>
            ${player.score || 0}
        </td>

    `;


    exportList.appendChild(tr);


});



// 匯出 CSV

function exportCSV(){


    let csv = "選手,總分\n";


    players.forEach(player=>{


        csv += `${player.name},${player.score || 0}\n`;


    });



    const blob = new Blob(

        [
            "\ufeff" + csv
        ],

        {
            type:"text/csv;charset=utf-8;"
        }

    );



    const url = URL.createObjectURL(blob);



    const link = document.createElement("a");


    link.href = url;


    link.download = "射箭成績.csv";


    link.click();



    URL.revokeObjectURL(url);


}