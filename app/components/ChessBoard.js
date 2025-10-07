'use client'

import { useState, useEffect } from 'react'
import { initializeBoard, isValidMove, movePiece, isKingInCheck, getAllValidMoves } from '../utils/chessLogic'

export default function ChessBoard({ gameState, setGameState }) {
  const [board, setBoard] = useState(initializeBoard())
  const [validMoves, setValidMoves] = useState([])

  const handleSquareClick = (row, col) => {
    if (gameState.winner) return

    const piece = board[row][col]

    if (gameState.selectedSquare === null) {
      if (piece && piece.color === gameState.currentPlayer) {
        const moves = getAllValidMoves(board, row, col, gameState.currentPlayer)
        setValidMoves(moves)
        setGameState(prev => ({ ...prev, selectedSquare: { row, col } }))
      }
    } else {
      const { row: fromRow, col: fromCol } = gameState.selectedSquare

      if (fromRow === row && fromCol === col) {
        setGameState(prev => ({ ...prev, selectedSquare: null }))
        setValidMoves([])
        return
      }

      const isValid = validMoves.some(move => move.row === row && move.col === col)

      if (isValid) {
        const newBoard = movePiece(board, fromRow, fromCol, row, col)
        setBoard(newBoard)

        const nextPlayer = gameState.currentPlayer === 'white' ? 'black' : 'white'
        const opponent = nextPlayer

        const kingPos = findKing(newBoard, opponent)
        const inCheck = isKingInCheck(newBoard, kingPos.row, kingPos.col, opponent)
        const hasValidMoves = hasAnyValidMoves(newBoard, opponent)

        let winner = null
        if (inCheck && !hasValidMoves) {
          winner = gameState.currentPlayer
        }

        setGameState({
          currentPlayer: nextPlayer,
          selectedSquare: null,
          winner,
          moveHistory: [...gameState.moveHistory, { from: { row: fromRow, col: fromCol }, to: { row, col } }]
        })
        setValidMoves([])
      } else {
        if (piece && piece.color === gameState.currentPlayer) {
          const moves = getAllValidMoves(board, row, col, gameState.currentPlayer)
          setValidMoves(moves)
          setGameState(prev => ({ ...prev, selectedSquare: { row, col } }))
        } else {
          setGameState(prev => ({ ...prev, selectedSquare: null }))
          setValidMoves([])
        }
      }
    }
  }

  const findKing = (board, color) => {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col]
        if (piece && piece.type === 'king' && piece.color === color) {
          return { row, col }
        }
      }
    }
    return null
  }

  const hasAnyValidMoves = (board, color) => {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col]
        if (piece && piece.color === color) {
          const moves = getAllValidMoves(board, row, col, color)
          if (moves.length > 0) return true
        }
      }
    }
    return false
  }

  const resetGame = () => {
    setBoard(initializeBoard())
    setGameState({
      currentPlayer: 'white',
      selectedSquare: null,
      winner: null,
      moveHistory: []
    })
    setValidMoves([])
  }

  const isSquareHighlighted = (row, col) => {
    return validMoves.some(move => move.row === row && move.col === col)
  }

  const isSquareSelected = (row, col) => {
    return gameState.selectedSquare &&
           gameState.selectedSquare.row === row &&
           gameState.selectedSquare.col === col
  }

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: 0,
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto',
        aspectRatio: '1',
        border: '3px solid #333',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0
            const isSelected = isSquareSelected(rowIndex, colIndex)
            const isHighlighted = isSquareHighlighted(rowIndex, colIndex)

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
                style={{
                  backgroundColor: isSelected
                    ? '#7dd3fc'
                    : isHighlighted
                    ? '#86efac'
                    : isLight
                    ? '#f0d9b5'
                    : '#b58863',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: 'clamp(24px, 5vw, 48px)',
                  transition: 'all 0.2s',
                  border: isSelected ? '2px solid #0284c7' : 'none',
                  position: 'relative'
                }}
              >
                {piece && (
                  <span style={{ userSelect: 'none' }}>
                    {getPieceSymbol(piece)}
                  </span>
                )}
                {isHighlighted && !piece && (
                  <div style={{
                    width: '30%',
                    height: '30%',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 200, 0, 0.4)'
                  }} />
                )}
              </div>
            )
          })
        )}
      </div>
      <button
        onClick={resetGame}
        style={{
          display: 'block',
          margin: '20px auto 0',
          padding: '12px 32px',
          fontSize: '16px',
          fontWeight: 'bold',
          color: 'white',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'transform 0.2s',
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      >
        Reset Game
      </button>
    </div>
  )
}

function getPieceSymbol(piece) {
  const symbols = {
    white: {
      king: '♔',
      queen: '♕',
      rook: '♖',
      bishop: '♗',
      knight: '♘',
      pawn: '♙'
    },
    black: {
      king: '♚',
      queen: '♛',
      rook: '♜',
      bishop: '♝',
      knight: '♞',
      pawn: '♟'
    }
  }
  return symbols[piece.color][piece.type]
}
