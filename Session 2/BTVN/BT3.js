let bookName = prompt("Enter book name: ");
let typeOfBook = prompt("Type of Book(science,history,literature,comic): ") .toLowerCase();
let bookCondition = +prompt("Book condition(1 for still, 0 for borrowed): ");
console.log("Book name: ",bookName);

switch (typeOfBook) {
    case "science":
            if (bookCondition==1) {
                console.log("This book do stock in library");
                
            } else {
                console.log("This book is already being taken away");
                
            }
        break;
    case "history":
            if (bookCondition==1) {
                console.log("This book do stock in library");
                
            } else {
                console.log("This book is already being taken away");
                
            }
        break;
    case "literature":
        console.log("This book could be read for entertaining");
        
        break;
    case "Comic":
        console.log("This book could be read for entertaining");
        
        break;
    default:
        console.log("That kind of book is not existed in library");
        
        break;
}