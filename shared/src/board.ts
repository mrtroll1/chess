import { Color, type Piece, PieceName } from './pieces.js'
import { FILES, RANKS, Square, type SquareName } from './square.js'

/** Plain board as sent over the wire. Every square is present; `null` means the square is empty. */
export type BoardState = Record<SquareName, Piece | null>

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

export class Board {
  private constructor(private readonly squares: BoardState) {}

  static empty(): Board {
    const squares = {} as BoardState
    for (const rank of RANKS) {
      for (const file of FILES) {
        squares[`${file}${rank}`] = null
      }
    }
    return new Board(squares)
  }

  static starting(): Board {
    const board = Board.empty()
    FILES.forEach((file, i) => {
      board.setPiece(new Square(file, 8), { name: BACK_RANK[i], color: Color.Black })
      board.setPiece(new Square(file, 7), { name: PieceName.Pawn, color: Color.Black })
      board.setPiece(new Square(file, 2), { name: PieceName.Pawn, color: Color.White })
      board.setPiece(new Square(file, 1), { name: BACK_RANK[i], color: Color.White })
    })
    return board
  }

  static fromJSON(state: BoardState): Board {
    return new Board({ ...state })
  }

  pieceAt(square: Square): Piece | null {
    return this.squares[square.name]
  }

  setPiece(square: Square, piece: Piece | null): void {
    this.squares[square.name] = piece
  }

  toJSON(): BoardState {
    return { ...this.squares }
  }

  getAllowedSquares(_piece: Piece, _from: Square): Square[] {
    const squares: Square[] = []
    for (const name of Object.keys(this.squares) as SquareName[]) {
      squares.push(Square.fromName(name))
    }
    return squares
  }
}
