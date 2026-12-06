import type { Board } from './board.js'
import type { Player } from './player.js'
import type { Square } from './square.js'

export class Move {
  constructor(
    readonly from: Square,
    readonly to: Square,
  ) {}

  apply(board: Board): void {
    board.setPiece(this.to, board.pieceAt(this.from))
    board.setPiece(this.from, null)
  }

  leavesKingInCheck(player: Player, board: Board): boolean {
    const scratch = board.copy()
    this.apply(scratch)
    return player.isInCheck(scratch)
  }
}
