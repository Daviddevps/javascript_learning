const form=document.getElementById("checkform")
let display=document.getElementById("display")

form.addEventListener("submit",function(event){
    event.preventDefault();
    const fullName=document.getElementById("full-name").value;
    display.textContent=`welcome ${fullName}, you signed up successfully!`;
}
let error = ""
