function register(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    
    localStorage.setItem("user", username);
    localStorage.setItem("pass", password);
    
    alert("Registration Successful");
    
    window.location="login.html";
    }
    
    function login(){
    
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    
    let storedUser = localStorage.getItem("user");
    let storedPass = localStorage.getItem("pass");
    
    if(user === storedUser && pass === storedPass){
    
    alert("Login Successful");
    
    window.location="dashboard.html";
    
    }
    else{
    
    alert("Invalid Username or Password");
    
    }
    
    }
    
    function logout(){
    
    window.location="login.html";
    
    }