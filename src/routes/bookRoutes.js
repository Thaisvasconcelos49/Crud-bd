// src/routes/bookRoutes.js
import express from "express";
import mongoose from "mongoose";
import Book from "../models/Book.js";
import Author from "../models/Author.js";

const router = express.Router();

// Criar livro
router.post("/", async (req, res) => {
  try {
    const { title, authorId } = req.body;
    if (!title || !authorId) return res.status(400).json({ error: "Título e autorId são obrigatórios" });
    if (!mongoose.Types.ObjectId.isValid(authorId)) return res.status(400).json({ error: "ID do autor inválido" });

    const author = await Author.findById(authorId);
    if (!author) return res.status(404).json({ error: "Autor não encontrado" });

    const book = await Book.create({ title, authorId });
    author.books.push(book._id);
    await author.save();

    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro interno ao criar livro" });
  }
});

// Listar livros
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().populate("authorId");
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Atualizar livro
router.put("/:id", async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Livro não encontrado" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Excluir livro
router.delete("/:id", async (req, res) => {
  try {
    const removed = await Book.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: "Livro não encontrado" });
    // Remover do autor
    await Author.findByIdAndUpdate(removed.authorId, { $pull: { books: removed._id } });
    res.json({ message: "Livro removido" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
