import { useParams, Link } from 'react-router-dom';

function BookDetail({ books }) {
  const { title } = useParams();
  const book = books.find(b => b.title === decodeURIComponent(title));

  if (!book) {
    return <div>Book not found. <Link to="/">Go back</Link></div>;
  }

  return (
    <div style={{ textAlign: 'center', padding: '2em' }}>
      <h2 style={{ color: '#FEAC5E', fontSize: '2.2em' }}>{book.title}</h2>
      <p style={{ color: '#4A90E2', fontSize: '1.3em', marginBottom: '1em' }}>by {book.author}</p>
      <iframe
        src={book.pdf}
        title={book.title}
        width="800em"
        height="600px"
        style={{ border: '1px solid #ccc', borderRadius: '8px' }}
      />
      <div style={{ marginTop: '1em' }}>
        <Link to="/" style={{ color: '#FEAC5E', textDecoration: 'underline' }}>← Back to list</Link>
      </div>
    </div>
  );
}

export default BookDetail;