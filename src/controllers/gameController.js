const Game = require('../models/Game');
const mongoose = require('mongoose');

/**
 * Controller para operações CRUD de Games
 */
const gameController = {
  /**
   * @desc    Criar um novo game
   * @route   POST /api/games
   * @access  Public
   */
  async criarGame(req, res, next) {
    try {
      const { titulo, genero, plataforma, lancamento } = req.body;

      // Validação básica
      if (!titulo || !genero || !plataforma || !lancamento) {
        return res.status(400).json({
          success: false,
          error: 'Todos os campos são obrigatórios: titulo, genero, plataforma, lancamento'
        });
      }

      const game = await Game.create({
        titulo,
        genero,
        plataforma,
        lancamento
      });

      res.status(201).json({
        success: true,
        message: 'Game criado com sucesso',
        data: game
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * @desc    Listar todos os games
   * @route   GET /api/games
   * @access  Public
   */
  async listarGames(req, res, next) {
    try {
      // Parâmetros de query para filtros e ordenação
      const { genero, plataforma, sort = '-lancamento', limit = 50, page = 1 } = req.query;

      // Construir filtro
      const filter = {};
      if (genero) filter.genero = new RegExp(genero, 'i');
      if (plataforma) filter.plataforma = new RegExp(plataforma, 'i');

      // Calcular paginação
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Buscar games
      const games = await Game.find(filter)
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip);

      // Contar total de documentos
      const total = await Game.countDocuments(filter);

      res.status(200).json({
        success: true,
        count: games.length,
        total,
        page: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        data: games
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * @desc    Buscar um game pelo ID
   * @route   GET /api/games/:id
   * @access  Public
   */
  async buscarGamePorId(req, res, next) {
    try {
      const { id } = req.params;

      // Validar ID do MongoDB
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido fornecido'
        });
      }

      const game = await Game.findById(id);

      if (!game) {
        return res.status(404).json({
          success: false,
          error: 'Game não encontrado'
        });
      }

      res.status(200).json({
        success: true,
        data: game
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * @desc    Atualizar um game existente
   * @route   PUT /api/games/:id
   * @access  Public
   */
  async atualizarGame(req, res, next) {
    try {
      const { id } = req.params;

      // Validar ID do MongoDB
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido fornecido'
        });
      }

      const game = await Game.findByIdAndUpdate(
        id,
        req.body,
        {
          new: true, // Retorna o documento atualizado
          runValidators: true // Executa validações do schema
        }
      );

      if (!game) {
        return res.status(404).json({
          success: false,
          error: 'Game não encontrado'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Game atualizado com sucesso',
        data: game
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * @desc    Deletar um game
   * @route   DELETE /api/games/:id
   * @access  Public
   */
  async deletarGame(req, res, next) {
    try {
      const { id } = req.params;

      // Validar ID do MongoDB
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido fornecido'
        });
      }

      const game = await Game.findByIdAndDelete(id);

      if (!game) {
        return res.status(404).json({
          success: false,
          error: 'Game não encontrado'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Game deletado com sucesso',
        data: game
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = gameController;
