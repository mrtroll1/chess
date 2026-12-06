import type { Board } from '../board.js'
import type { Square } from '../square.js'
import { Piece, PieceType, type Step } from './piece.js'

const BISHOP_DIRECTIONS: readonly Step[] = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
]

export class Bishop extends Piece {
  readonly type = PieceType.Bishop

  squaresItCanReach(from: Square, board: Board): Square[] {
    return this.squaresAlong(from, board, BISHOP_DIRECTIONS)
  }
}
