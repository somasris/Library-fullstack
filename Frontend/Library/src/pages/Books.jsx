import { useEffect, useState } from "react";
import API from "../api";
import "./Books.css";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [publicationYear, setPublicationYear] = useState("");
  const [isbn, setIsbn] = useState("");
  const [editId, setEditId] = useState(null);

  // 🌙 DARK MODE STATE
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const role = localStorage.getItem("role");

  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const res = await API.get("/books/getbook");
      setBooks(res.data);
    } catch (err) {
      console.log("Fetch Error:", err);
      alert("Error loading books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // 🌙 APPLY DARK MODE
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // LOGOUT
  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  // ADD BOOK
  const addBook = async (e) => {
    e.preventDefault();
    try {
      await API.post("/books/addbook", {
        title,
        author: author || null,
        category,
        publication_year: publicationYear || null,
        isbn: isbn || null,
      });
      alert("Book added");
      clearForm();
      fetchBooks();
    } catch (err) {
      console.log("Add Error:", err.response?.data || err);
      alert("Add book failed");
    }
  };

  // DELETE BOOK
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await API.delete(`/books/deletebook/${id}`);
      alert("Deleted");
      fetchBooks();
    } catch (err) {
      console.log("Delete Error:", err.response?.data || err);
      alert("Delete failed");
    }
  };

  // EDIT CLICK
  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author || "");
    setCategory(book.category);
    setPublicationYear(book.publication_year || "");
    setIsbn(book.isbn || "");
  };

  // UPDATE BOOK
  const updateBook = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/books/updatebook/${editId}`, {
        title,
        author: author || null,
        category,
        publication_year: publicationYear || null,
        isbn: isbn || null,
      });
      alert("Updated");
      clearForm();
      fetchBooks();
    } catch (err) {
      console.log("Update Error:", err.response?.data || err);
      alert("Update failed");
    }
  };

  const clearForm = () => {
    setEditId(null);
    setTitle("");
    setAuthor("");
    setCategory("");
    setPublicationYear("");
    setIsbn("");
  };

  return (
    <div className="library-container">
      <h2>📚 Library Books</h2>

      {/* LOGOUT */}
      <button onClick={logout} className="logout-btn">Logout</button>

      {/* 🌙 DARK MODE BUTTON */}
      <button onClick={() => setDarkMode(!darkMode)} className="dark-toggle-btn"></button>


      <hr />

      {role === "owner" && (
        <form className="book-form" onSubmit={editId ? updateBook : addBook}>
          <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
          <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
          <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} required />
          <input placeholder="Publication Year" type="number" value={publicationYear} onChange={e=>setPublicationYear(e.target.value)} />
          <input placeholder="ISBN" value={isbn} onChange={e=>setIsbn(e.target.value)} />

          <button className={editId ? "update-btn" : "add-btn"} type="submit">
            {editId ? "Update Book" : "Add Book"}
          </button>

          {editId && (
            <button className="cancel-btn" type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      )}

      <hr />

      {books.map(book => (
        <div key={book.id} className="book-card">
          <b>{book.title}</b> - {book.author || "N/A"} ({book.category}) <br />
          Year: {book.publication_year || "N/A"} | ISBN: {book.isbn || "N/A"}

          {role === "owner" && (
            <div className="book-actions">
              <button className="edit-btn" onClick={()=>editBook(book)}>Edit</button>
              <button className="delete-btn" onClick={()=>deleteBook(book.id)}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
