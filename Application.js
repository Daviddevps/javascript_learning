let student = {
    id:101,
    name:"Daniel",
    class:"SS3",
    scores:[ 
        {subject : "Math", score:85},
        { subject : "English", score:72},
        {subject:"Biology", score:65}
  
    ]
}

for(let property in student){
    console.log(`${property} ${student[property]}`)
}                                                               
   let totalnumberStudents = []

for(let record of student.scores){
    console.log(`${record.subject}: ${record.score}`)

}  

let studentInformation=[];
studentInformation.push(student)
 function addstudentRecord(id,name,className,scores){
    const student = {
        id:id,
        name:name, 
        class:className,
        scores:scores
    }
studentInformation.push(student)
 }
 addstudentRecord("101", "Alice", "SS3",[
    {subject :"Mathemaics", score:90},
    {subject:"English", score:80},
    {subject:"Biology", score:75}

 ]);
 addstudentRecord("105", "Bob", "SS2",[ 
    {subject : "Mathematics", score:70},
    { subject: "English", score:60},
    { subject:"Biology", score:55}


 ])
 function deleteRecord(a,i) {
  if(a.length < i){
    console.log(`This record does not exist`)
  }else{
    let removed =   a.splice(i, 1);
      console.log(`${removed} has been deleted from the record`)
 
  }
  
}
deleteRecord(studentInformation,1);
function calculate_per_Students(student){
    let totalScore = 0
    let number_of_subjects = student.scores.length
    for(let record of student.scores){
        totalScore += record.score;
    }
    let AverageScore = totalScore / number_of_subjects


    return [totalScore,AverageScore]
  

}
// console.log()
function calculate_all_Students(studentInformation){
    for(let student of studentInformation){
        let [totalScore,AverageScore] = calculate_per_Students(student)
        console.log(`
            Student Name:${student.name}
            Total-Score:${totalScore}
            Average Score:${AverageScore.toFixed(2)}
            `)
    }
}
calculate_all_Students(studentInformation)


