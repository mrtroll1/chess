import { Board } from './board.js'
import { Color, OPPONENT } from './color.js'
import type { Move } from './move.js'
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

  move(move: Move): void {
    const piece = this.board.pieceAt(move.from)

    if (piece === null) {
      throw new EmptySquareError(move.from)
    }

    if (!this.isLegalMove(this.currentPlayer, piece, move)) {
      throw new IllegalMoveError()
    }

    move.apply(this.board)
    this.switchTurn()
  }

  private switchTurn(): void {
    this.turn = OPPONENT[this.turn]
  }

  isLegalMove(player: Player, piece: Piece, move: Move): boolean {
    if (!player.ownsPiece(piece)) {
      return false
    }

    if (!piece.squaresItCanReach(move.from, this.board).some((square) => square.equals(move.to))) {
      return false
    }

    if (move.leavesKingInCheck(player, this.board)) {
      return false
    }

    return true
  }
}
