import { Color, createPiece, type Piece, PieceName } from './pieces/index.js'
import { FILES, RANKS, Square, type SquareName } from './square.js'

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
  private constructor(private readonly squares: Record<SquareName, Piece | null>) {}

  static empty(): Board {
    const squares = {} as Record<SquareName, Piece | null>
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
      board.setPiece(new Square(file, 8), createPiece(BACK_RANK[i], Color.Black))
      board.setPiece(new Square(file, 7), createPiece(PieceName.Pawn, Color.Black))
      board.setPiece(new Square(file, 2), createPiece(PieceName.Pawn, Color.White))
      board.setPiece(new Square(file, 1), createPiece(BACK_RANK[i], Color.White))
    })
    return board
  }

  pieceAt(square: Square): Piece | null {
    return this.squares[square.name]
  }

  setPiece(square: Square, piece: Piece | null): void {
    this.squares[square.name] = piece
  }

  /** Every square with what stands on it (`null` if empty). */
  entries(): [Square, Piece | null][] {
    return (Object.entries(this.squares) as [SquareName, Piece | null][]).map(([name, piece]) => [
      Square.fromName(name),
      piece,
    ])
  }

  getAllowedSquares(_piece: Piece, _from: Square): Square[] {
    const squares: Square[] = []
    for (const name of Object.keys(this.squares) as SquareName[]) {
      squares.push(Square.fromName(name))
    }
    return squares
  }
}
