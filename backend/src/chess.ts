import { Board, Color, FILES, type Piece, PieceName, type Player, Square } from '@chess/shared'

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

export function createStartingBoard(): Board {
  const board = Board.empty()
  FILES.forEach((file, i) => {
    board.setPiece(new Square(file, 8), { name: BACK_RANK[i], color: Color.Black })
    board.setPiece(new Square(file, 7), { name: PieceName.Pawn, color: Color.Black })
    board.setPiece(new Square(file, 2), { name: PieceName.Pawn, color: Color.White })
    board.setPiece(new Square(file, 1), { name: BACK_RANK[i], color: Color.White })
  })
  return board
}
export class DomainError extends Error {}
export class IllegalMoveError extends DomainError {
  constructor() {
    super("That's an illegal move!")
  }
}

export class NoPieceSelectedError extends DomainError {
  constructor() {
    super("You haven't selected a piece to move!")
  }
}
export class ChessGame {
  constructor(public board: Board = createStartingBoard()) {}

  move(player: Player, from: Square, to: Square): void {
    const piece = this.board.pieceAt(from)

    if (piece === null) {
      throw new NoPieceSelectedError()
    }

    if (!this.isLegalMove(player, piece, from, to)) {
      throw new IllegalMoveError()
    }

    this.board.setPiece(from, null)
    this.board.setPiece(to, piece)
  }

  isLegalMove(player: Player, piece: Piece, from: Square, to: Square): boolean {
    if (!player.ownsPiece(piece)) {
      return false
    }

    if (!this.board.getAllowedSquares(piece, from).some((square) => square.equals(to))) {
      return false
    }

    return true
  }
}
