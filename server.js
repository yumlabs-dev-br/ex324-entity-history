const express = require('express');
const app = express();
app.use(express.json());

// Sistema de produtos sem histórico de mudanças
let produtos = [
  { id: 1, nome: 'Notebook', preco: 3500, estoque: 50, updatedAt: new Date().toISOString() },
  { id: 2, nome: 'Mouse', preco: 150, estoque: 200, updatedAt: new Date().toISOString() },
];
let nextId = 3;

// Rotas existentes — não modifique a lógica principal
app.get('/produtos', (req, res) => res.json(produtos));
app.get('/produtos/:id', (req, res) => {
  const p = produtos.find(p => p.id === +req.params.id);
  if (!p) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(p);
});
app.put('/produtos/:id', (req, res) => {
  const idx = produtos.findIndex(p => p.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ erro: 'Não encontrado' });
  const anterior = { ...produtos[idx] };
  produtos[idx] = { ...produtos[idx], ...req.body, updatedAt: new Date().toISOString() };
  // TODO: registrar histórico aqui
  res.json(produtos[idx]);
});

// TODO: adicionar entidade ProdutoHistorico {id, produtoId, campo, valorAnterior, valorNovo, changedAt, changedBy}
// O histórico deve ser registrado automaticamente no PUT quando campos mudam
// GET /produtos/:id/historico — retorna todas as mudanças do produto em ordem cronológica

app.listen(3000);
