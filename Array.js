const students = ["Alice", "Charles", "Angela", "Rose" ]
 const student_records = [
    ["charles", 25, "male" , "22 iwofe road"],
    ["Angela" ,23 , "female", " 12 Iwode rd ph"]


]
// console.log(students[0])

// Grow or add elements to an array
// students.push('Milton')
// console.log(students[students.length -1])
// students.unshift("martha")
// console.log(students)


// // shrink an array
// const deleted_name= students.pop()
// console.log(`${deleted_name } has been deleted from the records` )
// console.log(students)

for (let i = 0; i<students.length ;i++){
    console.log(students[i])

}
function calcualteBill(){
    let price = 3000
    let  quantity = 4
    return price + quantity 
}
let bill = calcualteBill()
console.log(bill)

function calculateshoppingBill(){
    let riceprice = 4000
    let quantity = 3
    return riceprice + quantity
}
let totalBill = calculateshoppingBill()
console.log(totalBill)


function employeeSalary(){
    let basicSalary = 150000
    let allowance = 3000
    return basicSalary + allowance
}
let finalSalary = employeeSalary()
console.log(finalSalary)

function calculateDataCost(){
    let dataPrice = 5000
    let serviceCharge = 500
    
    return dataPrice + serviceCharge

}
let totalcost = calculateDataCost(5000,500) + 1000
console.log(totalcost)
 function calculatestudentResult(){
    let mathematics = 80
    let english = 70
    let biology = 90
    return mathematics + english + biology
 }
 let totalMarks = calculatestudentResult()
 console.log(totalMarks)

 let total = 10000
 function calculateShopping(){
    let discount = 2000
    total -= discount
    console.log(total)
 }
 console.log(total)
 calculateShopping()

 let balance = 20000
 function withdrawMoney(){
    let withdrawal = 5000
    balance -= withdrawal
    console.log(balance)
 }
withdrawMoney()


let score = 60
function updatestudentScore(){
    let bonus = 15
    score = score + bonus
    // console.log(score)
}
updatestudentScore()
console.log(score)

let accountBalance = 50000
let shoppingBalance = 5000
function makePurchase(){
    let purchaseAmount = 12000
    accountBalance -= purchaseAmount
    accountBalance +=  shoppingBalance
    console.log(accountBalance)
}
makePurchase()
console.log(accountBalance)

function test() {
    if (true) {
        var price = 5000;
    }
    console.log(price);
}
test();

let basicSalary = 150000
function calculateSalary(){
    const allowance = 30000
    basicSalary += allowance
    console.log(basicSalary)
}
calculateSalary()

let studentScore = 65
function addBonus(){
    let bonus = 15
    studentScore += bonus
    console.log(studentScore)
} 
addBonus()

let calculateProfit = function(sellingPrice, costPrice){
    sellingPrice -= costPrice
    console.log(sellingPrice)

}
calculateProfit(10000,6000)



function checkstudentGrade(score){
    if(score > 80){
        return "A"
    }
    else if( score > 70){
        return "B"
    }
    else if(score > 60){
        return "C"
    }
    else{
        return "Fail"
    }
}
let result = checkstudentGrade(75)
console.log(result)

function calculateAverage(scores){
var i = 0
var total = 0
var average = 0
while(i < scores.length){
    total = total + scores[i]
    i++

}
  average = total / scores.length


return average
}
let result1 = calculateAverage([60,80,100])
console.log(result1)

let sales = [2500, 6000, 1500, 8500, 4000, 2000, 9500, 3500];
function findlowestSales(){
    let i = 0
    let lowest = Infinity
    while(i < sales.length){
        if(sales[i] < lowest){
            lowest = sales[i]
        }
        i++
    }
    return lowest 
}
let result2 =  findlowestSales()
console.log(result2)
