import { Color, createPiece, type Piece, pieceFromJSON, PieceName, type PieceState } from './pieces/index.js'
import { FILES, RANKS, Square, type SquareName } from './square.js'

/** Plain board as sent over the wire. Every square is present; `null` means the square is empty. */
export type BoardState = Record<SquareName, PieceState | null>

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

  static fromJSON(state: BoardState): Board {
    const board = Board.empty()
    for (const [name, piece] of Object.entries(state) as [SquareName, PieceState | null][]) {
      board.setPiece(Square.fromName(name), piece && pieceFromJSON(piece))
    }
    return board
  }

  pieceAt(square: Square): Piece | null {
    return this.squares[square.name]
  }

  setPiece(square: Square, piece: Piece | null): void {
    this.squares[square.name] = piece
  }

  toJSON(): BoardState {
    const state = {} as BoardState
    for (const [name, piece] of Object.entries(this.squares) as [SquareName, Piece | null][]) {
      state[name] = piece && piece.toJSON()
    }
    return state
  }

  getAllowedSquares(_piece: Piece, _from: Square): Square[] {
    const squares: Square[] = []
    for (const name of Object.keys(this.squares) as SquareName[]) {
      squares.push(Square.fromName(name))
    }
    return squares
  }
}
