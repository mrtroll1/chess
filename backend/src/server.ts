import type { ApiError, Board, Game, GameId, MoveRequest } from '@chess/shared'
import Fastify from 'fastify'
import { ChessGame, IllegalMoveError } from './chess.js'

const games = new Map<GameId, ChessGame>()

const app = Fastify({ logger: true })

await app.register(
  async (api) => {
    api.post<{ Params: { id: GameId }; Reply: Game | ApiError }>('/game/:id/create', async (req, reply) => {
      const { id } = req.params
      if (games.has(id)) {
        return reply.code(409).send({ error: `Game ${id} already exists` })
      }
      const game = new ChessGame()
      games.set(id, game)
      return { id, board: game.board }
    })

    api.post<{ Params: { id: GameId }; Body: MoveRequest; Reply: Board | ApiError }>(
      '/game/:id/position/move',
      async (req, reply) => {
        const game = games.get(req.params.id)
        if (!game) {
          return reply.code(404).send({ error: 'Game not found' })
        }
        const { player, from, to } = req.body
        try {
          game.move(player, from, to)
        } catch (err) {
          if (err instanceof IllegalMoveError) {
            return reply.code(400).send({ error: err.message })
          }
          throw err
        }
        return game.board
      },
    )

    api.get<{ Params: { id: GameId }; Reply: Board | ApiError }>('/game/:id/position/current', async (req, reply) => {
      const game = games.get(req.params.id)
      if (!game) {
        return reply.code(404).send({ error: 'Game not found' })
      }
      return game.board
    })
  },
  { prefix: '/api' },
)

await app.listen({ port: 8000 })
