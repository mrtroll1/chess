import type { Board } from '../board.js'
import { PieceType } from '../pieces/index.js'
import { Square } from '../square.js'
import { Move, type MoveContext } from './move.js'

export class EnPassantMove extends Move {
  get capturedSquare(): Square {
    return new Square(this.to.file, this.from.rank)
  }

  apply(board: Board): void {
    super.apply(board)
    board.setPiece(this.capturedSquare, null)
  }

  protected canBePlayed({ board, history }: MoveContext): boolean {
    const lastMove = history.at(-1)
    if (lastMove === undefined || !lastMove.to.equals(this.capturedSquare)) {
      return false
    }

    if (board.pieceAt(this.capturedSquare)?.type !== PieceType.Pawn) {
      return false
    }

    return lastMove.from.file === lastMove.to.file && Math.abs(lastMove.from.rankIndex - lastMove.to.rankIndex) === 2
  }
}
