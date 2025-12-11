import Author from "../models/Author.js";

// Criar autor
export const createAuthor = async (req, res) => {
  try {
    const { name, birthdate, nationality } = req.body;

    if (!name || !birthdate || !nationality) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const parsedDate = new Date(birthdate);
    if (isNaN(parsedDate)) {
      return res.status(400).json({ error: "Data inválida! Use formato YYYY-MM-DD" });
    }

    const author = await Author.create({
      name,
      birthdate: parsedDate,
      nationality
    });

    res.status(201).json(author);
  } catch (error) {
    console.error("ERRO AO CRIAR AUTOR:", error);
    res.status(500).json({ error: "Erro interno ao criar autor" });
  }
};

// Listar autores
export const listAuthors = async (req, res) => {
  try {
    const authors = await Author.find().populate("books");
    res.json(authors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Buscar autor por ID
export const getAuthor = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id).populate("books");
    if (!author) return res.status(404).json({ error: "Autor não encontrado" });
    res.json(author);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Atualizar autor
export const updateAuthor = async (req, res) => {
  try {
    const updated = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Autor não encontrado" });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Excluir autor
export const deleteAuthor = async (req, res) => {
  try {
    const removed = await Author.findByIdAndDelete(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: "Autor não encontrado" });
    }

    res.json({ message: "Autor removido" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
