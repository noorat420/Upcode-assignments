//  Book class
class Book {
  title: string;
  author: string;
  price: number;
  quantityavailable: number;

  constructor(
    _title: string,
    _author: string,
    _price: number,
    _quantityavailable: number
  ) {
    this.title = _title;
    this.author = _author;
    this.price = _price;
    this.quantityavailable = _quantityavailable;
  }
}

type BookData = {
  title: string;
  author: string;
  publicationYear?: number;
};


const b1info: BookData = {
  title: "Wings of Fire",
  author: "A. P. J. Abdul Kalam",
  publicationYear: 1999,
};

const b2info: BookData = {
  title: "Khasakkinte Itihasam",
  author: "O. V. Vijayan",
};

const b3info: BookData = {
  title: "Aadujeevitham",
  author: "Benyamin",
};

const b4info: BookData = {
  title: "Pathummayude Aadu",
  author: "Vaikom Muhammad Basheer",
  publicationYear: 1959,
};


const book1 = new Book(b1info.title, b1info.author, 350, 40);
const book2 = new Book(b2info.title, b2info.author, 299, 25);
const book3 = new Book(b3info.title, b3info.author, 199, 15);
const book4 = new Book(b4info.title, b4info.author, 250, 30);

const books = [book1, book2, book3, book4];

function BookArray() {
  books.map((b) => console.log(` ${b.title} by ${b.author}, price:${b.price}`));
}
BookArray()