/*
How a chess game will go:

game = new ChessGame() - sets up a board and draws it
game.move('white pawn', 'e2', 'e4') - checks if it's valid and mutates the board state
game.move('black pawn', 'e7', 'e5) - ...
...
*/

export const BOARD_VERTICAL_SIZE = 8
export const BOARD_HORIZONTAL_SIZE = 8

export const LETTER_TO_INT: Record<string, number> = {
  a: 1,
  b: 2,
  c: 3,
  d: 4,
  e: 5,
  f: 6,
  g: 7,
  h: 8,
}

export enum PieceName {
  PAWN = 'P',
  ROOK = 'R',
  KNIGHT = 'N',
  BISHOP = 'B',
  QUEEN = 'Q',
  KING = 'K',
}

export enum Color {
  WHITE = 'WHITE',
  BLACK = 'BLACK',
}

export class Empty {}

export class Piece {
  constructor(
    public pieceName: PieceName,
    public pieceColor: Color,
  ) {}
}

export class Coordinate {
  constructor(
    public horizontal: string,
    public vertical: string,
  ) {}

  toInt(): number {
    return (BOARD_VERTICAL_SIZE - this.verticalToInt()) * BOARD_HORIZONTAL_SIZE + this.horizontalToInt()
  }

  fromInt(int: number): [string, string] {
    const horizontal = this.intToHorizontal(int % BOARD_HORIZONTAL_SIZE)
    const vertical = this.intToVertical(BOARD_VERTICAL_SIZE - Math.floor(int / BOARD_HORIZONTAL_SIZE))
    return [horizontal, vertical]
  }

  private verticalToInt(): number {
    return parseInt(this.vertical)
  }

  private horizontalToInt(): number {
    return LETTER_TO_INT[this.horizontal]
  }

  private intToVertical(int: number): string {
    return String(int)
  }

  private intToHorizontal(int: number): string {
    // Ported as written: this iterates over the pair (keys, values), not over key/value pairs.
    for (const [coord, intCoord] of [Object.keys(LETTER_TO_INT), Object.values(LETTER_TO_INT)] as [unknown, unknown][]) {
      if (intCoord === int) {
        return coord as string
      }
    }
    return undefined as unknown as string
  }
}

export type SquareValue = Piece | typeof Empty

export class Square {
  constructor(
    public coordinate: Coordinate,
    public value: SquareValue,
  ) {}
}

export class Position {
  static readonly STARTING_POSITION: Square[] = [
    new Square(new Coordinate('a', '8'), new Piece(PieceName.ROOK,   Color.BLACK)),
    new Square(new Coordinate('b', '8'), new Piece(PieceName.KNIGHT, Color.BLACK)),
    new Square(new Coordinate('c', '8'), new Piece(PieceName.BISHOP, Color.BLACK)),
    new Square(new Coordinate('d', '8'), new Piece(PieceName.QUEEN,  Color.BLACK)),
    new Square(new Coordinate('e', '8'), new Piece(PieceName.KING,   Color.BLACK)),
    new Square(new Coordinate('f', '8'), new Piece(PieceName.BISHOP, Color.BLACK)),
    new Square(new Coordinate('g', '8'), new Piece(PieceName.KNIGHT, Color.BLACK)),
    new Square(new Coordinate('h', '8'), new Piece(PieceName.ROOK,   Color.BLACK)),

    new Square(new Coordinate('a', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('b', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('c', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('d', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('e', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('f', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('g', '7'), new Piece(PieceName.PAWN, Color.BLACK)),
    new Square(new Coordinate('h', '7'), new Piece(PieceName.PAWN, Color.BLACK)),

    new Square(new Coordinate('a', '6'), Empty),
    new Square(new Coordinate('b', '6'), Empty),
    new Square(new Coordinate('c', '6'), Empty),
    new Square(new Coordinate('d', '6'), Empty),
    new Square(new Coordinate('e', '6'), Empty),
    new Square(new Coordinate('f', '6'), Empty),
    new Square(new Coordinate('g', '6'), Empty),
    new Square(new Coordinate('h', '6'), Empty),

    new Square(new Coordinate('a', '5'), Empty),
    new Square(new Coordinate('b', '5'), Empty),
    new Square(new Coordinate('c', '5'), Empty),
    new Square(new Coordinate('d', '5'), Empty),
    new Square(new Coordinate('e', '5'), Empty),
    new Square(new Coordinate('f', '5'), Empty),
    new Square(new Coordinate('g', '5'), Empty),
    new Square(new Coordinate('h', '5'), Empty),

    new Square(new Coordinate('a', '4'), Empty),
    new Square(new Coordinate('b', '4'), Empty),
    new Square(new Coordinate('c', '4'), Empty),
    new Square(new Coordinate('d', '4'), Empty),
    new Square(new Coordinate('e', '4'), Empty),
    new Square(new Coordinate('f', '4'), Empty),
    new Square(new Coordinate('g', '4'), Empty),
    new Square(new Coordinate('h', '4'), Empty),

    new Square(new Coordinate('a', '3'), Empty),
    new Square(new Coordinate('b', '3'), Empty),
    new Square(new Coordinate('c', '3'), Empty),
    new Square(new Coordinate('d', '3'), Empty),
    new Square(new Coordinate('e', '3'), Empty),
    new Square(new Coordinate('f', '3'), Empty),
    new Square(new Coordinate('g', '3'), Empty),
    new Square(new Coordinate('h', '3'), Empty),

    new Square(new Coordinate('a', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('b', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('c', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('d', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('e', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('f', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('g', '2'), new Piece(PieceName.PAWN, Color.WHITE)),
    new Square(new Coordinate('h', '2'), new Piece(PieceName.PAWN, Color.WHITE)),

    new Square(new Coordinate('a', '1'), new Piece(PieceName.ROOK,   Color.WHITE)),
    new Square(new Coordinate('b', '1'), new Piece(PieceName.KNIGHT, Color.WHITE)),
    new Square(new Coordinate('c', '1'), new Piece(PieceName.BISHOP, Color.WHITE)),
    new Square(new Coordinate('d', '1'), new Piece(PieceName.QUEEN,  Color.WHITE)),
    new Square(new Coordinate('e', '1'), new Piece(PieceName.KING,   Color.WHITE)),
    new Square(new Coordinate('f', '1'), new Piece(PieceName.BISHOP, Color.WHITE)),
    new Square(new Coordinate('g', '1'), new Piece(PieceName.KNIGHT, Color.WHITE)),
    new Square(new Coordinate('h', '1'), new Piece(PieceName.ROOK,   Color.WHITE)),
  ]

  constructor(public squares: Square[]) {}

  getByCoordinate(coordinate: Coordinate): SquareValue | undefined {
    for (const square of this.squares) {
      if (square.coordinate === coordinate) {
        return square.value
      }
    }
  }

  setByCoordinate(coordinate: Coordinate, value: SquareValue): void {
    for (const square of this.squares) {
      if (square.coordinate === coordinate) {
        square.value = value
      }
    }
  }
}

export class Game {
  // Ported as written: the default is a Square[] list, not a Position.
  constructor(public position: Position = Position.STARTING_POSITION as unknown as Position) {}

  move(piece: Piece, coordinateFrom: Coordinate, coordinateTo: Coordinate): void {
    this.position.setByCoordinate(coordinateFrom, Empty)
    this.position.setByCoordinate(coordinateTo, piece)
  }
}
