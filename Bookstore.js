//  Book class
var Book = /** @class */ (function () {
    function Book(_title, _author, _price, _quantityavailable) {
        this.title = _title;
        this.author = _author;
        this.price = _price;
        this.quantityavailable = _quantityavailable;
    }
    return Book;
}());
var b1info = {
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    publicationYear: 1999,
};
var b2info = {
    title: "Khasakkinte Itihasam",
    author: "O. V. Vijayan",
};
var b3info = {
    title: "Aadujeevitham",
    author: "Benyamin",
};
var b4info = {
    title: "Pathummayude Aadu",
    author: "Vaikom Muhammad Basheer",
    publicationYear: 1959,
};
var book1 = new Book(b1info.title, b1info.author, 350, 40);
var book2 = new Book(b2info.title, b2info.author, 299, 25);
var book3 = new Book(b3info.title, b3info.author, 199, 15);
var book4 = new Book(b4info.title, b4info.author, 250, 30);
var books = [book1, book2, book3, book4];
function BookArray() {
    books.map(function (b) { return console.log(" ".concat(b.title, " by ").concat(b.author, ", price:").concat(b.price)); });
}
BookArray();
