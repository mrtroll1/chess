import type { Board } from '../board.js'
import type { Square } from '../square.js'
import { Piece, PieceType, type Step } from './piece.js'

const KNIGHT_STEPS: readonly Step[] = [
  [-2, 1],
  [-1, 2],
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
]

export class Knight extends Piece {
  readonly type = PieceType.Knight

  squaresItCanReach(from: Square, board: Board): Square[] {
    return this.squaresOneStepAway(from, board, KNIGHT_STEPS)
  }
}
