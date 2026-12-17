const form=document.getElementById("Loginform");
const display=document.getElementById("display");
const original_password= "pwd1234";
const original_username= "user1234";
form.addEventListener("submit", function(event){
     event.preventDefault();
     const username=document.getElementById("username").value;
     const password=document.getElementById("password").value;
     if(username===original_username && password===original_password){
        display.textContent=`Login successful`;
        console.log(`Login successful`);
     }
     else{
        // display.textContent=`Invalid username or password`;
        console.log(`Invalid username or password`);
     }
    
 });