// const form=document.getElementById("checkform")
// let display=document.getElementById("display")
// form.addEventListener("click", function(event){
//     event.preventDefault();
//     const age = document.getElementById("checkAge").value;
//     if(age > 18){
//         display.textContent = "You are eligible to vote"
//     }else{
//         display.textContent = "You are not eligible to vote"
//     }
// });
let AccountBalancee = 50000;

function withdrawMoney(){
    let withdrawal = 12000;
  AccountBalancee -= withdrawal;
    console.log(AccountBalancee);
}
withdrawMoney();