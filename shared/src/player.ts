import type { Board } from './board.js'
import { type Color, OPPONENT } from './color.js'
import type { Piece } from './pieces/index.js'
import type { Square } from './square.js'

export class Player {
  constructor(readonly color: Color) {}

  get opponent(): Player {
    return new Player(OPPONENT[this.color])
  }

  ownsPiece(piece: Piece): boolean {
    return piece.color === this.color
  }

  squaresItAttacks(board: Board): Square[] {
    const squares: Square[] = []

    for (const [square, piece] of board.entries()) {
      if (piece !== null && this.ownsPiece(piece)) {
        squares.push(...piece.squaresItAttacks(square, board))
      }
    }

    return squares
  }

  isInCheck(board: Board): boolean {
    const kingSquare = board.kingSquare(this.color)
    if (kingSquare === null) {
      return false
    }

    return this.opponent.squaresItAttacks(board).some((attacked) => attacked.equals(kingSquare))
  }
}
