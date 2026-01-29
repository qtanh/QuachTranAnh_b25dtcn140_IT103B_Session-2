let bookName = prompt("Enter book name: ");
let author = prompt("Provide author name: ");
let publishYear = +prompt("Publish year: ");
console.log("Book name: ",bookName);
console.log("Author: ",author);

if (2026-publishYear==0) {
        console.log("New book");
        
} else if(2026-publishYear >=1 && 2026-publishYear<=5){
        console.log("Pretty new book");
        
}else{
        console.log("Old book");
        
}