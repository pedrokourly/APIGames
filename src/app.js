const express = require('express');
const cors = require('cors');
const gameRoutes = require('./routes/gameRoutes');
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

/**
 * Configuração da aplicação Express
 */
const app = express();

// ===== MIDDLEWARES GLOBAIS =====

// CORS - Permitir requisições de outras origens
app.use(cors());

// Body Parser - Processar JSON no corpo das requisições
app.use(express.json());

// Body Parser - Processar dados de formulários URL-encoded
app.use(express.urlencoded({ extended: true }));

// Logger de requisições - Registrar todas as requisições
app.use(requestLogger);

// ===== ROTAS =====

// Rota de Health Check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API de Games está rodando! 🎮',
    version: '1.0.0',
    endpoints: {
      games: '/api/games'
    }
  });
});

// Rota de Status
app.get('/api/status', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

// Rotas de Games
app.use('/api/games', gameRoutes);

// ===== TRATAMENTO DE ERROS =====

// Middleware 404 - Rota não encontrada
app.use(notFound);

// Middleware de tratamento de erros centralizado
app.use(errorHandler);

module.exports = app;
