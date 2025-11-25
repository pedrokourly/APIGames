require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

// ===== CONFIGURAÇÃO =====
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ===== INICIALIZAÇÃO =====

/**
 * Função para iniciar o servidor
 */
const startServer = async () => {
  try {
    // Conectar ao banco de dados
    await connectDB();

    // Iniciar servidor
    const server = app.listen(PORT, () => {
      console.log('='.repeat(50));
      console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
      console.log(`📦 Ambiente: ${NODE_ENV}`);
      console.log(`🎮 API Games v1.0.0`);
      console.log('='.repeat(50));
    });

    // Tratamento de erros do servidor
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Erro: Porta ${PORT} já está em uso`);
      } else {
        console.error('❌ Erro no servidor:', error);
      }
      process.exit(1);
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      console.log(`\n⚠️  Sinal ${signal} recebido. Encerrando servidor...`);
      server.close(async () => {
        console.log('✅ Servidor encerrado');
        try {
          await require('mongoose').connection.close();
          console.log('✅ Conexão com MongoDB encerrada');
          process.exit(0);
        } catch (error) {
          console.error('❌ Erro ao encerrar conexão:', error);
          process.exit(1);
        }
      });

      // Forçar encerramento após 10 segundos
      setTimeout(() => {
        console.error('⚠️  Forçando encerramento...');
        process.exit(1);
      }, 10000);
    };

    // Listeners para sinais de encerramento
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

// Iniciar servidor
startServer();
