import { Board } from './board.js'
import { type Color, createPiece, type Piece, type PieceType } from './pieces/index.js'
import { Square, type SquareName } from './square.js'

// --- API contract (all routes are prefixed with /api) ---
//   POST /game/:id/create           -> Game
//   POST /game/:id/position/move    body: MoveRequest -> BoardJSON
//   GET  /game/:id/position/current -> BoardJSON
// Errors respond with a non-2xx status and an ApiError body.

export type GameId = string

export interface PieceJSON {
  type: PieceType
  color: Color
}

/** Every square is present; `null` means the square is empty. */
export type BoardJSON = Record<SquareName, PieceJSON | null>

export interface Game {
  id: GameId
  board: BoardJSON
}

export interface MoveRequest {
  player: Color
  from: SquareName
  to: SquareName
}

export interface ApiError {
  error: string
}

// --- Mapping between the domain and the JSON shapes above ---

export function pieceToJSON(piece: Piece): PieceJSON {
  return { type: piece.type, color: piece.color }
}

export function pieceFromJSON(json: PieceJSON): Piece {
  return createPiece(json.type, json.color)
}

export function boardToJSON(board: Board): BoardJSON {
  const json = {} as BoardJSON
  for (const [square, piece] of board.entries()) {
    json[square.name] = piece && pieceToJSON(piece)
  }
  return json
}

export function boardFromJSON(json: BoardJSON): Board {
  const board = Board.empty()
  for (const [name, piece] of Object.entries(json) as [SquareName, PieceJSON | null][]) {
    board.setPiece(Square.fromName(name), piece && pieceFromJSON(piece))
  }
  return board
}
