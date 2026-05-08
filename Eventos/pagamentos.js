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