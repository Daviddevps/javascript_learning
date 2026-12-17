// // functioon funtion_name(){ to defined a function
// // code bo9ck

// //}
// /* function greetUser(user,first,last){
//     const username = user;
//     let fullname = fullName(first,last);
//     console.log(`your username is ${username}`);
//     console.log("Welcome, " + fullname); */
// // greetUser()
// // }

// /* unction fullName (first, last){
//     const fullname = `${first} ${last}`;
//     return fullname


// } */
// // fullName('james', 'john')
// //  greetUser ('Mary', 'David', 'Anna')
// /*
// function average_calc(total,numberofoccurence){
//     let average = total/ numberofoccurence
//     return average
// }
// total_scores = 2345
// number_of_students = 9
// let get_average = average_calc(total_scores, number_of_students)
// console.log(`The average score is ${get_average}`)
//  */
// /* function display(name,age){
//     console.log(`Your name is ${name} you are ${age} years old`)
// }
// display('johnson', 23)
//  */
// /* function counter(fullName){
//     console.log("David")
//     return ('Hello' + fullName)
// }
// counter('fullName')


//  */
// function greet(name,age){
//     return (`My name is ${name} i am ${age}  years old`)

// }

//     let results = greet('David', 14)
//     console.log(results)


// greet('David',14)


// function greetUser(fullName){
//     return ("Hello" + ' '+ fullName)
// }

//     let user = greetUser("David")
//     console.log(user)

// greetUser("David")
// function calculateTotal(price,quantity){
//     return (price * quantity)}

// let total = calculateTotal(500 ,4)
// console.log(total)

// calculateTotal(500, 4)
// function calcualtorTotal (){

//     return (500*4)
// }
// calcualtorTotal()
//     let answer = calcualtorTotal(500,4)
//     console.log(answer)

// function calculatePurchase(keyboard,mouse){
//     let totalPrice = keyboard + mouse
//     return (totalPrice)
// }
// let purchase = calculatePurchase(15000 , 80000);
// console.log(purchase)
// calculatePurchase(15000,80000)
//  function calculateAge(age,years){
//     return (`i am ${age} ${years} old`)
//  }
//  let newAge = calculateAge(14 , 2007)
//  console.log(newAge)

//  /* function substractNumbers(a,b){
//     return (50-20)

//  }
//  let substract = substractNumbers(50-20 )
//  console.log(substract)

//  function numberLogic(even,odd){
//     let even
//  */
// //  }
// // function checkEvenOrOdd(num) {
// //     if (num % 2 === 0) {
// //         console.log(num + " is an even number");
// //     } else {
// //         console.log(num + " is an odd number");
// //     }
// // }

// // checkEvenOrOdd(4); 
// // checkEvenOrOdd(7);  
// function calculateResult (examScore,testScore){
//     let totalScore =examScore + testScore
//     let bonus = 5
//     let finalScore = bonus + totalScore
//     return finalScore

// }let finalScore = calculateResult(60,25)
// console.log(finalScore)

// let number = 50
// while(number>=1){
//     console.log(number)
//     number--

// }
//  for (let multiply = 1; multiply <= 12; multiply++) {

//     console.log(`9 x ${multiply} = ${9 * multiply}`);

// }
  
//  let prices = [1500, 2500, 3000];
// let count = 0;
// let totalPain = 0;               // running total starts at 0

// while (count < prices.length) {   // use length instead of hardcoding 3
//   totalPain += prices[count];         // add the current price to the total
//   count++;
// }

// console.log(`total is ${totalPain}`); // 7000



// // let count2 = 20
// // while(count2>=1){
// //     console.log(count2)
// //     count2--
// // }
// // let count3 = 20
// // while(count3>2){
// //     console.log(count3)
// //     count3 -=2
// // }
// // let count4 = 1
// // while(count4<=12){
// //     console.log( `5 * ${count4 } = ${5 * count4}`)
// //     count4++
// // }
// //  let numbers1 = 1
// //  while(numbers1<15){
// //     if(numbers1 % 2 === 1){
// //         console.log(numbers1)
// //     }
// //     numbers1++
// //  }



//  /* let scores = [45, 60, 75, 30, 90];
//  for(let scoresN=0; scoresN <scores.length; scoresN++){
//     console.log(`total is ${scores[scoresN]}`)
//  }
//  */

// let scores_T = [45, 80, 35, 90, 60];
//  for(let i = 0; i<scores_T.length; i++){
//     if(scores_T[i]>=60){
//         console.log(scores_T[i]) 
//     }
//  }
//  let ages = [12, 18, 25, 35, 45];
//  for(let ages1 = 0; ages1<ages.length; ages1++){
// if(ages[ages1]<30){
//     console.log(ages[ages1])
// }
//  }
// let container =  [10, 20, 30, 40, 50]
// let container1 = 0
// while(container1<container.length){
//     console.log(container[container1])
//     container1++
// }

// let pricesSum = [200, 400, 600, 800, 1000];
// let sum = 0
//  let totalS = 0 

// while(sum<pricesSum.length){
//     totalS = totalS + pricesSum[sum]
//     sum++
// }
//     console.log(totalS)

// let numbers = [12, 15, 20, 7, 30, 9, 40];
// let evenNum = 0
// while(evenNum<numbers.length){
//     if(numbers[evenNum] % 2 === 0){
//         console.log(numbers[evenNum])
//     }
//     evenNum++
// }

let scores = [10, 15, 20, 25, 30, 35];
let scores_S = 0 
let sumTotal = 0 
while(scores_S<scores.length){
    if(scores[scores_S] % 2 === 0){
        sumTotal = scores[scores_S] + sumTotal

    }
    scores_S++
}console.log(sumTotal)


let sales = [2500, 6000, 1500, 8500, 4000, 2000, 9500, 3500]

function analyzeSales(){
    let i = 0
    let highsales = []
    let lowest = Infinity
    let highest = 0
    let count = 0
    let total = 0
    while(i < sales.length){
        if(sales[i] >= 3000){
            highsales.push(sales[i])
            count++
            total += sales[i]
            

            
        }
        if(sales[i] > 3000 && sales[i] > highest ){
            highest = sales[i]
        }
        if(sales[i] >= 3000 && sales[i] < lowest ){
            lowest = sales[i]
     
        }
        i++
    }
    average = total / count
return [highsales, count, total,lowest,highest,average]

}
let result =  analyzeSales()
console.log(result)


let score = [45, 80, 35, 90, 65, 25, 75, 50, 95];
function analyzeStudent(){
    let i = 0
    let passedStudent = []
    let count = 0
    let total = 0
    let lowest = Infinity
    let highest = 0
    let average = 0
    while(i < score.length){
        if(score[i] >= 50){
            passedStudent.push(score[i])
            count++
            total = total + score[i]

        }
        if(score[i] >= 50 && score[i] > highest ){
            highest = score[i]
        }
        if(score[i] >= 50  && score[i] < lowest){
            lowest= score[i]
        }

        i++

    }
    average = total / count 
return [passedStudent, count, total, average, highest, lowest]
}
let resultt = analyzeStudent()
console.log(resultt)


let students = ["David", "Alice", "Daniel", "Grace", "John", "Peter"];

let points = [45, 80, 35, 90, 65, 25];
function getpassedstudents(){
    let i = 0
    let passedStudent = []
   while(i < students.length){
    if(points[i] >= 50){
     passedStudent.push([students[i],points[i]])

    }
    i++
   }
   return passedStudent
}
let removed = getpassedstudents()
console.log(removed)

let student = ["David", "Alice", "Daniel", "Bob"];
function deleteRecord(a,i){
    if(a.length>i){
        let removed = a.splice(i,1)
        console.log(removed)
    }
    }
deleteRecord(student,2)
console.log(student)



let pupils = ["David", "Alice", "David", "Grace", "Alice", "John"];

function selectPupils(a) {
    let uniquePupils = [];
    let i = 0;

    while (i < a.length) {
        if (!uniquePupils.includes(a[i])) {
            uniquePupils.push(a[i]);
        }

        i++;
    }

    return uniquePupils;
}

let returned = selectPupils(pupils);
console.log(returned);