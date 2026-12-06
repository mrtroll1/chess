export enum Color {
  White = 'WHITE',
  Black = 'BLACK',
}

export const OPPONENT: Record<Color, Color> = {
  [Color.White]: Color.Black,
  [Color.Black]: Color.White,
}
