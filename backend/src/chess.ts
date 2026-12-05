import { type Board, Color, FILES, PieceName, RANKS, type Square } from '@chess/shared'

const BACK_RANK: PieceName[] = [
  PieceName.Rook,
  PieceName.Knight,
  PieceName.Bishop,
  PieceName.Queen,
  PieceName.King,
  PieceName.Bishop,
  PieceName.Knight,
  PieceName.Rook,
]

export function createEmptyBoard(): Board {
  const board = {} as Board
  for (const rank of RANKS) {
    for (const file of FILES) {
      board[`${file}${rank}`] = null
    }
  }
  return board
}

export function createStartingBoard(): Board {
  const board = createEmptyBoard()
  FILES.forEach((file, i) => {
    board[`${file}8`] = { name: BACK_RANK[i], color: Color.Black }
    board[`${file}7`] = { name: PieceName.Pawn, color: Color.Black }
    board[`${file}2`] = { name: PieceName.Pawn, color: Color.White }
    board[`${file}1`] = { name: BACK_RANK[i], color: Color.White }
  })
  return board
}

export class IllegalMoveError extends Error {
  constructor() {
    super("That's an illegal move!")
  }
}

export class ChessGame {
  constructor(public board: Board = createStartingBoard()) {}

  /** Throws IllegalMoveError if `player` has no piece on `from`, or either square is invalid. */
  move(player: Color, from: Square, to: Square): void {
    const piece = this.board[from]
    if (!piece || piece.color !== player || !(to in this.board) || from === to) {
      throw new IllegalMoveError()
    }

    this.board[from] = null
    this.board[to] = piece
  }
}
