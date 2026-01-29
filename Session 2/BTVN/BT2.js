let quantity = +prompt("Provide quantity of book: ");
if (quantity < 10) {
        console.log("Library have a few books");
        
} else if(quantity>=10 && quantity<=20){
        console.log("Library have just enough books");
        
}else{
        console.log("Library have many books");
        
}