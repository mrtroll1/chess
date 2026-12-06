import type { Square } from '../square.js'
import { Piece, PieceType, type Occupancy, type Step } from './piece.js'

const BISHOP_DIRECTIONS: readonly Step[] = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
]

export class Bishop extends Piece {
  readonly type = PieceType.Bishop

  squaresItCanReach(from: Square, occupancy: Occupancy): Square[] {
    return this.squaresAlong(from, occupancy, BISHOP_DIRECTIONS)
  }
}
