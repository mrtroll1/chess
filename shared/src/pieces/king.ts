import type { Square } from '../square.js'
import { Piece, PieceType } from './piece.js'

const KING_STEPS: readonly [number, number][] = [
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

  squaresItCanReach(from: Square): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of KING_STEPS) {
      const square = from.offset(fileStep, rankStep)
      if (square !== null) {
        squares.push(square)
      }
    }

    return squares
  }
}
