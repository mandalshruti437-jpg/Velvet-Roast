function login() {
   let email=document.getElementById('email').value;
   let password=document.getElementById('password').value;
   let error=document.getElementById('error');
    
   if(email==="shrt@3211" && password==="3211")
   {
     localStorage.setItem("isLoggedIn","true");
    localStorage.setItem("user",email);

     window.location.href="home.html";
   }
   else{
    error.innerHTML="Invalid email or password"; 
}
}

function togglePassword(){
    let passwordInput = document.getElementById("password");

    if (passwordInput.type === "password") 
    {
        passwordInput.type = "text";
    }
    else{
       passwordInput.type = "password";
    }
}
