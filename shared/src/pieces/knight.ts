import type { Square } from '../square.js'
import { Piece, PieceType, type Occupancy, type Step } from './piece.js'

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

  squaresItCanReach(from: Square, occupancy: Occupancy): Square[] {
    return this.squaresOneStepAway(from, occupancy, KNIGHT_STEPS)
  }
}
