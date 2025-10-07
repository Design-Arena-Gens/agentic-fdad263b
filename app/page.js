'use client'

import { useState } from 'react'
import ChessBoard from './components/ChessBoard'
import GameInfo from './components/GameInfo'

export default function Home() {
  const [gameState, setGameState] = useState({
    currentPlayer: 'white',
    selectedSquare: null,
    winner: null,
    moveHistory: []
  })

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '30px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '800px'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          marginTop: 0,
          marginBottom: '20px',
          fontSize: '2.5rem'
        }}>
          Chess Game
        </h1>
        <GameInfo gameState={gameState} />
        <ChessBoard gameState={gameState} setGameState={setGameState} />
      </div>
    </main>
  )
}
