const isLogin = localStorage.getItem("adminLogin");


// 如果沒有登入，禁止進入管理頁

if(isLogin !== "true"){

    alert("請先登入管理員帳號");

    location.href = "login.html";

}