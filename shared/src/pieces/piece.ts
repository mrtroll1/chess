import type { Color } from '../color.js'
import type { Square } from '../square.js'

export type Step = readonly [number, number]

export interface Occupancy {
  pieceAt(square: Square): Piece | null
}

export enum PieceType {
  Pawn = 'P',
  Rook = 'R',
  Knight = 'N',
  Bishop = 'B',
  Queen = 'Q',
  King = 'K',
}

export abstract class Piece {
  abstract readonly type: PieceType

  constructor(readonly color: Color) {}

  canCapture(occupant: Piece | null): boolean {
    return occupant !== null && occupant.color !== this.color
  }

  protected canLandOn(occupant: Piece | null): boolean {
    return occupant === null || this.canCapture(occupant)
  }

  abstract squaresItCanReach(from: Square, occupancy: Occupancy): Square[]

  squaresItAttacks(from: Square, occupancy: Occupancy): Square[] {
    return this.squaresItCanReach(from, occupancy)
  }

  protected squaresOneStepAway(from: Square, occupancy: Occupancy, steps: readonly Step[]): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of steps) {
      const square = from.offset(fileStep, rankStep)
      if (square !== null && this.canLandOn(occupancy.pieceAt(square))) {
        squares.push(square)
      }
    }

    return squares
  }

  protected squaresAlong(from: Square, occupancy: Occupancy, directions: readonly Step[]): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of directions) {
      let square = from.offset(fileStep, rankStep)
      while (square !== null && occupancy.pieceAt(square) === null) {
        squares.push(square)
        square = square.offset(fileStep, rankStep)
      }
      if (square !== null && this.canLandOn(occupancy.pieceAt(square))) {
        squares.push(square)
      }
    }

    return squares
  }
}
