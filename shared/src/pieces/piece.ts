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

export interface PieceState {
  name: PieceName
  color: Color
}

export abstract class Piece {
  abstract readonly name: PieceName

  constructor(readonly color: Color) {}

  toJSON(): PieceState {
    return { name: this.name, color: this.color }
  }
}
