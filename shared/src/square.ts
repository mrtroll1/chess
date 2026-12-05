/** File letter -> numeric index, for board arithmetic (e.g. FILE_INDEX.e === 5). */
export const FILE_INDEX = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 } as const
export type FileLetter = keyof typeof FILE_INDEX
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/** Algebraic name of a square, e.g. "e4". Used as the Board key and on the wire. */
export type SquareName = `${FileLetter}${Rank}`

/** Files a to h. */
export const FILES = Object.keys(FILE_INDEX) as FileLetter[]
/** Ranks 1 to 8 (White's back rank first). */
export const RANKS: readonly Rank[] = [1, 2, 3, 4, 5, 6, 7, 8]

export class Square {
  constructor(
    readonly file: FileLetter,
    readonly rank: Rank,
  ) {}

  static fromName(name: SquareName): Square {
    return new Square(name[0] as FileLetter, Number(name[1]) as Rank)
  }

  get name(): SquareName {
    return `${this.file}${this.rank}`
  }

  get fileIndex(): number {
    return FILE_INDEX[this.file]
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
}
