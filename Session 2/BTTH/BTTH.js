let username = prompt("Provide username: ") .toUpperCase();
let role = prompt("Role(admin, student, guest): ") .toLowerCase();
let currency  = +prompt("Amount of cash left: ");
let cardsstatus = prompt("Card's condition(true for available, false for locked): ") .toLowerCase();
let overtime = +prompt("Enter the amount of day that customer not return book in time: ");
console.log("Name: ",username);

switch (role) {
    case "admin":
        console.log("Permisson: Hi Admin, you have all permission on system");
        
        break;
    case "student":
        console.log("Permisson: Greeting student, you can borrow books from library");
        
        break;
    case "guest":
        console.log("Permisson: Hello guest, you can only read books here");
        
        break;
    default:
        console.log("Permisson: Role is not included in the list");
        
        break;
}
let check = username!= null && (role == "admin" || role== "student") && currency >0 && cardsstatus == "true";
if (check) {
    console.log("Result: Allow to take books away");
    
} else {
    console.log("Result: Request rejected");
    
}
if (overtime >=1 && overtime <=5 ) {
        console.log("Return book condition: " ,overtime, "days");
        console.log("You have to pay",overtime*5000, "VNĐ as a overitme fee");
        
} else if(overtime >=6 && overtime<=10 ){
        console.log("Return book condition: " ,overtime, "days");
        console.log("You have to pay", overtime*10000, "VNĐ as a overitme fee");
        
} else if(overtime == 0){
        console.log("Return book condition: " ,overtime, "day");
        console.log("Thanks for return it back on time!");
        
}else{
        console.log("Return book condition: " ,overtime, "days");
        console.log("You have to pay", overtime*200000, "VNĐ as a overitme fee, your account will be locked as our warning");
}
