import { Board } from './board.js'
import { Color, OPPONENT } from './color.js'
import type { Move } from './moves/index.js'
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
    if (this.board.pieceAt(move.from) === null) {
      throw new EmptySquareError(move.from)
    }

    if (!move.isLegal(this.board, this.currentPlayer)) {
      throw new IllegalMoveError()
    }

    move.apply(this.board)
    this.switchTurn()
  }

  private switchTurn(): void {
    this.turn = OPPONENT[this.turn]
  }
}
