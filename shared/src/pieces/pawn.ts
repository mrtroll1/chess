import type { RankNumber, Square } from '../square.js'
import { Color } from '../color.js'
import { Piece, PieceType, type Occupancy, type Step } from './piece.js'

const PAWN_DIRECTION: Record<Color, Step> = {
  [Color.White]: [0, 1],
  [Color.Black]: [0, -1],
}

const PAWN_CAPTURE_STEPS: Record<Color, readonly Step[]> = {
  [Color.White]: [
    [-1, 1],
    [1, 1],
  ],
  [Color.Black]: [
    [-1, -1],
    [1, -1],
  ],
}

const START_RANK: Record<Color, RankNumber> = {
  [Color.White]: 2,
  [Color.Black]: 7,
}

export class Pawn extends Piece {
  readonly type = PieceType.Pawn

  squaresItCanReach(from: Square, occupancy: Occupancy): Square[] {
    return [...this.squaresForward(from, occupancy), ...this.captureSquares(from, occupancy)]
  }

  private squaresForward(from: Square, occupancy: Occupancy): Square[] {
    const [fileStep, rankStep] = PAWN_DIRECTION[this.color]
    let maxSteps = 1
    if (from.rank === START_RANK[this.color]) {
      maxSteps = 2
    }

    const squares: Square[] = []
    let square = from.offset(fileStep, rankStep)
    while (square !== null && occupancy.pieceAt(square) === null && squares.length < maxSteps) {
      squares.push(square)
      square = square.offset(fileStep, rankStep)
    }

    return squares
  }

  squaresItAttacks(from: Square, _occupancy: Occupancy): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of PAWN_CAPTURE_STEPS[this.color]) {
      const square = from.offset(fileStep, rankStep)
      if (square !== null) {
        squares.push(square)
      }
    }

    return squares
  }

  private captureSquares(from: Square, occupancy: Occupancy): Square[] {
    return this.squaresItAttacks(from, occupancy).filter((square) => this.canCapture(occupancy.pieceAt(square)))
  }
}
