import {
  type ApiError,
  boardToJSON,
  type BoardJSON,
  ChessGame,
  DomainError,
  type Game,
  type GameId,
  type MoveRequest,
  Player,
  Square,
} from '@chess/shared'
import Fastify from 'fastify'

const games = new Map<GameId, ChessGame>()

const app = Fastify({ logger: true })

await app.register(
  async (api) => {
    api.post<{ Params: { id: GameId }; Reply: Game | ApiError }>('/game/:id/create', async (req, reply) => {
      const { id } = req.params
      const game = new ChessGame()
      games.set(id, game)
      return { id, board: boardToJSON(game.board) }
    })

    api.post<{ Params: { id: GameId }; Body: MoveRequest; Reply: BoardJSON | ApiError }>(
      '/game/:id/position/move',
      async (req, reply) => {
        const game = games.get(req.params.id)
        if (!game) {
          return reply.code(404).send({ error: 'Game not found' })
        }
        const player = new Player(req.body.player)
        const from = Square.fromName(req.body.from)
        const to = Square.fromName(req.body.to)
        try {
          game.move(player, from, to)
        } catch (err) {
          if (err instanceof DomainError) {
            return reply.code(400).send({ error: err.message })
          }
          throw err
        }
        return boardToJSON(game.board)
      },
    )

    api.get<{ Params: { id: GameId }; Reply: BoardJSON | ApiError }>('/game/:id/position/current', async (req, reply) => {
      const game = games.get(req.params.id)
      if (!game) {
        return reply.code(404).send({ error: 'Game not found' })
      }
      return boardToJSON(game.board)
    })
  },
  { prefix: '/api' },
)

await app.listen({ port: 8000 })
