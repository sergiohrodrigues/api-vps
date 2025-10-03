// server.js
import express from "express";

const app = express();
const PORT = 3000;

// Mock de filmes da Marvel (últimos lançamentos)
const filmes = [
  {
    id: 1,
    titulo: "Doutor Estranho no Multiverso da Loucura",
    ano: 2022,
    personagens: ["Doutor Estranho", "Feiticeira Escarlate", "América Chavez"],
  },
  {
    id: 2,
    titulo: "Thor: Amor e Trovão",
    ano: 2022,
    personagens: ["Thor", "Jane Foster", "Gorr"],
  },
  {
    id: 3,
    titulo: "Pantera Negra: Wakanda Para Sempre",
    ano: 2022,
    personagens: ["Shuri", "Namor", "Okoye"],
  },
  {
    id: 4,
    titulo: "Guardiões da Galáxia Vol. 3",
    ano: 2023,
    personagens: ["Peter Quill", "Rocket", "Gamora", "Drax", "Mantis"],
  },
  {
    id: 5,
    titulo: "As Marvels",
    ano: 2023,
    personagens: ["Capitã Marvel", "Ms. Marvel", "Monica Rambeau"],
  },
];

// Rota principal
app.get("/", (req, res) => {
  res.send("API da Marvel está rodando! 🚀");
});

// GET /filmes -> lista todos os filmes
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

// GET /filmes/:id -> detalhe de um filme
app.get("/filmes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const filme = filmes.find((f) => f.id === id);

  if (!filme) {
    return res.status(404).json({ mensagem: "Filme não encontrado" });
  }

  res.json(filme);
});

// Inicia servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
