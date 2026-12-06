import type { Board } from '../board.js'
import type { Square } from '../square.js'
import { Piece, PieceType, type Step } from './piece.js'

const QUEEN_DIRECTIONS: readonly Step[] = [
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, -1],
  [-1, 0],
  [-1, 1],
]

export class Queen extends Piece {
  readonly type = PieceType.Queen

  squaresItCanReach(from: Square, board: Board): Square[] {
    return this.squaresAlong(from, board, QUEEN_DIRECTIONS)
  }
}
