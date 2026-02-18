import { useEffect, useState } from "react";
import API from "../api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);

  const role = localStorage.getItem("role");

  const fetchBooks = async () => {
    const res = await API.get("/books/getbook");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const addBook = async (e) => {
    e.preventDefault();
    await API.post("/books/addbook", { title, author, category });
    alert("Book added");
    setTitle(""); setAuthor(""); setCategory("");
    fetchBooks();
  };

  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
  };

  const updateBook = async (e) => {
    e.preventDefault();

    await API.put(`/books/updatebook/${editId}`, {
      title,
      author,
      category,
    });

    alert("Updated");
    setEditId(null);
    setTitle(""); setAuthor(""); setCategory("");
    fetchBooks();
  };

  return (
    <div>
      <h2>Library Books</h2>
      <button onClick={logout}>Logout</button>

      {role === "owner" && (
        <form onSubmit={editId ? updateBook : addBook}>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
          <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Author" />
          <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category" />

          <button type="submit">{editId ? "Update" : "Add"}</button>
        </form>
      )}

      {books.map(book => (
        <div key={book.id}>
          {book.title} - {book.author} ({book.category})
          {role==="owner" && (
            <>
              <button onClick={()=>editBook(book)}>Edit</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
