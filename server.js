import express from "express";
import fs from "fs";    //to save to txt file

const app = express();  //app is the server

//Middleware to parse JSON and URL-encoded bodies (required to read POST data)
//ALLOWS EXPRESS TO READ JSON FORMAT:
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// POST /add-book (saves book detials to books.txt if all fields are valid)
app.post('/add-book', (req, res) => {
    const{name, isbn, author, year} = req.body;     //for object destructuring, 
                                                    //to extract data sent in the body of an HTTP POST request
    if (name && isbn && author && year){
        const line = `${name}, ${isbn}, ${author}, ${year}\n`;

        try{
            fs.appendFileSync('books.txt', line);
            res.send({success: true});
        } catch(err){
            res.send({success: false});
        }
    } else{
        res.send({success: false});
    }
});  

function getBooks() {
    try {
        const data = fs.readFileSync('books.txt', 'utf-8');
        return data.trim().split('\n').map(line => {
            const [name, isbn, author, year] = line.split(',');
            return { 
                name: name.trim(),      //trim to remove whitespace
                isbn: isbn.trim(), 
                author: author.trim(), 
                year: year.trim() 
            };
        });
    } catch (err) {
        return []; //returns empty array if file doesn't exist yet
    }
}

// GET /find-by-isbn-author (find by isbn AND author)
app.get('/find-by-isbn-author', (req, res) => {
    const{isbn, author} = req.query;        //query parameters are key-value pairs after "?" in a web address
    const books = getBooks();               //ex: http://localhost:3000/find-by-author?author=J.K+Rowling
    
    const match = books.find(b => b.isbn === isbn && b.author === author); //finds exact match
    res.send(match || "Book not found");
})

// GET /find-byauthor (find by author only)
app.get('/find-by-author', (req, res) => {
    const{author} = req.query;        //query parameters are key-value pairs after "?" in a web address
    const books = getBooks();               //ex: http://localhost:3000/find-by-author?author=J.K+Rowling
    
    const results = books.filter(b => b.author === author); //finds all books by that author
    res.send(results);
})

// start server
var port = 3000;            //http
app.listen(port, () => {
    console.log(`Server started at port ${port}`);
});


