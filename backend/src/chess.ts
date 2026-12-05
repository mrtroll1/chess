/*
How a chess game will go:

game = new ChessGame() - sets up a board and draws it
game.move('white pawn', 'e2', 'e4') - checks if it's valid and mutates the board state
game.move('black pawn', 'e7', 'e5) - ...
...
*/

import { pathToFileURL } from 'node:url'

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

export class Coordinate {
  constructor(
    public horizontal: string,
    public vertical: string,
  ) {}

  equals(other: unknown): boolean {
    if (!(other instanceof Coordinate)) {
      return false
    }
    return this.horizontal === other.horizontal && this.vertical === other.vertical
  }
}

export class Piece {
  constructor(
    public pieceName: PieceName,
    public pieceColor: Color,
  ) {}

  equals(other: unknown): boolean {
    if (!(other instanceof Piece)) {
      return false
    }
    return this.pieceName === other.pieceName && this.pieceColor === other.pieceColor
  }

  canMove(fromCoordinate: Coordinate, toCoordinate: Coordinate): boolean {
    return true
  }
}

export const Empty = { pieceName: '-' } as const

export type SquareValue = Piece | typeof Empty

export class Square {
  constructor(
    public coordinate: Coordinate,
    public value: SquareValue,
  ) {}

  equals(other: unknown): boolean {
    if (!(other instanceof Square)) {
      return false
    }
    const valuesEqual =
      this.value instanceof Piece ? this.value.equals(other.value) : this.value === other.value
    return this.coordinate.equals(other.coordinate) && valuesEqual
  }
}

export class Position {
  static readonly STARTING_POSITION_SQUARES: Square[] = [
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
      if (square.coordinate.equals(coordinate)) {
        return square.value
      }
    }
  }

  setByCoordinate(coordinate: Coordinate, value: SquareValue): void {
    for (const square of this.squares) {
      if (square.coordinate.equals(coordinate)) {
        square.value = value
      }
    }
  }

  canMove(piece: Piece, coordinateFrom: Coordinate, coordinateTo: Coordinate): boolean {
    return piece.equals(this.getByCoordinate(coordinateFrom))
  }
}

export const STARTING_POSITION = new Position(Position.STARTING_POSITION_SQUARES)

export class ChessGame {
  static readonly ILLEGAL_MOVE_ERROR = "That's an illegal move!"

  constructor(public position: Position = STARTING_POSITION) {
    drawBoard(this.position)
  }

  move(piece: Piece, coordinateFrom: Coordinate, coordinateTo: Coordinate): void {
    if (!piece.canMove(coordinateFrom, coordinateTo)) {
      console.log(ChessGame.ILLEGAL_MOVE_ERROR)
    }

    if (!this.position.canMove(piece, coordinateFrom, coordinateTo)) {
      console.log(ChessGame.ILLEGAL_MOVE_ERROR)
    }

    this.position.setByCoordinate(coordinateFrom, Empty)
    this.position.setByCoordinate(coordinateTo, piece)

    drawBoard(this.position)
  }
}

export function drawBoard(position: Position): void {
  console.log('\n')

  let rank = ''

  position.squares.forEach((square, index) => {
    rank += square.value.pieceName
    rank += '     '

    if ((index + 1) % 8 === 0) {
      console.log(rank)
      console.log('\n')
      rank = ''
    }
  })
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const game = new ChessGame()
  game.move(new Piece(PieceName.PAWN, Color.WHITE), new Coordinate('e', '2'), new Coordinate('e', '4'))
  game.move(new Piece(PieceName.PAWN, Color.BLACK), new Coordinate('e', '7'), new Coordinate('e', '5'))
}
