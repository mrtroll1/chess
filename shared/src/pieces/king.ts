import type { Square } from '../square.js'
import { Piece, PieceType, type Occupancy, type Step } from './piece.js'

const KING_STEPS: readonly Step[] = [
  [-1, 1],
  [0, 1],
  [1, 1],
  [-1, 0],
  [1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
]

export class King extends Piece {
  readonly type = PieceType.King

  squaresItCanReach(from: Square, occupancy: Occupancy): Square[] {
    return this.squaresOneStepAway(from, occupancy, KING_STEPS)
  }
}
