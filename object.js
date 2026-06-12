const students =
[
    {
        name: "Ritu Raj",
        totalMarks: 85,
        age: 22,
        city: "Delhi",
        isGraduated: true,
        registrationNumber: 12345,
        hobbies: ["Reading", "Traveling", "Cooking"],
    },
    {


        
        name: "Mradul",
        age: 19,
        totalMarks: 90,
        city: "Delhi",
        isGraduated: true,
        registrationNumber: 5678,
        hobbies: ["Reading", "Traveling", "Cooking"],
    },
    {
        name: "Harsh",
        age: 20,
        totalMarks: 88,
        city: "Delhi",
        isGraduated: true,
        registrationNumber: 78910,
        hobbies: ["Reading", "Traveling", "Cooking"],
    },
    {
        name: "Anandi",
        age: 19,
        totalMarks: 92,
        city: "Delhi",
        isGraduated: true,
        registrationNumber: 7789,
        hobbies: ["Reading", "Traveling", "Cooking"],
    }
];
console.log(students[0].registrationNumber);
console.log(students[0].hobbies[1]);

const updatedStudents = students.map(s => {
        const p=s.totalMarks/150*100;
       // s.percentage=p.toFixed(2).toString()+"%"; // Limiting percentage to 2 decimal places and converting to string- It was updating original value as same reference was being used.
       return {
        ...s,
        percentage:p.toFixed(2).toString()+"%" 
       }
});

console.log("Original Students:", students);
console.log("Updated Students with Percentage:", updatedStudents);

/* var newArray=[];
for(let i=0;i<students.length;i++){
    const p=students[i].totalMarks/150*100;
    newArray.push({
        name: students[i].name,
        totalMarks: students[i].totalMarks,
        age: students[i].age,
        city: students[i].city,
        isGraduated: students[i].isGraduated,
        registrationNumber: students[i].registrationNumber,
        hobbies: students[i].hobbies,
        percentage: p.toFixed(2) // Limiting percentage to 2 decimal places
    });
} */
//console.log("Students using for loop:", newArray);

//use reduce function to calculate average marks of all students
const averageMarks = students.reduce((acc, student) => acc + student.totalMarks, 0) / students.length;
console.log("Average Marks of Students:", averageMarks);

//Filter Function In JS: 

const studentsAbove85 = students.filter(student => student.totalMarks > 85);

console.log("Students with Total Marks above 85:", studentsAbove85);

//. Add result status to each student object based on their percentage (e.g., "Pass" if percentage is above 60%, otherwise "Fail").
const studentsWithResultStatus = students.map(student => {
    const percentage = student.totalMarks / 150 * 100;
    return {
        ...student,
        resultStatus: percentage > 60 ? "Pass" : "Fail"
    };
});

console.log("Students with Result Status:", studentsWithResultStatus);