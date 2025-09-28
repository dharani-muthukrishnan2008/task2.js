let name=prompt("Enter your name","name");
let age=prompt("enter your age","18");
if(age>=18){
    alert("Hello " + name + ",you are eligible for vote");
}else{
    alert("Sorry " + name + ",you are not eligible for vote");
}
let result=confirm("Do you want to check again?");
if(result==true){
    alert("repeat");
}else{
    alert("Goodbye!");
}
