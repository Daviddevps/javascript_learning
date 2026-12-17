let user ={
    name:"joseph Holmes",
    email:"joseph.holmes@example.com",
    position:"Software Engineer",
    city:"Lisbon",
    country:"Portugal",
    salary:5000,
    annualPay: function(){
        return this.salary * 12;
    }

}
console.log(user.annualPay())
 
let person = {
    name: "John",
    age: 30,
    greet: function() {
        console.log(`hello my name is ${this.name} and I am ${this.age} years old`);
    }
};
console.log(person.greet())

// nested object
let student = {
    id:101,
    name:"Grace",
    class:"SS3",
    scores: {
        math: 85,
        science: 90,
        english: 88
    },
   getAverage: function() {
        let total = this.scores.math + this.scores.science + this.scores.english;
        return total / 3;
    } 
};
console.log(student.getAverage().toFixed(2))