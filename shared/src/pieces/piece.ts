import type { Square } from "../square.js";

export enum Color {
  White = 'WHITE',
  Black = 'BLACK',
}

export enum PieceType {
  Pawn = 'P',
  Rook = 'R',
  Knight = 'N',
  Bishop = 'B',
  Queen = 'Q',
  King = 'K',
}

export abstract class Piece {
  abstract readonly type: PieceType

  constructor(readonly color: Color) {}

  abstract squaresItCanReach(from: Square): Square[]
}
