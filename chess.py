"""
How a chess game will go:

game = ChessGame() - sets up a board and draws it
game.move('white pawn', 'e2', 'e4') - checks if it's valid and mutates the board state
game.move('black pawn', 'e7', 'e5) - ...
...

"""

from enum import Enum
from typing import Union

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

class Coordinate():
    def __init__(self,  horizontal: str, vertical: str):
        self.horizontal = horizontal
        self.vertical = vertical

    def __eq__(self, other):
        if not isinstance(other, Coordinate):
            return NotImplemented
        return (self.horizontal, self.vertical) == (other.horizontal, other.vertical)

    def __hash__(self):
        return hash((self.horizontal, self.vertical))

class Piece():
    def __init__(self, piece_name: PieceName, piece_color: Color):
        self.piece_name = piece_name
        self.piece_color = piece_color

    def __eq__(self, other):
        if not isinstance(other, Piece):
            return NotImplemented
        return (self.piece_name, self.piece_color) == (other.piece_name, other.piece_color)

    def __hash__(self):
        return hash((self.piece_name, self.piece_color))

    def can_move(self, from_coordinate: Coordinate, to_coordinate: Coordinate):
        return True

class Empty(Enum):
    piece_name = '-'

type SquareValue = Union[Piece, Empty]

class Square():
    def __init__(self, coordinate: Coordinate, value: SquareValue):
        self.coordinate = coordinate
        self.value = value

    def __eq__(self, other):
        if not isinstance(other, Square):
            return NotImplemented
        return (self.coordinate, self.value) == (other.coordinate, other.value)

class Position():
    STARTING_POSITION_SQUARES = [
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

    def can_move(self, piece: Piece, coordinate_from: Coordinate, coordinate_to: Coordinate) -> bool:
        return self.get_by_coordinate(coordinate_from) == piece

STARTING_POSITION = Position(Position.STARTING_POSITION_SQUARES)

class ChessGame():
    ILLEGAL_MOVE_ERROR = f"That's an illegal move!"
    
    def __init__(self, position: Position = STARTING_POSITION):
        self.position = position

        draw_board(self.position)

    def move(self, piece: Piece, coordinate_from: Coordinate, coordinate_to: Coordinate):
        if not piece.can_move(coordinate_from, coordinate_to):
            print(ChessGame.ILLEGAL_MOVE_ERROR)

        if not self.position.can_move(piece, coordinate_from, coordinate_to):
            print(ChessGame.ILLEGAL_MOVE_ERROR)
        
        self.position.set_by_coordinate(coordinate_from, Empty)
        self.position.set_by_coordinate(coordinate_to, piece)

        draw_board(self.position)

def draw_board(position: Position):
    print('\n')

    rank = ''

    for index, square in enumerate(position.squares):
        rank += square.value.piece_name.value
        rank += '     '

        if (index + 1) % 8 == 0:
            print(rank)
            print('\n')
            rank = ''

if __name__ == "__main__":
    game = ChessGame()
    game.move(Piece(PieceName.PAWN, Color.WHITE), Coordinate('e', '2'), Coordinate('e', '4'))
    game.move(Piece(PieceName.PAWN, Color.BLACK), Coordinate('e', '7'), Coordinate('e', '5'))