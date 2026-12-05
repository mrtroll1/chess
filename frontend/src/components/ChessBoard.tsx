import { type Board, FILES, type MoveRequest, RANKS, Square } from '@chess/shared'
import { useState } from 'react'
import { BoardSquare } from './BoardSquare'
import './ChessBoard.css'

/** Ranks top to bottom, as the board is drawn from White's side. */
const DISPLAY_RANKS = [...RANKS].reverse()

interface ChessBoardProps {
  board: Board
  onMove: (move: MoveRequest) => void
}

export function ChessBoard({ board, onMove }: ChessBoardProps) {
  const [selected, setSelected] = useState<Square | null>(null)

  function handleClick(square: Square) {
    const clickedPiece = board.pieceAt(square)

    if (!selected) {
      if (clickedPiece) setSelected(square)
      return
    }

    const selectedPiece = board.pieceAt(selected)
    if (square.equals(selected)) {
      setSelected(null)
    } else if (clickedPiece && selectedPiece && clickedPiece.color === selectedPiece.color) {
      // Clicking another of your own pieces switches the selection.
      setSelected(square)
    } else if (selectedPiece) {
      onMove({ player: selectedPiece.color, from: selected.name, to: square.name })
      setSelected(null)
    }
  }

  return (
    <div className="chess-board">
      {DISPLAY_RANKS.map((rank) =>
        FILES.map((file) => {
          const square = new Square(file, rank)
          return (
            <BoardSquare
              key={square.name}
              square={square}
              piece={board.pieceAt(square)}
              isSelected={square.equals(selected)}
              onClick={handleClick}
            />
          )
        }),
      )}
    </div>
  )
}
