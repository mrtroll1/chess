import Fastify from 'fastify'

const app = Fastify({ logger: true })

/*
API routes (prefixed with /api):
1. POST: /game/:id/create, params: ? -> Game (default position + ...)
2. POST: /game/:id/position/move, params: player, from_square, to_square -> Position
3. GET: /game/:id/position/current -> Position
*/

await app.listen({ port: 8000 })
