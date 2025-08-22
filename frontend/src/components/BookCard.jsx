import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BookCard.css';

const BookCard = React.memo(({ book }) => {
  const navigate = useNavigate();

  const handleBuy = () => {
    navigate(`/book/${encodeURIComponent(book.title)}`);
  };

  return (
    <div className="book">
      <img src={book.image} alt={book.title} loading="lazy" />
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <button className="btn-grad" onClick={handleBuy} aria-label={`Read ${book.title}`}>Read Now</button>
    </div>
  );
});

export default BookCard;
