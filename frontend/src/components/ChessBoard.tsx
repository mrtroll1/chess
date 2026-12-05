import { type Board, FILES, type MoveRequest, RANKS, type Square } from '@chess/shared'
import { useState } from 'react'
import { BoardSquare } from './BoardSquare'
import './ChessBoard.css'

interface ChessBoardProps {
  board: Board
  onMove: (move: MoveRequest) => void
}

export function ChessBoard({ board, onMove }: ChessBoardProps) {
  const [selected, setSelected] = useState<Square | null>(null)

  function handleClick(square: Square) {
    const clickedPiece = board[square]

    if (!selected) {
      if (clickedPiece) setSelected(square)
      return
    }

    const selectedPiece = board[selected]
    if (square === selected) {
      setSelected(null)
    } else if (clickedPiece && selectedPiece && clickedPiece.color === selectedPiece.color) {
      // Clicking another of your own pieces switches the selection.
      setSelected(square)
    } else if (selectedPiece) {
      onMove({ player: selectedPiece.color, from: selected, to: square })
      setSelected(null)
    }
  }

  return (
    <div className="chess-board">
      {RANKS.map((rank) =>
        FILES.map((file) => {
          const square: Square = `${file}${rank}`
          return (
            <BoardSquare
              key={square}
              square={square}
              piece={board[square]}
              isSelected={square === selected}
              onClick={handleClick}
            />
          )
        }),
      )}
    </div>
  )
}
