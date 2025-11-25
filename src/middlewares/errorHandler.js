/**
 * Middleware de Tratamento de Erros Centralizado
 * Captura e formata todos os erros da aplicação
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log do erro para o console (em desenvolvimento)
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Erro:', err);
  }

  // Erro de validação do Mongoose
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error.message = message;
    return res.status(400).json({
      success: false,
      error: 'Erro de validação',
      details: message
    });
  }

  // Erro de cast do Mongoose (ID inválido)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: 'ID inválido fornecido'
    });
  }

  // Erro de chave duplicada do MongoDB
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      error: `O campo '${field}' já existe no banco de dados`
    });
  }

  // Erro de sintaxe JSON
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'JSON inválido fornecido'
    });
  }

  // Erro padrão do servidor
  res.status(err.statusCode || 500).json({
    success: false,
    error: error.message || 'Erro interno do servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
