import { Board } from './board.js'
import { Color, OPPONENT } from './color.js'
import type { Move, MoveContext } from './moves/index.js'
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
  private readonly history: Move[] = []

  constructor(public board: Board = Board.starting()) {}

  get moves(): readonly Move[] {
    return this.history
  }

  get currentPlayer(): Player {
    return new Player(this.turn)
  }

  move(move: Move): void {
    const piece = this.board.pieceAt(move.from)

    if (piece === null) {
      throw new EmptySquareError(move.from)
    }

    const moveContext: MoveContext = {
      piece,
      board: this.board,
      player: this.currentPlayer,
      history: this.history,
    }

    if (!move.isLegal(moveContext)) {
      throw new IllegalMoveError()
    }

    move.apply(this.board)
    this.history.push(move)
    this.switchTurn()
  }

  private switchTurn(): void {
    this.turn = OPPONENT[this.turn]
  }
}
