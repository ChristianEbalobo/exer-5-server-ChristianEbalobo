import needle from 'needle';

const baseUrl = 'http://localhost:3000';

//Test Case 1: Adding a book (POST)
const newBook = {
    name: "Harry Potter and the Philosopher's Stone",
    isbn: "978-0-7475-3269-9",
    author: "J.K Rowling",
    year: "1997"
};

needle.post(`${baseUrl}/add-book`, newBook, (err, res) => {
    console.log('POST /add-book Response:', res.body); // Expected: { success: true } [cite: 69]
});

//Test Case 2: Finding by ISBN and Author (GET)
needle.get(`${baseUrl}/find-by-isbn-author?isbn=978-0-7475-3269-9&author=J.K+Rowling`, (err, res) => {
    console.log('GET /find-by-isbn-author Response:', res.body);
});

//Test Case 3: Finding by Author (GET)
needle.get(`${baseUrl}/find-by-author?author=J.K+Rowling`, (err, res) => {
    console.log('GET /find-by-author Response:', res.body);
});