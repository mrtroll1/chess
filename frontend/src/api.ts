import {
  type ApiError,
  type Board,
  type BoardJSON,
  boardFromJSON,
  type Game,
  type GameId,
  type MoveRequest,
} from '@chess/shared'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, init)
  const body: unknown = await res.json()
  if (!res.ok) {
    throw new Error((body as ApiError).error)
  }
  return body as T
}

export async function createGame(id: GameId): Promise<Board> {
  const game = await request<Game>(`/game/${id}/create`, { method: 'POST' })
  return boardFromJSON(game.board)
}

export async function makeMove(id: GameId, move: MoveRequest): Promise<Board> {
  const state = await request<BoardJSON>(`/game/${id}/position/move`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(move),
  })
  return boardFromJSON(state)
}

export async function getPosition(id: GameId): Promise<Board> {
  return boardFromJSON(await request<BoardJSON>(`/game/${id}/position/current`))
}
