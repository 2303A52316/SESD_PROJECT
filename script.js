// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Show view books by default
    showViewBooks();

    // Event listeners
    document.getElementById('addBookBtn').addEventListener('click', showAddBook);
    document.getElementById('viewBooksBtn').addEventListener('click', showViewBooks);
    document.getElementById('addBookForm').addEventListener('submit', addBook);
    document.getElementById('cancelAdd').addEventListener('click', showViewBooks);
    document.getElementById('backToAdd').addEventListener('click', showAddBook);
    document.getElementById('searchBtn').addEventListener('click', searchBooks);
    document.getElementById('clearSearchBtn').addEventListener('click', clearSearch);

    // Load books on view
    loadBooks();
});

// Show/Hide sections
function showAddBook() {
    document.getElementById('addBookSection').classList.remove('hidden');
    document.getElementById('viewBooksSection').classList.add('hidden');
}

function showViewBooks() {
    document.getElementById('addBookSection').classList.add('hidden');
    document.getElementById('viewBooksSection').classList.remove('hidden');
    renderBooks(books); // Render all books
}

// Books array (loaded from localStorage)
let books = JSON.parse(localStorage.getItem('libraryBooks')) || [];

// Add a new book
function addBook(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const isbn = document.getElementById('isbn').value;
    const year = document.getElementById('year').value;

    const newBook = {
        id: Date.now(), // Simple unique ID
        title,
        author,
        isbn,
        year
    };

    books.push(newBook);
    saveBooks();
    document.getElementById('addBookForm').reset();
    alert('Book added successfully!');
}

// Render books
function renderBooks(filteredBooks = books) {
    const booksList = document.getElementById('booksList');
    const noBooksMessage = document.getElementById('noBooksMessage');

    booksList.innerHTML = '';

    if (filteredBooks.length === 0) {
        noBooksMessage.classList.remove('hidden');
        return;
    }

    noBooksMessage.classList.add('hidden');

    filteredBooks.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-info">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Year:</strong> ${book.year}</p>
            </div>
            <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
        `;
        booksList.appendChild(bookCard);
    });
}

// Delete a book
function deleteBook(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        books = books.filter(book => book.id !== id);
        saveBooks();
        renderBooks();
    }
}

// Search books
function searchBooks() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(query) || 
        book.author.toLowerCase().includes(query)
    );
    renderBooks(filteredBooks);
}

// Clear search
function clearSearch() {
    document.getElementById('searchInput').value = '';
    renderBooks();
}

// Save to localStorage
function saveBooks() {
    localStorage.setItem('libraryBooks', JSON.stringify(books));
}

// Load books (called on init)
function loadBooks() {
    // Books are already loaded from localStorage at the top
}