let person = {
    name: "John",
    department: "Engineering",
    city: "New York",
    email: "john@example.com",
  };console.log(person)
   

  let user = new Object();
  user.name = "Jane";
  user.department = "Marketing";
  user.city = "Los Angeles";
  user.email = "jane@example.com";
  console.log(user)

  // looping through object properties
  for (let key in person) {
    console.log(`${key.toUpperCase()}: ${person[key]}`);
  }
  //  Accessing object properties using dot notation
  // using dot notation
  console.log(person.name);
  console.log(person.department);

  // using bracket notation
  console.log(person["city"]);
  console.log(person["email"]);

  // deleting a property from an object
 delete person.email;
  console.log(person);
