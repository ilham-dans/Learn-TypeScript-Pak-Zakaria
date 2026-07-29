/**
 * 
 * The school library is building a digital catalog to help students search for books. 
 * Every book must store its ISBN number, title, author's name, total number of pages, 
 * book category, and whether the book is currently available for borrowing.
 * 
 * Task:
 * 1. Define a proper type for the book information.
 * 2. Implement a type that you defined on 3 books data.
 * 
 * display the book data using console.log.
 */

interface Student{
    name : string;
    ID : string | number;
    books : Books;
}

interface Books{
    ISBN : Number;
    title : string;
    authorName : String;
    pages : number;
    category : string;
    status : string;
}

const zarathustra: Books = {
    ISBN: 9780140441185,
    title: "Thus Spoke Zarathustra",
    authorName: "Friedrich Nietzsche",
    pages: 352,
    category: "Philosophy",
    status: "Available",
};

const atomicHabits: Books = {
    ISBN: 9780735211292,
    title: "Atomic Habits",
    authorName: "James Clear",
    pages: 320,
    category: "Self-Help",
    status: "Available",
};

const fortyEightLaws: Books = {
    ISBN: 9780140280197,
    title: "The 48 Laws of Power",
    authorName: "Robert Greene",
    pages: 480,
    category: "Psychology",
    status: "Borrowed",
};

console.log(zarathustra);
console.log(atomicHabits);
console.log(fortyEightLaws);