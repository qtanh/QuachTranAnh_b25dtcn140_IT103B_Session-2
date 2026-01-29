let bookName = prompt("Enter book name: ");
let bookRenter = prompt("Book renter: ");
let rating = +prompt("Rating(1-5): ");
if (rating == 5 || rating == 4) {
        console.log("This is your most favourite book, read it right now");
        
} else if(rating == 3){
        console.log("This book is decent, you could rent it");
        
}else if(rating == 2||rating == 1){
        console.log("You can consider to take this book later");
        
}