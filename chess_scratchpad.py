"""
How a chess game will go:

game = new ChessGame() - sets up a board and draws it
game.move('white pawn', 'e2', 'e4') - checks if it's valid and mutates the board state
game.move('black pawn', 'e7', 'e5) - ...
...

"""

from enum import Enum
from typing import Union

BOARD_VERTICAL_SIZE = 8
BOARD_HORIZONTAL_SIZE = 8

LETTER_TO_INT = {
    'a': 1,
    'b': 2,
    'c': 3,
    'd': 4, 
    'e': 5,
    'f': 6,
    'g': 7,
    'h': 8, 
}

class PieceName(Enum):
    PAWN = 'P'
    ROOK = 'R'
    KNIGHT = 'N'
    BISHOP = 'B'
    QUEEN = 'Q'
    KING = 'K'

class Color(Enum):
    WHITE = 'WHITE'
    BLACK = 'BLACK'

class Empty:
    pass

class Piece():
    def __init__(self, piece_name: PieceName, piece_color: Color):
        self.piece_name = piece_name
        self.piece_color = piece_color

class Coordinate():
    def __init__(self,  horizontal: str, vertical: str):
        self.horizontal = horizontal
        self.vertical = vertical

    def to_int(self):
        return (BOARD_VERTICAL_SIZE - self._vertical_to_int()) * BOARD_HORIZONTAL_SIZE + self._horizontal_to_int()

    def from_int(self, int) -> tuple[str, str]:
        horizontal = self._int_to_horizontal(int % BOARD_HORIZONTAL_SIZE)
        vertical = self._int_to_vertical(BOARD_VERTICAL_SIZE - (int // BOARD_HORIZONTAL_SIZE))
        return horizontal, vertical

    def _vertical_to_int(self) -> int:
        return int(self.vertical)

    def _horizontal_to_int(self) -> int:
        return LETTER_TO_INT[self.horizontal]

    def _int_to_vertical(self, int) -> str:
        return str(int)

    def _int_to_horizontal(self, int) -> str:
        for coord, int_coord in (LETTER_TO_INT.keys(), LETTER_TO_INT.values()):
            if int_coord == int:
                return coord

type SquareValue = Union[Piece, Empty]

class Square():
    def __init__(self, coordinate: Coordinate, value: SquareValue):
        self.coordinate = coordinate
        self.value = value

class Position():
    STARTING_POSITION = [
        Square(Coordinate('a', '8'), Piece(PieceName.ROOK,   Color.BLACK)),
        Square(Coordinate('b', '8'), Piece(PieceName.KNIGHT, Color.BLACK)),
        Square(Coordinate('c', '8'), Piece(PieceName.BISHOP, Color.BLACK)),
        Square(Coordinate('d', '8'), Piece(PieceName.QUEEN,  Color.BLACK)),
        Square(Coordinate('e', '8'), Piece(PieceName.KING,   Color.BLACK)),
        Square(Coordinate('f', '8'), Piece(PieceName.BISHOP, Color.BLACK)),
        Square(Coordinate('g', '8'), Piece(PieceName.KNIGHT, Color.BLACK)),
        Square(Coordinate('h', '8'), Piece(PieceName.ROOK,   Color.BLACK)),

        Square(Coordinate('a', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('b', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('c', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('d', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('e', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('f', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('g', '7'), Piece(PieceName.PAWN, Color.BLACK)),
        Square(Coordinate('h', '7'), Piece(PieceName.PAWN, Color.BLACK)),

        Square(Coordinate('a', '6'), Empty),
        Square(Coordinate('b', '6'), Empty),
        Square(Coordinate('c', '6'), Empty),
        Square(Coordinate('d', '6'), Empty),
        Square(Coordinate('e', '6'), Empty),
        Square(Coordinate('f', '6'), Empty),
        Square(Coordinate('g', '6'), Empty),
        Square(Coordinate('h', '6'), Empty),

        Square(Coordinate('a', '5'), Empty),
        Square(Coordinate('b', '5'), Empty),
        Square(Coordinate('c', '5'), Empty),
        Square(Coordinate('d', '5'), Empty),
        Square(Coordinate('e', '5'), Empty),
        Square(Coordinate('f', '5'), Empty),
        Square(Coordinate('g', '5'), Empty),
        Square(Coordinate('h', '5'), Empty),

        Square(Coordinate('a', '4'), Empty),
        Square(Coordinate('b', '4'), Empty),
        Square(Coordinate('c', '4'), Empty),
        Square(Coordinate('d', '4'), Empty),
        Square(Coordinate('e', '4'), Empty),
        Square(Coordinate('f', '4'), Empty),
        Square(Coordinate('g', '4'), Empty),
        Square(Coordinate('h', '4'), Empty),

        Square(Coordinate('a', '3'), Empty),
        Square(Coordinate('b', '3'), Empty),
        Square(Coordinate('c', '3'), Empty),
        Square(Coordinate('d', '3'), Empty),
        Square(Coordinate('e', '3'), Empty),
        Square(Coordinate('f', '3'), Empty),
        Square(Coordinate('g', '3'), Empty),
        Square(Coordinate('h', '3'), Empty),

        Square(Coordinate('a', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('b', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('c', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('d', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('e', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('f', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('g', '2'), Piece(PieceName.PAWN, Color.WHITE)),
        Square(Coordinate('h', '2'), Piece(PieceName.PAWN, Color.WHITE)),

        Square(Coordinate('a', '1'), Piece(PieceName.ROOK,   Color.WHITE)),
        Square(Coordinate('b', '1'), Piece(PieceName.KNIGHT, Color.WHITE)),
        Square(Coordinate('c', '1'), Piece(PieceName.BISHOP, Color.WHITE)),
        Square(Coordinate('d', '1'), Piece(PieceName.QUEEN,  Color.WHITE)),
        Square(Coordinate('e', '1'), Piece(PieceName.KING,   Color.WHITE)),
        Square(Coordinate('f', '1'), Piece(PieceName.BISHOP, Color.WHITE)),
        Square(Coordinate('g', '1'), Piece(PieceName.KNIGHT, Color.WHITE)),
        Square(Coordinate('h', '1'), Piece(PieceName.ROOK,   Color.WHITE)),
    ]

    def __init__(self, squares: list[Square]):
        self.squares = squares

    def get_by_coordinate(self, coordinate: Coordinate) -> SquareValue:
        for square in self.squares:
            if square.coordinate == coordinate:
                return square.value

    def set_by_coordinate(self, coordinate: Coordinate, value: SquareValue):
        for square in self.squares:
            if square.coordinate == coordinate:
                square.value = value
        

class Game():
    def __init__(self, position: Position = Position.STARTING_POSITION):
        self.position = position

    def move(self, piece: Piece, coordinate_from: Coordinate, coordinate_to: Coordinate):
        self.position.set_by_coordinate(coordinate_from, Empty)
        self.position.set_by_coordinate(coordinate_to, piece)

