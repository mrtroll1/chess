import type { Board } from '../board.js'
import type { Piece } from '../pieces/index.js'
import type { Player } from '../player.js'
import type { Square } from '../square.js'

export interface MoveContext {
  piece: Piece
  board: Board
  player: Player
  history: readonly Move[]
}

export class Move {
  constructor(
    readonly from: Square,
    readonly to: Square,
  ) {}

  isLegal(moveContext: MoveContext): boolean {
    if (!moveContext.player.ownsPiece(moveContext.piece)) {
      return false
    }

    if (!this.canBePlayed(moveContext)) {
      return false
    }

    if (this.leavesKingInCheck(moveContext)) {
      return false
    }

    return true
  }

  apply(board: Board): void {
    board.setPiece(this.to, board.pieceAt(this.from))
    board.setPiece(this.from, null)
  }

  protected canBePlayed({ piece, board }: MoveContext): boolean {
    return piece.squaresItCanReach(this.from, board).some((square) => square.equals(this.to))
  }

  protected leavesKingInCheck({ player, board }: MoveContext): boolean {
    const scratch = board.copy()
    this.apply(scratch)
    return player.isInCheck(scratch)
  }
}
