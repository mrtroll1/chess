import { Board } from './board.js'
import { Color, OPPONENT } from './color.js'
import type { Piece } from './pieces/index.js'
import { Player } from './player.js'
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
  private turn = Color.White

  constructor(public board: Board = Board.starting()) {}

  get currentPlayer(): Player {
    return new Player(this.turn)
  }

  move(from: Square, to: Square): void {
    const piece = this.board.pieceAt(from)

    if (piece === null) {
      throw new EmptySquareError(from)
    }

    if (!this.isLegalMove(this.currentPlayer, piece, from, to)) {
      throw new IllegalMoveError()
    }

    this.board.setPiece(from, null)
    this.board.setPiece(to, piece)
    this.switchTurn()
  }

  private switchTurn(): void {
    this.turn = OPPONENT[this.turn]
  }

  isLegalMove(player: Player, piece: Piece, from: Square, to: Square): boolean {
    if (!player.ownsPiece(piece)) {
      return false
    }

    if (!piece.squaresItCanReach(from, this.board).some((square) => square.equals(to))) {
      return false
    }

    if (this.leavesKingInCheck(player, from, to)) {
      return false
    }

    return true
  }

  private leavesKingInCheck(player: Player, from: Square, to: Square): boolean {
    const scratch = this.board.copy()
    scratch.setPiece(to, scratch.pieceAt(from))
    scratch.setPiece(from, null)
    return player.isInCheck(scratch)
  }
}
