import type { RankNumber, Square } from '../square.js'
import { Color, Piece, PieceType } from './piece.js'

const FORWARD: Record<Color, number> = {
  [Color.White]: 1,
  [Color.Black]: -1,
}

const START_RANK: Record<Color, RankNumber> = {
  [Color.White]: 2,
  [Color.Black]: 7,
}

export class Pawn extends Piece {
  readonly type = PieceType.Pawn

  squaresItCanReach(from: Square): Square[] {
    const forward = FORWARD[this.color]
    const squares: Square[] = []

    const oneStep = from.offset(0, forward)
    if (oneStep !== null) {
      squares.push(oneStep)
    }

    if (from.rank === START_RANK[this.color]) {
      const twoSteps = from.offset(0, 2 * forward)
      if (twoSteps !== null) {
        squares.push(twoSteps)
      }
    }

    return squares
  }
}
