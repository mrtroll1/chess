import type { Board } from '../board.js'
import { PieceType } from '../pieces/index.js'
import type { Square } from '../square.js'
import { Move } from './move.js'
import { PROMOTION_RANK, PromotionMove } from './promotion.js'

export { Move, PromotionMove }

export function createMove(board: Board, from: Square, to: Square, promotion: PieceType = PieceType.Queen): Move {
  const piece = board.pieceAt(from)

  if (piece !== null && piece.type === PieceType.Pawn && to.rank === PROMOTION_RANK[piece.color]) {
    return new PromotionMove(from, to, promotion)
  }

  return new Move(from, to)
}
