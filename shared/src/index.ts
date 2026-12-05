export enum Color {
  White = 'WHITE',
  Black = 'BLACK',
}

export enum PieceName {
  Pawn = 'P',
  Rook = 'R',
  Knight = 'N',
  Bishop = 'B',
  Queen = 'Q',
  King = 'K',
}

export interface Piece {
  name: PieceName
  color: Color
}

/** File letter -> numeric index, for board arithmetic (e.g. HorizontalIndex.e === 5). */
export const HorizontalIndex = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 } as const
export type File = keyof typeof HorizontalIndex
export type VerticalIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type Square = `${File}${VerticalIndex}`

/** Files left to right, from White's side. */
export const FILES = Object.keys(HorizontalIndex) as File[]
/** Ranks top to bottom, as the board is drawn (Black's back rank first). */
export const RANKS: readonly VerticalIndex[] = [8, 7, 6, 5, 4, 3, 2, 1]

/** Every square is present; `null` means the square is empty. */
export type Board = Record<Square, Piece | null>

// --- API contract (all routes are prefixed with /api) ---
//   POST /game/:id/create          -> Game
//   POST /game/:id/position/move   body: MoveRequest -> Board
//   GET  /game/:id/position/current -> Board
// Errors respond with a non-2xx status and an ApiError body.

export type GameId = string

export interface Game {
  id: GameId
  board: Board
}

export interface MoveRequest {
  player: Color
  from: Square
  to: Square
}

export interface ApiError {
  error: string
}
