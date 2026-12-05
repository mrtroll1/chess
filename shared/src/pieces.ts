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
