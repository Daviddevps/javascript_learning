let display = document.getElementById("display1")
let PasswordDisplay = document.getElementById("display2")
const original_password = "David2007";
const original_Email = "example@gmail.com";
let form = document.getElementById("container")
let displayAge = document.getElementById("agedisplay")
 let footer = document.getElementById("footer")


let now = new Date()
footer.textContent = now.getFullYear()

display.style.color = "red"
display.style.fontWeight = "bolder"
 display.style.color = "red"
display.style.fontWeight = "bolder"

form.addEventListener("submit", function(event){
    event.preventDefault()
    display.textContent = ""
    PasswordDisplay.textContent = ""
  
    let inputEmail = document.getElementById("email").value
    let inputPassword = document.getElementById("password").value
    let dob = document.getElementById("DOB").value

     birthday = new Date(dob)
      today = new Date()
  let age = today.getFullYear() - birthday.getFullYear()

    let error = " "
    
     if (inputPassword.length < 8) {
        error += ` Your password is too short. Password should be 8 characters or more.`
        
    } 
      if (age < 18){
    error += `\n You are less than the required age.`
  }

     if (inputEmail === original_Email && inputPassword === original_password) {
    PasswordDisplay.textContent = "This credential are correct"
    }

    else {
        error+= `\n Your Email or Password is not correct.`
        
    }

display.textContent = error
})

















// let display = document.getElementById("display1")
// let PasswordDisplay = document.getElementById("display2")
// const original_password= "David";
// const original_Email= "example@gmail.com";
// // let button = document.getElementById("btn")
// let form = document.getElementById("container")

// form.addEventListener("submit", function(event){
//     event.preventDefault()
//     display.textContent = ""
//     PasswordDisplay = ""
//     let inputEmail = document.getElementById("email").value
//    let inputPassword = document.getElementById("password").value
//    if(inputEmail=== original_Email && inputPassword===original_password){
//     PasswordDisplay.textContent=`This credential are correct`
//    }else if(inputPassword.length >=8){
//     display.textContent = `Your password is too long `
//    }
//    else {
//     display.textContent = `Your Email or Password is not correct`
//     display.style.color = 'red'
//     display.style.fontWeight = "bolder"
//    }
    

// })