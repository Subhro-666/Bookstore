import { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import BookCard from './components/BookCard';
import BookDetail from './components/BookDetail';

const API_BASE = import.meta.env.BACKEND_BASE_URL;

const books = [
  { title: 'Dune', author: 'Frank Herbert', image: 'https://covers.openlibrary.org/b/id/15092781-L.jpg', pdf: `${API_BASE}/api/books/dune.pdf` },
  { title: 'Robinson Crusoe', author: 'Daniel Defoe', image: 'https://archive.org/download/robinsoncrusoeau00defo/page/cover_w500_h500.jpg', pdf: `${API_BASE}/api/books/robinson-crusoe.pdf` },
  { title: 'The Invisible Man', author: 'H. G. Wells', image: 'https://covers.openlibrary.org/b/id/11475787-L.jpg', pdf: `${API_BASE}/api/books/invisible-man.pdf` },
  { title: "Harry Potter", author: 'J.K. Rowling', image: 'https://covers.openlibrary.org/b/id/7984916-L.jpg', pdf: `${API_BASE}/api/books/harry-potter.pdf` },
  { title: "The Merchant of Venice", author: 'William Shakespeare', image: 'https://covers.openlibrary.org/b/id/10786418-L.jpg', pdf: `${API_BASE}/api/books/merchant-of-venice.pdf` },
  { title: "Game of Thrones", author: 'George R. R. Martin', image: 'https://covers.openlibrary.org/b/id/15101997-L.jpg', pdf: `${API_BASE}/api/books/game-of-thrones.pdf` },
  { title: "My Fault", author: 'Mercedes Ron', image: 'https://covers.openlibrary.org/b/id/14369403-L.jpg', pdf: `${API_BASE}/api/books/my-fault.pdf` },
  { title: "Half Girlfriend", author: 'Chetan Bhagat', image: 'https://covers.openlibrary.org/b/id/15100312-L.jpg', pdf: `${API_BASE}/api/books/half-girlfriend.pdf` }
];

function App() {
  const [search, setSearch] = useState('');

  const filteredBooks = useMemo(() =>
    books.filter(book =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    ), [search]
  );

  return (
    <Router>
      <div className="App">
        <header>
          <h1>📚 The Last Page</h1>
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search books"
            />
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={
              filteredBooks.map((book) => (
                <BookCard key={book.title + book.author} book={book} />
              ))
            } />
            <Route path="/book/:title" element={<BookDetail books={books} />} />
          </Routes>
        </main>

        <footer>
          <p>&copy; 2025 TheLastPage.com. All Rights Reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
