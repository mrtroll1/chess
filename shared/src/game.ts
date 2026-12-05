import { Board } from './board.js'
import type { Piece } from './pieces/index.js'
import type { Player } from './player.js'
import type { Square } from './square.js'

export class DomainError extends Error {}

export class IllegalMoveError extends DomainError {
  constructor() {
    super("That's an illegal move!")
  }
}

export class EmptySquareError extends DomainError {
  constructor(square: Square) {
    super(`There is no piece on ${square.name}`)
  }
}

export class ChessGame {
  constructor(public board: Board = Board.starting()) {}

  move(player: Player, from: Square, to: Square): void {
    const piece = this.board.pieceAt(from)

    if (piece === null) {
      throw new EmptySquareError(from)
    }

    if (!this.isLegalMove(player, piece, from, to)) {
      throw new IllegalMoveError()
    }

    this.board.setPiece(from, null)
    this.board.setPiece(to, piece)
  }

  isLegalMove(player: Player, piece: Piece, from: Square, to: Square): boolean {
    if (!player.ownsPiece(piece)) {
      return false
    }

    if (!this.board.getAllowedSquares(piece, from).some((square) => square.equals(to))) {
      return false
    }

    return true
  }
}
