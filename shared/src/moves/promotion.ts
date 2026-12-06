import type { Board } from '../board.js'
import { Color } from '../color.js'
import { createPiece, PieceType } from '../pieces/index.js'
import type { RankNumber, Square } from '../square.js'
import { Move, type MoveContext } from './move.js'

export const PROMOTION_RANK: Record<Color, RankNumber> = {
  [Color.White]: 8,
  [Color.Black]: 1,
}

const PROMOTION_CHOICES: readonly PieceType[] = [PieceType.Queen, PieceType.Rook, PieceType.Bishop, PieceType.Knight]

export class PromotionMove extends Move {
  constructor(
    from: Square,
    to: Square,
    readonly promotion: PieceType,
  ) {
    super(from, to)
  }

  apply(board: Board): void {
    const pawn = board.pieceAt(this.from)
    if (pawn === null) {
      return
    }
    board.setPiece(this.to, createPiece(this.promotion, pawn.color))
    board.setPiece(this.from, null)
  }

  protected canBePlayed(moveContext: MoveContext): boolean {
    return PROMOTION_CHOICES.includes(this.promotion) && super.canBePlayed(moveContext)
  }
}
