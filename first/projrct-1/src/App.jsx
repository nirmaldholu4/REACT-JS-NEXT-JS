import './App.css'

function App({ data }) {
  return (
    <>
      <div className="books">
        {data.map((book) => (
          <div key={book.booksname}>
            <img src={book.image} alt={book.booksname} />
            <h2>{book.booksname}</h2>
            <p>Author: {book.author}</p>
            <p>Price: ${book.price}</p>
            <p>Pages: {book.pages}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
