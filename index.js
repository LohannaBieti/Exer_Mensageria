const express = require('express');
const app = express();

app.use(express.json());

app.post('/eventos/pedido', (req, res) => {
  const { produto, quantidade } = req.body;

  if (!produto || !quantidade) {
    return res.status(400).json({
      erro: 'Campos obrigatórios ausentes'
    });
  }

  console.log('Evento recebido:', req.body);

  return res.status(202).json({
    mensagem: 'Evento aceito'
  });
});

app.post('/eventos/pagamento', (req, res) => {
  const { pedidoId, valor, metodo } = req.body;

  if (!pedidoId || valor == null || !metodo) {
    return res.status(400).json({
      erro: 'Campos obrigatórios ausentes'
    });
  }

  if (valor < 0) {
    return res.status(400).json({
      erro: 'Valor inválido'
    });
  }

  console.log('Pagamento recebido:', req.body);

  return res.status(202).json({
    mensagem: 'Pagamento aceito'
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});