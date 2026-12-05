import type { Piece, Square } from '@chess/shared'
import { ChessPiece } from './ChessPiece'

interface BoardSquareProps {
  square: Square
  piece: Piece | null
  isSelected: boolean
  onClick: (square: Square) => void
}

export function BoardSquare({ square, piece, isSelected, onClick }: BoardSquareProps) {
  const classes = ['board-square', square.isDark() ? 'dark' : 'light', isSelected && 'selected']
  return (
    <button
      type="button"
      className={classes.filter(Boolean).join(' ')}
      onClick={() => onClick(square)}
      aria-label={square.name}
    >
      {piece && <ChessPiece piece={piece} />}
    </button>
  )
}
