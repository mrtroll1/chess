import { Bishop } from './bishop.js'
import { King } from './king.js'
import { Knight } from './knight.js'
import { Pawn } from './pawn.js'
import type { Color } from '../color.js'
import { type Piece, PieceType } from './piece.js'
import { Queen } from './queen.js'
import { Rook } from './rook.js'

export * from './piece.js'
export { Bishop, King, Knight, Pawn, Queen, Rook }

const PIECE_CLASSES: Record<PieceType, new (color: Color) => Piece> = {
  [PieceType.Pawn]: Pawn,
  [PieceType.Rook]: Rook,
  [PieceType.Knight]: Knight,
  [PieceType.Bishop]: Bishop,
  [PieceType.Queen]: Queen,
  [PieceType.King]: King,
}

export function createPiece(type: PieceType, color: Color): Piece {
  return new PIECE_CLASSES[type](color)
}
