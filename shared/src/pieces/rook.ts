import type { Square } from '../square.js'
import { Piece, PieceType } from './piece.js'

const ROOK_DIRECTIONS: readonly [number, number][] = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]

export class Rook extends Piece {
  readonly type = PieceType.Rook

  squaresItCanReach(from: Square): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of ROOK_DIRECTIONS) {
      let square = from.offset(fileStep, rankStep)
      while (square !== null) {
        squares.push(square)
        square = square.offset(fileStep, rankStep)
      }
    }

    return squares
  }
}
