import { Color, type Piece, PieceType } from '@chess/shared'
import type { ReactNode } from 'react'

/** Every piece stands on the same base. Drawn on a 100×100 grid. */
const BASE = <rect className="body" x="22" y="80" width="56" height="10" rx="3" />

const SHAPES: Record<PieceType, ReactNode> = {
  [PieceType.Pawn]: (
    <>
      <path className="body" d="M40 48 C40 62 32 70 30 80 L70 80 C68 70 60 62 60 48 Z" />
      <rect className="body" x="38" y="42" width="24" height="7" rx="3" />
      <circle className="body" cx="50" cy="28" r="12" />
    </>
  ),
  [PieceType.Rook]: (
    <>
      <path className="body" d="M34 36 L66 36 L68 74 L32 74 Z" />
      <path
        className="body"
        d="M28 16 L38 16 L38 24 L45 24 L45 16 L55 16 L55 24 L62 24 L62 16 L72 16 L72 36 L28 36 Z"
      />
      <rect className="body" x="28" y="73" width="44" height="8" rx="2" />
    </>
  ),
  [PieceType.Knight]: (
    <>
      <path
        className="body"
        d="M34 80 L72 80 C75 62 73 40 63 26 C57 18 51 16 47 10 L42 21 C34 25 26 35 21 46 C19 53 24 59 31 56 L41 50 C45 51 46 55 42 61 C37 67 34 73 34 80 Z"
      />
      <path className="detail-line" d="M60 30 C66 42 68 56 66 72" />
      <circle className="detail" cx="43" cy="31" r="3" />
    </>
  ),
  [PieceType.Bishop]: (
    <>
      <path className="body" d="M42 64 C42 70 34 74 32 80 L68 80 C66 74 58 70 58 64 Z" />
      <path className="body" d="M50 19 C64 30 66 46 58 58 L42 58 C34 46 36 30 50 19 Z" />
      <rect className="body" x="38" y="57" width="24" height="7" rx="3" />
      <circle className="body" cx="50" cy="14" r="5" />
      <path className="detail-line" d="M55 31 L46 43" />
    </>
  ),
  [PieceType.Queen]: (
    <>
      <path className="body" d="M24 31 L34 60 L36 23 L45 58 L50 19 L55 58 L64 23 L66 60 L76 31 L70 71 L30 71 Z" />
      <circle className="body" cx="24" cy="27" r="5" />
      <circle className="body" cx="36" cy="19" r="5" />
      <circle className="body" cx="50" cy="14" r="5" />
      <circle className="body" cx="64" cy="19" r="5" />
      <circle className="body" cx="76" cy="27" r="5" />
      <rect className="body" x="28" y="70" width="44" height="11" rx="3" />
    </>
  ),
  [PieceType.King]: (
    <>
      <path
        className="body"
        d="M30 68 C21 55 22 38 34 36 C42 35 48 40 50 47 C52 40 58 35 66 36 C78 38 79 55 70 68 Z"
      />
      <path
        className="body"
        d="M46 6 L54 6 L54 14 L62 14 L62 22 L54 22 L54 34 L46 34 L46 22 L38 22 L38 14 L46 14 Z"
      />
      <rect className="body" x="28" y="67" width="44" height="14" rx="3" />
    </>
  ),
}

const COLOR_CLASS: Record<Color, string> = {
  [Color.White]: 'piece-white',
  [Color.Black]: 'piece-black',
}

export function ChessPiece({ piece }: { piece: Piece }) {
  return (
    <svg className={`chess-piece ${COLOR_CLASS[piece.color]}`} viewBox="0 0 100 100" aria-hidden="true">
      {SHAPES[piece.type]}
      {BASE}
    </svg>
  )
}
