import type { Board } from '../board.js'
import { Color } from '../color.js'
import { PieceType } from '../pieces/index.js'
import { type FileLetter, type RankNumber, Square } from '../square.js'
import { Move, type MoveContext } from './move.js'

type CastlingSide = 'kingside' | 'queenside'

const HOME_RANK: Record<Color, RankNumber> = {
  [Color.White]: 1,
  [Color.Black]: 8,
}

const KING_START_FILE: FileLetter = 'e'

const ROOK_START_FILE: Record<CastlingSide, FileLetter> = {
  kingside: 'h',
  queenside: 'a',
}

const ROOK_TARGET_FILE: Record<CastlingSide, FileLetter> = {
  kingside: 'f',
  queenside: 'd',
}

const FILE_STEP: Record<CastlingSide, number> = {
  kingside: 1,
  queenside: -1,
}

export class CastlingMove extends Move {
  get side(): CastlingSide {
    if (this.to.fileIndex > this.from.fileIndex) {
      return 'kingside'
    }
    return 'queenside'
  }

  get rookFrom(): Square {
    return new Square(ROOK_START_FILE[this.side], this.from.rank)
  }

  get rookTo(): Square {
    return new Square(ROOK_TARGET_FILE[this.side], this.from.rank)
  }

  apply(board: Board): void {
    super.apply(board)
    new Move(this.rookFrom, this.rookTo).apply(board)
  }

  protected canBePlayed({ piece, board, player, history }: MoveContext): boolean {
    if (!this.from.equals(new Square(KING_START_FILE, HOME_RANK[piece.color]))) {
      return false
    }

    const rook = board.pieceAt(this.rookFrom)
    if (rook === null || rook.type !== PieceType.Rook || !player.ownsPiece(rook)) {
      return false
    }

    if (history.some((move) => this.involvesKingOrRook(move))) {
      return false
    }

    if (this.squaresBetweenKingAndRook().some((square) => board.pieceAt(square) !== null)) {
      return false
    }

    const attacked = player.opponent.squaresItAttacks(board)
    return !attacked.some((square) => square.equals(this.from) || square.equals(this.rookTo))
  }

  private involvesKingOrRook(move: Move): boolean {
    return move.from.equals(this.from) || move.from.equals(this.rookFrom) || move.to.equals(this.rookFrom)
  }

  private squaresBetweenKingAndRook(): Square[] {
    const squares: Square[] = []
    let square = this.from.offset(FILE_STEP[this.side], 0)
    while (square !== null && !square.equals(this.rookFrom)) {
      squares.push(square)
      square = square.offset(FILE_STEP[this.side], 0)
    }
    return squares
  }
}
