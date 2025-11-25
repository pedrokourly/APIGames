const mongoose = require('mongoose');

/**
 * Schema do Game
 * Representa um jogo na coleção
 */
const gameSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título do game é obrigatório'],
      trim: true,
      minlength: [2, 'O título deve ter no mínimo 2 caracteres'],
      maxlength: [100, 'O título deve ter no máximo 100 caracteres']
    },
    genero: {
      type: String,
      required: [true, 'O gênero do game é obrigatório'],
      trim: true,
      minlength: [2, 'O gênero deve ter no mínimo 2 caracteres'],
      maxlength: [50, 'O gênero deve ter no máximo 50 caracteres']
    },
    plataforma: {
      type: String,
      required: [true, 'A plataforma do game é obrigatória'],
      trim: true,
      minlength: [2, 'A plataforma deve ter no mínimo 2 caracteres'],
      maxlength: [50, 'A plataforma deve ter no máximo 50 caracteres']
    },
    lancamento: {
      type: Number,
      required: [true, 'O ano de lançamento é obrigatório'],
      min: [1950, 'O ano de lançamento deve ser maior ou igual a 1950'],
      max: [new Date().getFullYear() + 5, `O ano de lançamento não pode ser maior que ${new Date().getFullYear() + 5}`],
      validate: {
        validator: Number.isInteger,
        message: 'O ano de lançamento deve ser um número inteiro'
      }
    }
  },
  {
    timestamps: true, // Adiciona createdAt e updatedAt automaticamente
    versionKey: false // Remove o campo __v
  }
);

// Índice para melhorar performance nas buscas
gameSchema.index({ titulo: 1 });
gameSchema.index({ genero: 1 });
gameSchema.index({ lancamento: -1 });

/**
 * Método para formatar a saída do game
 */
gameSchema.methods.toJSON = function() {
  const game = this.toObject();
  game.id = game._id;
  delete game._id;
  return game;
};

const Game = mongoose.model('Game', gameSchema);

module.exports = Game;
