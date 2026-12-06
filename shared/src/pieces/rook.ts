import type { Board } from '../board.js'
import type { Square } from '../square.js'
import { Piece, PieceType, type Step } from './piece.js'

const ROOK_DIRECTIONS: readonly Step[] = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]

export class Rook extends Piece {
  readonly type = PieceType.Rook

  squaresItCanReach(from: Square, board: Board): Square[] {
    return this.squaresAlong(from, board, ROOK_DIRECTIONS)
  }
}
