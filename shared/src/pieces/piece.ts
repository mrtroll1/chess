import type { Board } from '../board.js'
import type { Square } from '../square.js'

export type Step = readonly [number, number]

export enum Color {
  White = 'WHITE',
  Black = 'BLACK',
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

  abstract squaresItCanReach(from: Square, board: Board): Square[]

  protected squaresOneStepAway(from: Square, board: Board, steps: readonly Step[]): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of steps) {
      const square = from.offset(fileStep, rankStep)
      if (square !== null && (board.pieceAt(square) === null || this.isOpponentOn(square, board))) {
        squares.push(square)
      }
    }

    return squares
  }

  protected squaresAlong(from: Square, board: Board, directions: readonly Step[]): Square[] {
    const squares: Square[] = []

    for (const [fileStep, rankStep] of directions) {
      let square = from.offset(fileStep, rankStep)
      while (square !== null && board.pieceAt(square) === null) {
        squares.push(square)
        square = square.offset(fileStep, rankStep)
      }
      if (square !== null && this.isOpponentOn(square, board)) {
        squares.push(square)
      }
    }

    return squares
  }

  protected isOpponentOn(square: Square, board: Board): boolean {
    const occupant = board.pieceAt(square)
    return occupant !== null && occupant.color !== this.color
  }
}
