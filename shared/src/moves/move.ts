import type { Board } from '../board.js'
import type { Piece } from '../pieces/index.js'
import type { Player } from '../player.js'
import type { Square } from '../square.js'

export class Move {
  constructor(
    readonly from: Square,
    readonly to: Square,
  ) {}

  isLegal(board: Board, player: Player): boolean {
    const piece = board.pieceAt(this.from)

    if (piece === null || !player.ownsPiece(piece)) {
      return false
    }

    if (!this.canBePlayed(piece, board)) {
      return false
    }

    if (this.leavesKingInCheck(player, board)) {
      return false
    }

    return true
  }

  apply(board: Board): void {
    board.setPiece(this.to, board.pieceAt(this.from))
    board.setPiece(this.from, null)
  }

  protected canBePlayed(piece: Piece, board: Board): boolean {
    return piece.squaresItCanReach(this.from, board).some((square) => square.equals(this.to))
  }

  protected leavesKingInCheck(player: Player, board: Board): boolean {
    const scratch = board.copy()
    this.apply(scratch)
    return player.isInCheck(scratch)
  }
}
