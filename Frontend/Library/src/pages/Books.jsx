import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);
  const role = localStorage.getItem("role"); // "owner" or "user"
  const navigate = useNavigate();

  // Fetch all books from backend
  const fetchBooks = async () => {
    try {
      const res = await API.get("/books/getbook"); // Backend: /api/books/getbook
      setBooks(res.data); // res.data should be array of books
    } catch (err) {
      console.log(err);
      alert("Error fetching books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete book by ID
  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await API.delete(`/books/deletebook/${id}`);
      alert("Book deleted successfully");
      fetchBooks(); // refresh list
    } catch (err) {
      console.log(err);
      alert("Error deleting book");
    }
  };

  return (
    <div>
      <h2>Library Books</h2>

      {/* Add Book button only for owner */}
      {role === "owner" && (
        <button onClick={() => navigate("/books/createbook")}>Add Book</button>
      )}

      <div style={{ marginTop: "20px" }}>
        {books.length === 0 ? (
          <p>No books available</p>
        ) : (
          books.map((book) => (
            <div
              key={book.id} // Use book.id from MySQL
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <strong>{book.title}</strong> <em>({book.category})</em>

              {/* Owner buttons */}
              {role === "owner" && (
                <div style={{ marginTop: "10px" }}>
                  <button
                    onClick={() => navigate(`/books/updatebook/${book.id}`)}
                    style={{ marginRight: "10px" }}
                  >
                    Edit
                  </button>
                  <button onClick={() => deleteBook(book.id)}>Delete</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}