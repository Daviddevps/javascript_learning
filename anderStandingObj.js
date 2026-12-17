let student = {
    name: "David",
    Id: 101,
    Department: "Computer_Science",
    Degree:"Full_time",
    Score:[
         {subject : "Math", score:85},
        { subject : "English", score:72},
        {subject:"Biology", score:65}
  
    ]
}

 let studentInformation = []
 studentInformation.push(student)

 for(let record of student.Score){
    console.log(record.score)
 }

 function addstudentRecord(name,Id,Department,Degree,Score){

    let student = {
      name:name,
       Id:Id,
       Department:Department,
        Degree:Degree,
        Score:Score,

       
    };
    studentInformation.push(student)


}
 
addstudentRecord("Daniel",103,"mathematics","Full-Time",[
    {subject :"Mathemaics", score:90},
    {subject:"English", score:80},
    {subject:"Biology", score:75}

])

addstudentRecord("Mary",107,"Social-Science","Full-Time",[
    {subject :"Mathemaics", score:75},
    {subject:"English", score:82},
    {subject:"Biology", score:80}

])
function deleteRecord(a,i){
    if(i < 0 || i>=a.length){
        console.log("Does not exist")
    }else{
      let removed =  a.splice(i,1)

      console.log(`${removed} had been deleted from the record` )

    }

}
deleteRecord(studentInformation,1)

function calculate_per_Student(student){
 let totalScore = 0
 let Average = student.Score.length
for(let record of student.Score){
    totalScore += record.score

}
let AverageTotal = totalScore / Average
// calculate for Grade 
let grade = ""
if (AverageTotal >= 70){
    grade = "A"
}
else if (AverageTotal >= 60){
    grade = "B"
}
else if(AverageTotal >= 50){
    grade = "C"
}
else if(AverageTotal >= 45){
    grade = "D"
}
else if(AverageTotal >= 40){
    grade = "E"
}
else{
    grade = "Fail"
}



return [AverageTotal,totalScore,grade]
}
function calculate_all_Student(studentInformation){
    for(let student of studentInformation){
        let [AverageTotal,totalScore,grade] = calculate_per_Student(student)
        // Addding new properties to an oobjeat
        student.totalScore = totalScore
        student.AverageTotal = AverageTotal
        student.grade = grade
        console.log(`
    Score:${student.name}
    Total:${student.totalScore}
    Average:${student.AverageTotal}
    Grade:${student.grade}
    `)
    

    }

}
calculate_all_Student(studentInformation)

function searchStudent(id,studentInformation){
    let studentInfo = ""
    for(let student of studentInformation){
        if(student.Id === id){
             studentInfo =  `
            Student id:${student.Id}
            Studnet name:${student.name}`
        
        }
        
    }
    if (studentInfo){
        console.log(studentInfo)
    }else{
        console.log("This record does not exist")
    }

    
}
//  searchStudent(101,studentInformation)

for(let student of studentInformation){
    console.log(student)
}

function count_passed_student(studentInformation){
    let passedStudent = 0
    let failedStudent = 0
    for(let student of studentInformation){
        if(student.AverageTotal >= 50){
            passedStudent++
        }else{
        failedStudent++
        }
    }
    return `Number of passed students: ${passedStudent}\nNumber of failed students:${failedStudent}`
}
let returned = count_passed_student(studentInformation)
console.log(returned)