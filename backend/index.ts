import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const cursos = [
  { id: 1, nome: "Análise e Desenvolvimento de Sistemas" },
  { id: 2, nome: "Ciência da Computação" },
  { id: 3, nome: "Engenharia da Computação" },
];

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.post("/matricula", (req, res) => {
  const { nome, email, curso } = req.body;

  if (!nome || !email || !curso) {
    return res.status(400).json({ mensagem: "Dados inválidos" });
  }

  return res.status(201).json({ mensagem: "Matrícula criada com sucesso!" });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});