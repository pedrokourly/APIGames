const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');

/**
 * Rotas para gerenciamento de Games
 * Base URL: /api/games
 */

// @route   POST /api/games
// @desc    Criar um novo game
// @access  Public
router.post('/', gameController.criarGame);

// @route   GET /api/games
// @desc    Listar todos os games (com suporte a filtros e paginação)
// @query   genero, plataforma, sort, limit, page
// @access  Public
router.get('/', gameController.listarGames);

// @route   GET /api/games/:id
// @desc    Buscar um game específico pelo ID
// @access  Public
router.get('/:id', gameController.buscarGamePorId);

// @route   PUT /api/games/:id
// @desc    Atualizar informações de um game
// @access  Public
router.put('/:id', gameController.atualizarGame);

// @route   DELETE /api/games/:id
// @desc    Deletar um game
// @access  Public
router.delete('/:id', gameController.deletarGame);

module.exports = router;
