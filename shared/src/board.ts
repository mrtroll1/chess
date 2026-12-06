import { Color } from './color.js'
import { createPiece, type Occupancy, type Piece, PieceType } from './pieces/index.js'
import { FILES, RANKS, Square, type SquareName } from './square.js'

const BACK_RANK: PieceType[] = [
  PieceType.Rook,
  PieceType.Knight,
  PieceType.Bishop,
  PieceType.Queen,
  PieceType.King,
  PieceType.Bishop,
  PieceType.Knight,
  PieceType.Rook,
]

export class Board implements Occupancy {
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
      board.setPiece(new Square(file, 7), createPiece(PieceType.Pawn, Color.Black))
      board.setPiece(new Square(file, 2), createPiece(PieceType.Pawn, Color.White))
      board.setPiece(new Square(file, 1), createPiece(BACK_RANK[i], Color.White))
    })
    return board
  }

  copy(): Board {
    return new Board({ ...this.squares })
  }

  pieceAt(square: Square): Piece | null {
    return this.squares[square.name]
  }

  setPiece(square: Square, piece: Piece | null): void {
    this.squares[square.name] = piece
  }

  kingSquare(color: Color): Square | null {
    for (const [square, piece] of this.entries()) {
      if (piece !== null && piece.type === PieceType.King && piece.color === color) {
        return square
      }
    }
    return null
  }

  entries(): [Square, Piece | null][] {
    return (Object.entries(this.squares) as [SquareName, Piece | null][]).map(([name, piece]) => [
      Square.fromName(name),
      piece,
    ])
  }
}
