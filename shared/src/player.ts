import type { Color, Piece } from './pieces/index.js'

export class Player {
  constructor(readonly color: Color) {}

  ownsPiece(piece: Piece): boolean {
    return piece.color === this.color
  }
}
