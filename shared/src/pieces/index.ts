import { Bishop } from './bishop.js'
import { King } from './king.js'
import { Knight } from './knight.js'
import { Pawn } from './pawn.js'
import { type Color, type Piece, PieceName, type PieceState } from './piece.js'
import { Queen } from './queen.js'
import { Rook } from './rook.js'

export * from './piece.js'
export { Bishop, King, Knight, Pawn, Queen, Rook }

const PIECE_CLASSES: Record<PieceName, new (color: Color) => Piece> = {
  [PieceName.Pawn]: Pawn,
  [PieceName.Rook]: Rook,
  [PieceName.Knight]: Knight,
  [PieceName.Bishop]: Bishop,
  [PieceName.Queen]: Queen,
  [PieceName.King]: King,
}

export function createPiece(name: PieceName, color: Color): Piece {
  return new PIECE_CLASSES[name](color)
}

export function pieceFromJSON(state: PieceState): Piece {
  return createPiece(state.name, state.color)
}
