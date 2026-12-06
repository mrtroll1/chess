import type { Board } from '../board.js'
import { PieceType } from '../pieces/index.js'
import type { Square } from '../square.js'
import { CastlingMove } from './castling.js'
import { EnPassantMove } from './en-passant.js'
import { Move, type MoveContext } from './move.js'
import { PROMOTION_RANK, PromotionMove } from './promotion.js'

export { CastlingMove, EnPassantMove, Move, PromotionMove }
export type { MoveContext }

export function createMove(board: Board, from: Square, to: Square, promotion: PieceType = PieceType.Queen): Move {
  const piece = board.pieceAt(from)

  if (piece !== null && piece.type === PieceType.Pawn && to.rank === PROMOTION_RANK[piece.color]) {
    return new PromotionMove(from, to, promotion)
  }

  if (
    piece !== null &&
    piece.type === PieceType.Pawn &&
    board.pieceAt(to) === null &&
    piece.squaresItAttacks(from, board).some((square) => square.equals(to))
  ) {
    return new EnPassantMove(from, to)
  }

  if (
    piece !== null &&
    piece.type === PieceType.King &&
    from.rank === to.rank &&
    Math.abs(to.fileIndex - from.fileIndex) === 2
  ) {
    return new CastlingMove(from, to)
  }

  return new Move(from, to)
}
