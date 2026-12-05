import { HorizontalIndex, type Piece, type Square } from '@chess/shared'
import { ChessPiece } from './ChessPiece'

interface BoardSquareProps {
  square: Square
  piece: Piece | null
  isSelected: boolean
  onClick: (square: Square) => void
}

function isDarkSquare(square: Square): boolean {
  const file = square[0] as keyof typeof HorizontalIndex
  const rank = Number(square[1])
  return (HorizontalIndex[file] + rank) % 2 === 0
}

export function BoardSquare({ square, piece, isSelected, onClick }: BoardSquareProps) {
  const classes = ['board-square', isDarkSquare(square) ? 'dark' : 'light', isSelected && 'selected']
  return (
    <button type="button" className={classes.filter(Boolean).join(' ')} onClick={() => onClick(square)} aria-label={square}>
      {piece && <ChessPiece piece={piece} />}
    </button>
  )
}
