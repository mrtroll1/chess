import type { ApiError, Board, Game, GameId, MoveRequest } from '@chess/shared'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, init)
  const body: unknown = await res.json()
  if (!res.ok) {
    throw new Error((body as ApiError).error)
  }
  return body as T
}

export function createGame(id: GameId): Promise<Game> {
  return request(`/game/${id}/create`, { method: 'POST' })
}

export function makeMove(id: GameId, move: MoveRequest): Promise<Board> {
  return request(`/game/${id}/position/move`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(move),
  })
}

export function getPosition(id: GameId): Promise<Board> {
  return request(`/game/${id}/position/current`)
}
