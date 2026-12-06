import type { Square } from '../square.js'
import { Piece, PieceType } from './piece.js'

const KNIGHT_STEPS: readonly [number, number][] = [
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

  squaresItCanReach(from: Square): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of KNIGHT_STEPS) {
      const square = from.offset(fileStep, rankStep)
      if (square !== null) {
        squares.push(square)
      }
    }

    return squares
  }
}
