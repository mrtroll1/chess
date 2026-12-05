import { Color, type Piece, PieceName } from '@chess/shared'

const SYMBOLS: Record<Color, Record<PieceName, string>> = {
  [Color.White]: {
    [PieceName.King]: '♔',
    [PieceName.Queen]: '♕',
    [PieceName.Rook]: '♖',
    [PieceName.Bishop]: '♗',
    [PieceName.Knight]: '♘',
    [PieceName.Pawn]: '♙',
  },
  [Color.Black]: {
    [PieceName.King]: '♚',
    [PieceName.Queen]: '♛',
    [PieceName.Rook]: '♜',
    [PieceName.Bishop]: '♝',
    [PieceName.Knight]: '♞',
    [PieceName.Pawn]: '♟',
  },
}

export function ChessPiece({ piece }: { piece: Piece }) {
  return <span className="chess-piece">{SYMBOLS[piece.color][piece.name]}</span>
}
