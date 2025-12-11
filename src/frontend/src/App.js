// App.js
import { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3000" });

function App() {
  const [authors, setAuthors] = useState([]);
  const [books, setBooks] = useState([]);

  const [newAuthorName, setNewAuthorName] = useState("");
  const [newAuthorBirthdate, setNewAuthorBirthdate] = useState("");
  const [newAuthorNationality, setNewAuthorNationality] = useState("");

  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookAuthorId, setNewBookAuthorId] = useState("");

  const [editingAuthor, setEditingAuthor] = useState(null);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    fetchAuthors();
    fetchBooks();
  }, []);

  const fetchAuthors = async () => setAuthors((await api.get("/authors")).data);
  const fetchBooks = async () => setBooks((await api.get("/books")).data);

  const handleAddAuthor = async () => {
    await api.post("/authors", { name: newAuthorName, birthdate: newAuthorBirthdate, nationality: newAuthorNationality });
    setNewAuthorName(""); setNewAuthorBirthdate(""); setNewAuthorNationality("");
    fetchAuthors();
  };

  const handleAddBook = async () => {
    await api.post("/books", { title: newBookTitle, authorId: newBookAuthorId });
    setNewBookTitle(""); setNewBookAuthorId("");
    fetchBooks(); fetchAuthors();
  };

  const handleUpdateAuthor = async (id) => {
    await api.put(`/authors/${id}`, editingAuthor);
    setEditingAuthor(null); fetchAuthors();
  };

  const handleDeleteAuthor = async (id) => { await api.delete(`/authors/${id}`); fetchAuthors(); };
  const handleUpdateBook = async (id) => { await api.put(`/books/${id}`, editingBook); setEditingBook(null); fetchBooks(); };
  const handleDeleteBook = async (id) => { await api.delete(`/books/${id}`); fetchBooks(); fetchAuthors(); };

  return (
    <div style={{ padding: 20 }}>
      <h1>Sistema de Livros e Autores</h1>

      <h2>Adicionar Autor</h2>
      <input placeholder="Nome" value={newAuthorName} onChange={e => setNewAuthorName(e.target.value)} /><br />
      <input type="date" value={newAuthorBirthdate} onChange={e => setNewAuthorBirthdate(e.target.value)} /><br />
      <input placeholder="Nacionalidade" value={newAuthorNationality} onChange={e => setNewAuthorNationality(e.target.value)} /><br />
      <button onClick={handleAddAuthor}>Adicionar Autor</button>

      <hr />

      <h2>Adicionar Livro</h2>
      <input placeholder="Título" value={newBookTitle} onChange={e => setNewBookTitle(e.target.value)} /><br />
      <select value={newBookAuthorId} onChange={e => setNewBookAuthorId(e.target.value)}>
        <option value="">Selecione o autor</option>
        {authors.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
      </select><br />
      <button onClick={handleAddBook}>Adicionar Livro</button>

      <hr />

      <h2>Autores</h2>
      <ul>
        {authors.map(a => (
          <li key={a._id}>
            {editingAuthor?.id === a._id ? (
              <>
                <input value={editingAuthor.name} onChange={e => setEditingAuthor({ ...editingAuthor, name: e.target.value })} />
                <input value={editingAuthor.nationality} onChange={e => setEditingAuthor({ ...editingAuthor, nationality: e.target.value })} />
                <button onClick={() => handleUpdateAuthor(a._id)}>Salvar</button>
                <button onClick={() => setEditingAuthor(null)}>Cancelar</button>
              </>
            ) : (
              <>
                <strong>{a.name}</strong> - {a.nationality}<br />
                Livros: {a.books?.length ? a.books.map(b => b.title).join(", ") : "Nenhum"}<br />
                <button onClick={() => setEditingAuthor({ id: a._id, name: a.name, nationality: a.nationality })}>Editar</button>
                <button onClick={() => handleDeleteAuthor(a._id)}>Remover</button>
              </>
            )}
          </li>
        ))}
      </ul>

      <hr />

      <h2>Livros</h2>
      <ul>
        {books.map(b => (
          <li key={b._id}>
            {editingBook?.id === b._id ? (
              <>
                <input value={editingBook.title} onChange={e => setEditingBook({ ...editingBook, title: e.target.value })} />
                <button onClick={() => handleUpdateBook(b._id)}>Salvar</button>
                <button onClick={() => setEditingBook(null)}>Cancelar</button>
              </>
            ) : (
              <>
                <strong>{b.title}</strong><br />
                Autor: {b.authorId?.name}<br />
                <button onClick={() => setEditingBook({ id: b._id, title: b.title })}>Editar</button>
                <button onClick={() => handleDeleteBook(b._id)}>Remover</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
