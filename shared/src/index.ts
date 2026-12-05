export enum Color {
  White = 'WHITE',
  Black = 'BLACK',
}

export enum PieceName {
  Pawn = 'P',
  Rook = 'R',
  Knight = 'N',
  Bishop = 'B',
  Queen = 'Q',
  King = 'K',
}

export interface Piece {
  name: PieceName
  color: Color
}

export class Player {
  constructor(readonly color: Color) {}

  ownsPiece(piece: Piece): boolean {
    return piece.color === this.color
  }
}

/** File letter -> numeric index, for board arithmetic (e.g. HorizontalIndex.e === 5). */
export const HorizontalIndex = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 } as const
export type File = keyof typeof HorizontalIndex
export type VerticalIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/** Algebraic name of a square, e.g. "e4". Used as the Board key and on the wire. */
export type SquareName = `${File}${VerticalIndex}`

/** Files left to right, from White's side. */
export const FILES = Object.keys(HorizontalIndex) as File[]
/** Ranks top to bottom, as the board is drawn (Black's back rank first). */
export const RANKS: readonly VerticalIndex[] = [8, 7, 6, 5, 4, 3, 2, 1]

export class Square {
  constructor(
    readonly file: File,
    readonly rank: VerticalIndex,
  ) {}

  static fromName(name: SquareName): Square {
    return new Square(name[0] as File, Number(name[1]) as VerticalIndex)
  }

  get name(): SquareName {
    return `${this.file}${this.rank}`
  }

  get fileIndex(): number {
    return HorizontalIndex[this.file]
  }

  isDark(): boolean {
    return (this.fileIndex + this.rank) % 2 === 0
  }

  equals(other: Square | null | undefined): boolean {
    return !!other && this.file === other.file && this.rank === other.rank
  }

  toString(): SquareName {
    return this.name
  }

  toJSON(): SquareName {
    return this.name
  }
}

/** Plain board as sent over the wire. Every square is present; `null` means the square is empty. */
export type BoardState = Record<SquareName, Piece | null>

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

// --- API contract (all routes are prefixed with /api) ---
//   POST /game/:id/create          -> Game
//   POST /game/:id/position/move   body: MoveRequest -> BoardState
//   GET  /game/:id/position/current -> BoardState
// Errors respond with a non-2xx status and an ApiError body.

export type GameId = string

export interface Game {
  id: GameId
  board: BoardState
}

export interface MoveRequest {
  player: Color
  from: SquareName
  to: SquareName
}

export interface ApiError {
  error: string
}
