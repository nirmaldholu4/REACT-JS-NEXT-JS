import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const books = [
  {
    booksname: "The Alchemist",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e",
    author: "Paulo Coelho",
    price: 299,
    pages: 208
  },
  {
    booksname: "Atomic Habits",
    image: "https://images.unsplash.com/photo-1511108690759-009324a90311",
    author: "James Clear",
    price: 499,
    pages: 320
  },
  {
    booksname: "Rich Dad Poor Dad",
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646",
    author: "Robert Kiyosaki",
    price: 399,
    pages: 336
  },
  {
    booksname: "The Psychology of Money",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
    author: "Morgan Housel",
    price: 350,
    pages: 256
  },
  {
    booksname: "Ikigai",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    author: "Hector Garcia",
    price: 299,
    pages: 208
  }
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App data={books}/>
  </StrictMode>,
)
