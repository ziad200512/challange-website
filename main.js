var categoryBtn = document.querySelectorAll(".cat-btn");
var books = document.querySelectorAll(".book-card");
var searchInput = document.querySelector('input[type="text"]')
var searchBtn = document.querySelector('button[type="button"]')

categoryBtn.forEach(function(button){
    button.addEventListener("click" , function(){

        var category = this.innerText;
      console.log(category);
      
       books.forEach(function(book) {
        var bookCategory = book.dataset.category;
        if (category === "All Books" || bookCategory === category){
            book.style.display ="";
        }else {
            book.style.display = "none"
        }
       }) 
    })
});


   searchInput.addEventListener("input" , function(){
    var searchValue = searchInput.value.toLowerCase().trim();

    books.forEach(function(book){
        var bookText = book.innerText.toLowerCase();
        if (bookText.includes(searchValue)) {
            book.style.display = "" ;
        } else {
            book.style.display = "none";
        }
    })
})

