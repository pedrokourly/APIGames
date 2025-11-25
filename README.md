# 🎮 API de Gerenciamento de Games

API REST desenvolvida em Node.js com Express.js para gerenciar uma coleção de games. Permite operações completas de CRUD (Create, Read, Update, Delete) com validação de dados e tratamento de erros robusto.

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação e Configuração](#-instalação-e-configuração)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Endpoints da API](#-endpoints-da-api)
- [Middlewares](#-middlewares)
- [Modelo de Dados](#-modelo-de-dados)
- [Exemplos de Uso](#-exemplos-de-uso)
- [Desafios e Soluções](#-desafios-e-soluções)

## ✨ Funcionalidades

A API oferece as seguintes funcionalidades:

- ✅ **Criar Game**: Cadastrar um novo jogo na coleção
- ✅ **Listar Games**: Consultar todos os jogos com suporte a filtros, ordenação e paginação
- ✅ **Buscar Game por ID**: Obter detalhes de um jogo específico
- ✅ **Atualizar Game**: Modificar informações de um jogo existente
- ✅ **Deletar Game**: Remover um jogo da coleção
- ✅ **Validação de Dados**: Validação automática de todos os campos
- ✅ **Tratamento de Erros**: Sistema centralizado de tratamento de erros
- ✅ **Logging de Requisições**: Registro detalhado de todas as requisições

## 🛠 Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express.js** - Framework web para Node.js
- **MongoDB Atlas** - Banco de dados NoSQL em nuvem
- **Mongoose** - ODM (Object Data Modeling) para MongoDB
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Middleware para habilitar CORS
- **Nodemon** - Ferramenta de desenvolvimento para auto-restart

## 📁 Estrutura do Projeto

```
APIGames/
├── src/
│   ├── config/
│   │   └── database.js          # Configuração da conexão com MongoDB
│   ├── controllers/
│   │   └── gameController.js    # Lógica de negócio do CRUD
│   ├── middlewares/
│   │   ├── errorHandler.js      # Tratamento centralizado de erros
│   │   ├── requestLogger.js     # Log de requisições
│   │   └── notFound.js          # Middleware 404
│   ├── models/
│   │   └── Game.js              # Schema e modelo do Game
│   ├── routes/
│   │   └── gameRoutes.js        # Definição das rotas da API
│   └── app.js                   # Configuração do Express
├── server.js                    # Ponto de entrada da aplicação
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore                   # Arquivos ignorados pelo Git
├── package.json                 # Dependências e scripts
└── README.md                    # Documentação do projeto
```

## 🚀 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Conta no MongoDB Atlas

### Passo a Passo

1. **Clone o repositório** (ou baixe o projeto)

```bash
git clone <url-do-repositorio>
cd APIGames
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do MongoDB Atlas.

4. **Inicie o servidor**

```bash
# Modo desenvolvimento (com auto-reload)
npm run dev

# Modo produção
npm start
```

A API estará disponível em `http://localhost:3000`

## 🔐 Variáveis de Ambiente

Configure as seguintes variáveis no arquivo `.env`:

```env
# Configurações do Servidor
PORT=3000
NODE_ENV=development

# MongoDB Atlas
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

### Como obter a URL do MongoDB Atlas:

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie um cluster gratuito
3. Vá em "Connect" → "Connect your application"
4. Copie a string de conexão e substitua `<username>`, `<password>` e `<database>`

## 🌐 Endpoints da API

### Base URL
```
http://localhost:3000/api/games
```

### Rotas Disponíveis

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/` | Health check da API |
| GET | `/api/status` | Status do servidor |
| POST | `/api/games` | Criar um novo game |
| GET | `/api/games` | Listar todos os games |
| GET | `/api/games/:id` | Buscar game por ID |
| PUT | `/api/games/:id` | Atualizar game |
| DELETE | `/api/games/:id` | Deletar game |

### Query Parameters (GET /api/games)

- `genero` - Filtrar por gênero (case-insensitive)
- `plataforma` - Filtrar por plataforma (case-insensitive)
- `sort` - Ordenar resultados (ex: `lancamento`, `-lancamento`)
- `limit` - Limitar número de resultados (padrão: 50)
- `page` - Número da página para paginação (padrão: 1)

## 🔧 Middlewares

### 1. **Middlewares Globais**

#### `express.json()`
- **Função**: Parseia o corpo das requisições em JSON
- **Uso**: Automático para todas as rotas

#### `cors()`
- **Função**: Habilita CORS (Cross-Origin Resource Sharing)
- **Uso**: Permite que a API seja acessada de diferentes origens

#### `express.urlencoded()`
- **Função**: Parseia dados de formulários URL-encoded
- **Uso**: Suporte para formulários HTML

### 2. **Middleware de Logging** (`requestLogger.js`)

- **Função**: Registra informações sobre cada requisição
- **Informações registradas**:
  - Timestamp
  - Método HTTP
  - URL requisitada
  - IP do cliente
  - Status da resposta
  - Tempo de duração

**Exemplo de saída:**
```
[2025-11-23T10:30:45.123Z] POST /api/games - IP: ::1
[2025-11-23T10:30:45.234Z] POST /api/games - Status: 201 - Duração: 111ms
```

### 3. **Middleware de Erros** (`errorHandler.js`)

- **Função**: Centraliza o tratamento de todos os erros
- **Tipos de erros tratados**:
  - ✅ Erros de validação (campos obrigatórios, formatos inválidos)
  - ✅ IDs inválidos (CastError do MongoDB)
  - ✅ Chaves duplicadas (código 11000)
  - ✅ JSON malformado (SyntaxError)
  - ✅ Erros internos do servidor

**Exemplo de resposta de erro:**
```json
{
  "success": false,
  "error": "Erro de validação",
  "details": [
    "O título do game é obrigatório",
    "O ano de lançamento deve ser maior ou igual a 1950"
  ]
}
```

### 4. **Middleware 404** (`notFound.js`)

- **Função**: Captura rotas não encontradas
- **Retorna**: Mensagem de erro 404 personalizada

## 📊 Modelo de Dados

### Schema do Game

```javascript
{
  titulo: String,       // Obrigatório, 2-100 caracteres
  genero: String,       // Obrigatório, 2-50 caracteres
  plataforma: String,   // Obrigatório, 2-50 caracteres
  lancamento: Number,   // Obrigatório, entre 1950 e ano atual + 5
  createdAt: Date,      // Automático
  updatedAt: Date       // Automático
}
```

### Validações Aplicadas

- **titulo**: String obrigatória, 2-100 caracteres
- **genero**: String obrigatória, 2-50 caracteres
- **plataforma**: String obrigatória, 2-50 caracteres
- **lancamento**: Número inteiro obrigatório, entre 1950 e (ano atual + 5)

### Índices

- Índice no campo `titulo` (ascendente)
- Índice no campo `genero` (ascendente)
- Índice no campo `lancamento` (descendente)

## 📝 Exemplos de Uso

### 1. Criar um Game

**Request:**
```http
POST /api/games
Content-Type: application/json

{
  "titulo": "The Legend of Zelda: Breath of the Wild",
  "genero": "Ação-Aventura",
  "plataforma": "Nintendo Switch",
  "lancamento": 2017
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Game criado com sucesso",
  "data": {
    "id": "673f1234567890abcdef1234",
    "titulo": "The Legend of Zelda: Breath of the Wild",
    "genero": "Ação-Aventura",
    "plataforma": "Nintendo Switch",
    "lancamento": 2017,
    "createdAt": "2025-11-23T10:30:45.123Z",
    "updatedAt": "2025-11-23T10:30:45.123Z"
  }
}
```

### 2. Listar Todos os Games

**Request:**
```http
GET /api/games
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "total": 2,
  "page": 1,
  "totalPages": 1,
  "data": [
    {
      "id": "673f1234567890abcdef1234",
      "titulo": "The Legend of Zelda: Breath of the Wild",
      "genero": "Ação-Aventura",
      "plataforma": "Nintendo Switch",
      "lancamento": 2017,
      "createdAt": "2025-11-23T10:30:45.123Z",
      "updatedAt": "2025-11-23T10:30:45.123Z"
    },
    {
      "id": "673f1234567890abcdef5678",
      "titulo": "God of War",
      "genero": "Ação",
      "plataforma": "PlayStation 4",
      "lancamento": 2018,
      "createdAt": "2025-11-23T11:15:30.456Z",
      "updatedAt": "2025-11-23T11:15:30.456Z"
    }
  ]
}
```

### 3. Listar com Filtros

**Request:**
```http
GET /api/games?genero=ação&sort=-lancamento&limit=10&page=1
```

### 4. Buscar Game por ID

**Request:**
```http
GET /api/games/673f1234567890abcdef1234
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "673f1234567890abcdef1234",
    "titulo": "The Legend of Zelda: Breath of the Wild",
    "genero": "Ação-Aventura",
    "plataforma": "Nintendo Switch",
    "lancamento": 2017,
    "createdAt": "2025-11-23T10:30:45.123Z",
    "updatedAt": "2025-11-23T10:30:45.123Z"
  }
}
```

### 5. Atualizar Game

**Request:**
```http
PUT /api/games/673f1234567890abcdef1234
Content-Type: application/json

{
  "lancamento": 2018
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Game atualizado com sucesso",
  "data": {
    "id": "673f1234567890abcdef1234",
    "titulo": "The Legend of Zelda: Breath of the Wild",
    "genero": "Ação-Aventura",
    "plataforma": "Nintendo Switch",
    "lancamento": 2018,
    "createdAt": "2025-11-23T10:30:45.123Z",
    "updatedAt": "2025-11-23T12:00:00.789Z"
  }
}
```

### 6. Deletar Game

**Request:**
```http
DELETE /api/games/673f1234567890abcdef1234
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Game deletado com sucesso",
  "data": {
    "id": "673f1234567890abcdef1234",
    "titulo": "The Legend of Zelda: Breath of the Wild",
    "genero": "Ação-Aventura",
    "plataforma": "Nintendo Switch",
    "lancamento": 2017
  }
}
```

## 🎯 Desafios e Soluções

### Desafio 1: Validação de Dados Robusta

**Problema**: Garantir que os dados inseridos sejam válidos antes de salvar no banco.

**Solução**: 
- Implementei validações no schema do Mongoose com mensagens customizadas
- Adicionei validação adicional no controller para campos obrigatórios
- Criei validadores personalizados (ex: ano deve ser inteiro, range de anos válidos)

### Desafio 2: Tratamento de Erros Consistente

**Problema**: Diferentes tipos de erros retornavam respostas inconsistentes.

**Solução**:
- Criei um middleware centralizado de tratamento de erros (`errorHandler.js`)
- Identifiquei e tratei especificamente cada tipo de erro (ValidationError, CastError, etc.)
- Padronizei o formato das respostas de erro com `success: false`

### Desafio 3: IDs Inválidos do MongoDB

**Problema**: Quando um ID inválido era enviado, a aplicação retornava erro genérico.

**Solução**:
- Adicionei validação usando `mongoose.Types.ObjectId.isValid()` antes de fazer queries
- Retorno erro 400 com mensagem clara quando o ID é inválido
- Evita que o erro seja propagado para o banco de dados

### Desafio 4: Logging de Requisições

**Problema**: Dificultar debug sem visibilidade das requisições.

**Solução**:
- Criei middleware `requestLogger` que registra todas as requisições
- Incluí informações como timestamp, método, URL, IP e tempo de resposta
- Utilizei evento `finish` do response para capturar o status final

### Desafio 5: Organização e Escalabilidade

**Problema**: Manter o código organizado e fácil de manter.

**Solução**:
- Implementei arquitetura MVC (Model-View-Controller)
- Separei responsabilidades em pastas (models, controllers, routes, middlewares)
- Usei padrão de módulos CommonJS para facilitar imports/exports

### Desafio 6: Segurança das Credenciais

**Problema**: Não expor credenciais do banco de dados.

**Solução**:
- Usei dotenv para variáveis de ambiente
- Criei `.env.example` com placeholders
- Adicionei `.env` ao `.gitignore`

### Desafio 7: Paginação e Filtros

**Problema**: Listar todos os dados pode sobrecarregar a API.

**Solução**:
- Implementei paginação com parâmetros `page` e `limit`
- Adicionei filtros por `genero` e `plataforma` usando regex
- Incluí ordenação customizável com parâmetro `sort`

## 📦 Scripts Disponíveis

```bash
# Iniciar servidor em produção
npm start

# Iniciar servidor em desenvolvimento (com auto-reload)
npm run dev
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

## 👨‍💻 Autor

Desenvolvido como projeto de estudo de API REST com Node.js, Express e MongoDB.

---

**Versão**: 1.0.0  
**Data**: Novembro de 2025  
**Status**: ✅ Completo e funcional
