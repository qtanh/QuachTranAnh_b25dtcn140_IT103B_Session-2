let bookName = prompt("Book name: ");
let bookCondition = +prompt("Book condition (1 for on stock, 0 for rented): ");
let publishYear = +prompt("Publish year: ");
switch (bookCondition) {
    case 1:
        if (2026-publishYear <=5) {
                console.log("This book is new and on stock");
                
        } else{
                console.log("This book is on stock however, this have been release for a long time ago");
                
        }
        break;
    case 0:
        if (2026-publishYear <=10) {
                console.log("This book is already be taken away but, you could borrow it later");
                
        } else {
                console.log("This book is borrowed and pretty old");
                
        }
        break;
    default:
        console.log("Option is not available on menu");
        
        break;
}