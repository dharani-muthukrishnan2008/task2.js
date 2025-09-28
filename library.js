let username=prompt("username","name");
let password=prompt("password","password");
if(username=="library" && password=="book123"){
    alert("continue");
}else{
    alert("Invalid login!");
}
let login=confirm("login is successful");
if(login==true){
    confirm("Do you want to borrow a book?");
}
let user=confirm("book category");
if(user==true){
    prompt("book category","1=Fiction, 2=Science, 3=History");
}
switch(true){
    case(user==1):
        alert("You selected Fiction");
        break;
    case(user==2):
        alert("You selected science");
        break;
    case(user==3):
        alert("You selected History");
        break;
    default:
        alert("Invalid category");
        break;
}
if(user==false){
    alert("Maybe next time! Goodbye!");
}