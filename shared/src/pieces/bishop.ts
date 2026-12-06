import type { Square } from '../square.js'
import { Piece, PieceType } from './piece.js'

const BISHOP_DIRECTIONS: readonly [number, number][] = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
]

export class Bishop extends Piece {
  readonly type = PieceType.Bishop

  squaresItCanReach(from: Square): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of BISHOP_DIRECTIONS) {
      let square = from.offset(fileStep, rankStep)
      while (square !== null) {
        squares.push(square)
        square = square.offset(fileStep, rankStep)
      }
    }

    return squares
  }
}
