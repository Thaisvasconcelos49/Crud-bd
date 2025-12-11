import Book from "../models/Book.js";
import Author from "../models/Author.js";

// Criar livro
export const createBook = async (req, res) => {
  try {
    const { title, authorId } = req.body;

    if (!title || !authorId) {
      return res.status(400).json({ error: "Título e autorId são obrigatórios" });
    }

    // Verificar se o autor existe
    const author = await Author.findById(authorId);
    if (!author) {
      return res.status(404).json({ error: "Autor não encontrado" });
    }

    // Criar livro
    const book = await Book.create({
      title,
      authorId
    });

    // Relacionar livro ao autor
    author.books.push(book._id);
    await author.save();

    res.status(201).json(book);

  } catch (error) {
    console.error("Erro ao criar livro:", error);
    res.status(500).json({ error: error.message });
  }
};

// Listar livros
export const listBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("authorId");
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar livro por ID
export const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("authorId");
    if (!book) return res.status(404).json({ error: "Livro não encontrado" });

    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar livro
export const updateBook = async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Livro não encontrado" });
    }

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Excluir livro
export const deleteBook = async (req, res) => {
  try {
    const removed = await Book.findByIdAndDelete(req.params.id);

    if (!removed) {
      return res.status(404).json({ error: "Livro não encontrado" });
    }

    res.json({ message: "Livro removido" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
