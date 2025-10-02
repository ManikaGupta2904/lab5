const student{
 name = "kavan",         
 age = 21;                
 isStudent = true; 
}       


if (isStudent) {
    console.log("Is a student.");
} else {
    console.log("Is not a student.");
}

let ageAfterEightYears = student.age + 8;

document.getElementById("output").innerHTML =
    `${student.name} is ${student.age} years old, in 8 years they will be ${ageInEightYears}.`;
