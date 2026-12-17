// const cities = ["Abuja","Lagos" ,"Enugu" ,"Port Harcourt", "Uyo"]
//     console.log("These are the cities in Nigeria:" )

// for (let i = 0; i < cities.length; i++){
//     console.log(cities[i])
// }
// let scores = [35, 60, 25, 80, 45, 90, 15, 70];
// let i = 0

// let count = 0;
// let total = 0;
// while(i < scores.length){
//     if(scores[i] >=40){
//         total += scores[i]
//         count++
//     }
//         i++
// }
// console.log(count)
// console.log(total)
// let scores = [20, 55, 80, 35, 90, 45, 65, 30]
// let i = 0
// let count = 0;
// let total = 0;
// let average = 0
// while(i < scores.length){
//     if(scores[i]> 50){
//         console.log(scores[i])
//         count++
//         total = total + scores[i]
//       average = total / count

//     }
//  i++
// }

// console.log(count)
// console.log(total)
// console.log(average)

// let prices = [1500, 3000, 800, 4500, 2000, 6000, 1200, 3500];

// let i = 0;
// let count = 0;
// let total = 0;
// average = 
// highest = 0
// while(i < prices.length){
//   if(prices[i]>2000){
//     console.log(prices[i])
//       count++
//       total += prices[i]
//       average = total / count
//       if(prices[i] > highest){
//         highest = prices[i]
//       }

    
//   }
  
  
//   i++
// }
// console.log(count)
// console.log(total)
// console.log(average)
// console.log(highest)

// let expenses = [2500, 4000, 1500, 6000, 3500, 800, 7000, 2000];
// let ii = 0
// let count1 = 0
// total = 0
// highest = 0
// while(ii < expenses.length){
//   if(expenses[ii]> 3000){
//     console.log(expenses[ii])
//   count1++
//   total = total + expenses[ii]
//   if(expenses[ii] > highest){
//     highest = expenses[ii]
//   }}
//   ii++
// }
// console.log(count1)
// console.log(total)
// console.log(highest)


// let scores = [35, 80, 45, 95, 60, 25, 75, 90, 40];
//  let i =0
//  let count = 0 
//  let total = 0
//  let average = 0
//  let highest = 0
//  while(i < scores.length){
//   if(scores[i] > 50){
//     console.log(scores[i])
//     count++
//     total = total + scores[i]
//     average = total / count
//     if(scores[i] > highest){
//       highest = scores[i]}
//   }
//   i++
//  }
//  console.log(count)
//  console.log(total)
//  console.log(average)
//  console.log(highest)


// /* let sales = [2500, 6000, 1500, 8500, 4000, 2000, 9500, 3500, 7000];
// let i = 0
// let count = 0
// let total = 0
// let average = 0
// let highest = 0
// let lowest = Infinity;
// while(i < sales.length){
//   if(sales[i] > 3000){
//     console.log(sales[i])
//     count++
//   total = total + sales[i]
//   average = total / count
//   if(sales[i] > highest){
//     highest = sales[i]
//   }
//    if(sales[i] < lowest){
//     lowest = sales[i]
//    }   
// } 
    
   
       
//    i++ 
//     }


// console.log(count)
// console.log(total)
// console.log(average)
// console.log(highest)
// console.log(lowest)

 let sales = [1800, 4500, 2500, 7000, 1200, 5500, 3000, 8500, 4000]
 let i = 0
 let count = 0 
 let total = 0
 let average = 0
 let highest = 0
 let lowest = Infinity
 while(i < sales.length){
    if(sales[i]> 3000){
         console.log(sales[i])
    count++
    total = total + sales[i]
    average = total / count
    if(sales[i] > highest){
        highest = sales[i]
    }
    if(sales[i] < lowest){
        lowest = sales[i]
    }

    }
    i++
       
 }
 console.log(count)
 console.log(total)
 console.log(average)
 console.log(highest)
 console.log(lowest)

function greetPerson (name,timeofDay){
    console.log(`Good ${timeofDay} ${name}`)

}
greetPerson("David","Morning")
greetPerson("Chi","Evening")
greetPerson("Peter","Night")

let Rice = 4500
let  Beans = 3000
let Oil = 2500
function calculateshoppingTotal(Rice,Beans,Oil){
    console.log(Rice+Beans+Oil)
}
calculateshoppingTotal(Rice,Beans,Oil)

let Bread = 1500 
let Milk = 2500 
let Sugar = 1000 
let RiceT = 4000 
let Juice = 2000 
function calculateTotal(Bread,Milk,Sugar,RiceT,Juice){
 console.log(Bread+Milk+Sugar+RiceT+Juice)
}
calculateTotal(Bread,Milk,Sugar,RiceT,Juice)


let Mathematics = 85 
let English =  70 
let Biology  = 90
let Chemistry = 75
function calculatestudentMarks(Mathematics,English,Biology,Chemistry){
   console.log(Mathematics+English+Biology+Chemistry)
}
calculatestudentMarks(Mathematics,English,Biology,Chemistry)


function studentInformation(name,age,Country="Nigeria") {
    console.log(name)
    console.log(age)
    console.log(Country)

}
studentInformation("David",22)

function calculateshoppingBill(Rice,Beans,oil=1000){
    console.log(Rice)
    console.log(Beans)
    console.log(oil)
    console.log(Rice + Beans + oil)

}
calculateshoppingBill(5000,3000)

let basicSalary = 150000
let housingAllowance = 30000
let transportAllowance = 20000
function CalculateSalary(basicSalary,housingAllowance,transportAllowance=10000){
    console.log(basicSalary)
    console.log(housingAllowance)
    console.log(transportAllowance)
console.log(basicSalary+housingAllowance+transportAllowance)

}
CalculateSalary(150000,30000)


let customerName = "David";
let dataPrice = 5000;
let serviceCharge = 500;
function calculatedataPurchase(name,price,charge=200){
    console.log( "customer:" + name)
    console.log("Dataprice!:" + price)
    console.log("Servicecharge!:" + charge)
    console.log(price+charge)

}
calculatedataPurchase(customerName,dataPrice)

let customerName1 = "David";
let unitsUsed = 250;
let pricePerUnit;

function calculatelectricityBills(name,units,prices=40){
    console.log(name)
    console.log(units)
    console.log(prices)
    console.log( "Total electricity Bills :" + units*prices)

}
calculatelectricityBills(customerName1,unitsUsed)


function addNumbers(a, b) {
    console.log(a + b);
    
}

let result = addNumbers(10, 20);
console.log(result);

let student = {
  name:"david",
  age: 22,
  class: "SS3",
  country:"England",
  email:"david@gmail.com"
}; console.log(student)

function calculateprofit(sellingPrice,costPrice){
    return sellingPrice - costPrice

}
 let profit = calculateprofit(10000,6000)
 console.log(profit)

function calculateshoppingBill(price,quantity){
    return price * quantity
}
 let totalbill = calculateshoppingBill(2500,4)
 let finalbill = totalbill + 1000
 console.log(finalbill)

 function checkResult(score){
    if(score>50){
        return "Pass"
    }else{
        return "Fail"
    }

 }
 let studentResult = checkResult(75)
 console.log(studentResult)

 function calculateelectricityBills(units) {
    if(units> 100){
        return "High usage"
    }else{
        return "low usage"
    }

 }
 let usageResult = calculateelectricityBills(100)
 console.log(usageResult)
  
 function checkstudenGrade(score){
 if(score>70){
    return "Excellent"
 }
 else if(score>50){
    return "Pass"
 }else{
    return "Fail"
 }
 }
 let grade = checkstudenGrade(65)
 console.log(grade)


console.log(/*
    We are one* */)