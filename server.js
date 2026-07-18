const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (index.html)
app.use(express.static(__dirname));

/*
 * Rota POST
 */
app.post("/gerar", (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      erro: "JSON não enviado.",
    });
  }

  const roteiro = gerarRoteiro(req.body);

  res.json({
    roteiro,
  });
});

/*
 * Função que gera o roteiro
 */
function gerarRoteiro(dados) {
  const publico = (dados.publico || "Público não informado").toLowerCase();

  const linhas = [
    "Oferta: " + (dados.nomeOferta || "Não informada"),
    "Para quem é: " + publico,
    "O que você promete: " + (dados.resultado || "Não informado"),
  ];

  return linhas.join("\n");
}

app.listen(3000, () => {
  console.log("Servidor iniciado em http://localhost:3000");
});
