import type { Square } from '../square.js'
import { Piece, PieceType } from './piece.js'

const QUEEN_DIRECTIONS: readonly [number, number][] = [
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

  squaresItCanReach(from: Square): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of QUEEN_DIRECTIONS) {
      let square = from.offset(fileStep, rankStep)
      while (square !== null) {
        squares.push(square)
        square = square.offset(fileStep, rankStep)
      }
    }

    return squares
  }
}
