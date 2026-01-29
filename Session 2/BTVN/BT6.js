let bookName = prompt("Book name: ");
let bookRenter = prompt("Book renter name: ");
let bookCondition = +prompt("Book condition(1 for avilable, 2 for borrowed, 3 for not on stock): ");
if (bookCondition == 2) {
    let borrowedDays = +prompt("Rented day: ");
}
let libraryCard = +prompt("Library card(1 for having a library card, 0 for not owned it): ");
if (libraryCard !=1 && libraryCard !=0) {
    console.log("Information is not suitable");
}
switch (bookCondition) {
    case 1:
        if (libraryCard ==1) {
            console.log("Congratulation. you can take this book away");
            
        }
        break;
    case 2:
        if(borrowedDays<=30){
            if (libraryCard ==1) {
                console.log("This book is already rented by someone else, please be patient until they return it");
                
            }else{
                console.log("You can not borrow a book with out a library card");
                
            }
        }
        break;
    case 3:
        console.log("This book currently not existing in our library, you could rent it later");
        
        break;
    default:
        console.log("Information is not suitable");
        break;
}