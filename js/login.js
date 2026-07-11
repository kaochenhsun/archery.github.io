function login(){


    const account = document.getElementById("account").value;

    const password = document.getElementById("password").value;



    // 預設管理員帳密
    const adminAccount = "admin";

    const adminPassword = "123456";



    if(
        account === adminAccount &&
        password === adminPassword
    ){


        localStorage.setItem(
            "adminLogin",
            "true"
        );


        alert("登入成功");


        location.href = "admin.html";


    }else{


        alert("帳號或密碼錯誤");


    }


}