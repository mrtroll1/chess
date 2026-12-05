import type { BoardState } from './board.js'
import type { Color } from './pieces/index.js'
import type { SquareName } from './square.js'

// --- API contract (all routes are prefixed with /api) ---
//   POST /game/:id/create          -> Game
//   POST /game/:id/position/move   body: MoveRequest -> BoardState
//   GET  /game/:id/position/current -> BoardState
// Errors respond with a non-2xx status and an ApiError body.

export type GameId = string

export interface Game {
  id: GameId
  board: BoardState
}

export interface MoveRequest {
  player: Color
  from: SquareName
  to: SquareName
}

export interface ApiError {
  error: string
}
