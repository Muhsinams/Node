const readline=require('readline').createInterface({
    input:process.stdin,
    output:process.stdout,
});
const students=[
    {id:1,name:"Rajesh"},
    {id:2,name:"rahul"},
    {id:3,name:"sruthi"}
    
];
readline.question("ENTER THE STUDENT ID : ",(sid)=>{
    const student=students.find(s =>s.id==sid);
    if(student)
        console.log(`student name : ${student.name}`);
    else
        console.log("student not found");
});