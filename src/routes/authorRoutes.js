// src/routes/authorRoutes.js
import express from "express";
import Author from "../models/Author.js";

const router = express.Router();

// Criar autor
router.post("/", async (req, res) => {
  try {
    const { name, birthdate, nationality } = req.body;
    if (!name || !birthdate || !nationality) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const parsedDate = new Date(birthdate);
    if (isNaN(parsedDate)) return res.status(400).json({ error: "Data inválida" });

    const author = await Author.create({ name, birthdate: parsedDate, nationality });
    res.status(201).json(author);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro interno ao criar autor" });
  }
});

// Listar autores
router.get("/", async (req, res) => {
  try {
    const authors = await Author.find().populate("books");
    res.json(authors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Atualizar autor
router.put("/:id", async (req, res) => {
  try {
    const updated = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Autor não encontrado" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Excluir autor
router.delete("/:id", async (req, res) => {
  try {
    const removed = await Author.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: "Autor não encontrado" });
    res.json({ message: "Autor removido" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
