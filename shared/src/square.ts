/** File letter -> numeric index, for board arithmetic (e.g. HorizontalIndex.e === 5). */
export const HorizontalIndex = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 } as const
export type File = keyof typeof HorizontalIndex
export type VerticalIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/** Algebraic name of a square, e.g. "e4". Used as the Board key and on the wire. */
export type SquareName = `${File}${VerticalIndex}`

/** Files left to right, from White's side. */
export const FILES = Object.keys(HorizontalIndex) as File[]
/** Ranks top to bottom, as the board is drawn (Black's back rank first). */
export const RANKS: readonly VerticalIndex[] = [8, 7, 6, 5, 4, 3, 2, 1]

export class Square {
  constructor(
    readonly file: File,
    readonly rank: VerticalIndex,
  ) {}

  static fromName(name: SquareName): Square {
    return new Square(name[0] as File, Number(name[1]) as VerticalIndex)
  }

  get name(): SquareName {
    return `${this.file}${this.rank}`
  }

  get fileIndex(): number {
    return HorizontalIndex[this.file]
  }

  isDark(): boolean {
    return (this.fileIndex + this.rank) % 2 === 0
  }

  equals(other: Square | null | undefined): boolean {
    return !!other && this.file === other.file && this.rank === other.rank
  }

  toString(): SquareName {
    return this.name
  }

  toJSON(): SquareName {
    return this.name
  }
}
