/**
 * Middleware de Logging
 * Registra informações sobre cada requisição recebida
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;

  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);

  // Registrar o tempo de resposta
  const start = Date.now();

  // Adicionar listener para quando a resposta terminar
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    
    console.log(`[${timestamp}] ${method} ${url} - Status: ${statusCode} - Duração: ${duration}ms`);
  });

  next();
};

module.exports = requestLogger;
