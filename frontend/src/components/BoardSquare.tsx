import type { Piece, Square } from '@chess/shared'
import { ChessPiece } from './ChessPiece'

interface BoardSquareProps {
  square: Square
  piece: Piece | null
  isSelected: boolean
  onClick: (square: Square) => void
}

function squareShade(square: Square): 'light' | 'dark' {
  if ((square.fileIndex + square.rankIndex) % 2 === 0) {
    return 'dark'
  }
  return 'light'
}

export function BoardSquare({ square, piece, isSelected, onClick }: BoardSquareProps) {
  const classes = ['board-square', squareShade(square), isSelected && 'selected']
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
