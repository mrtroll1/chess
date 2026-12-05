import type { Board, GameId, MoveRequest } from '@chess/shared'
import { useState } from 'react'
import { createGame, makeMove } from './api'
import { ChessBoard } from './components/ChessBoard'

function App() {
  const [game, setGame] = useState<{ id: GameId; board: Board } | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleCreateGame() {
    try {
      const id = crypto.randomUUID()
      setGame({ id, board: await createGame(id) })
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  async function handleMove(move: MoveRequest) {
    if (!game) return
    try {
      const board = await makeMove(game.id, move)
      setGame({ ...game, board })
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <main className="app">
      {game ? (
        <ChessBoard board={game.board} onMove={handleMove} />
      ) : (
        <button type="button" onClick={handleCreateGame}>
          Create game
        </button>
      )}
      {error && <p className="error">{error}</p>}
    </main>
  )
}

export default App
