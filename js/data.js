// GoldVine Publishers - Data Management
// This file handles all data storage and retrieval

// Initialize books data
let books = [
    { id: 1, title: "P1 Mathematics Learner's Book", class: "P1", subject: "Mathematics", level: "primary", price: 25000, author: "Mukasa John", description: "Comprehensive math skills for early learners covering numbers, shapes, and basic operations." },
    { id: 2, title: "P1 English Activity Book", class: "P1", subject: "English", level: "primary", price: 22000, author: "Sarah Namuli", description: "Fun-filled English activities to build reading and writing foundations." },
    { id: 3, title: "P4 Science Simplified", class: "P4", subject: "Science", level: "primary", price: 28000, author: "Dr. Luta", description: "Introduction to scientific concepts with practical experiments." },
    { id: 4, title: "P7 Social Studies", class: "P7", subject: "Social Studies", level: "primary", price: 35000, author: "M. Nanteza", description: "Complete PLE revision guide for SST with past papers." },
    { id: 5, title: "S1 Physics (CBC)", class: "S1", subject: "Physics", level: "secondary", price: 45000, author: "Dr. Luta James", description: "New Competence Based Curriculum - Mechanics, heat, and light." },
    { id: 6, title: "S1 Chemistry (CBC)", class: "S1", subject: "Chemistry", level: "secondary", price: 44000, author: "Prof. Okello", description: "Atoms, periodic table, and chemical reactions." },
    { id: 7, title: "S1 ICT (CBC)", class: "S1", subject: "ICT", level: "secondary", price: 40000, author: "S. Kintu", description: "Digital literacy, computer basics, and internet skills." },
    { id: 8, title: "S2 Biology (CBC)", class: "S2", subject: "Biology", level: "secondary", price: 46000, author: "Nanteza Mary", description: "Human body systems, genetics, and ecology." },
    { id: 9, title: "P5 Mathematics", class: "P5", subject: "Mathematics", level: "primary", price: 30000, author: "Mukasa John", description: "Fractions, decimals, and geometry for upper primary." },
    { id: 10, title: "S1 Geography (CBC)", class: "S1", subject: "Geography", level: "secondary", price: 38000, author: "M. Nanteza", description: "Physical and human geography with map work." }
];

let transactions = [];
let nextId = 11;

// Load data from localStorage
function loadData() {
    const storedBooks = localStorage.getItem('goldvine_books');
    if (storedBooks) {
        books = JSON.parse(storedBooks);
        nextId = Math.max(...books.map(b => b.id), 0) + 1;
    } else {
        localStorage.setItem('goldvine_books', JSON.stringify(books));
    }
    
    const storedTrans = localStorage.getItem('goldvine_transactions');
    if (storedTrans) {
        transactions = JSON.parse(storedTrans);
    } else {
        localStorage.setItem('goldvine_transactions', JSON.stringify(transactions));
    }
}

// Save books to localStorage
function saveBooks() {
    localStorage.setItem('goldvine_books', JSON.stringify(books));
}

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem('goldvine_transactions', JSON.stringify(transactions));
}

// Add a new book
function addBook(bookData) {
    const newBook = {
        id: nextId++,
        title: bookData.title,
        class: bookData.class,
        subject: bookData.subject,
        level: bookData.level,
        price: parseInt(bookData.price),
        author: bookData.author,
        description: bookData.description || 'Premium educational material'
    };
    books.push(newBook);
    saveBooks();
    return newBook;
}

// Delete a book
function deleteBook(bookId) {
    books = books.filter(b => b.id !== bookId);
    saveBooks();
    return true;
}

// Get all books
function getAllBooks() {
    return books;
}

// Get books by level
function getBooksByLevel(level) {
    return books.filter(b => b.level === level);
}

// Process payment
function processPayment(amount, customerName, paymentMethod, paymentDetails) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Validation
            if (paymentMethod === 'momo') {
                const phone = paymentDetails.phone;
                if (!phone || phone.length < 10) {
                    reject('Invalid phone number');
                    return;
                }
            }
            if (paymentMethod === 'card') {
                const cardNum = paymentDetails.cardNumber;
                if (!cardNum || cardNum.replace(/\s/g, '').length < 15) {
                    reject('Invalid card number');
                    return;
                }
            }
            
            const transaction = {
                id: Date.now(),
                customerName,
                amount,
                date: new Date().toLocaleString(),
                method: paymentMethod,
                reference: 'GV' + Date.now().toString().slice(-8)
            };
            transactions.push(transaction);
            saveTransactions();
            resolve(transaction);
        }, 1500);
    });
}

// Get all transactions
function getAllTransactions() {
    return transactions;
}

// Get total revenue
function getTotalRevenue() {
    return transactions.reduce((sum, t) => sum + t.amount, 0);
}

// Load data on script load
loadData();