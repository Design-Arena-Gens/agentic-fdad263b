export function initializeBoard() {
  const board = Array(8).fill(null).map(() => Array(8).fill(null))

  const backRow = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook']

  for (let col = 0; col < 8; col++) {
    board[0][col] = { type: backRow[col], color: 'black' }
    board[1][col] = { type: 'pawn', color: 'black' }
    board[6][col] = { type: 'pawn', color: 'white' }
    board[7][col] = { type: backRow[col], color: 'white' }
  }

  return board
}

export function isValidMove(board, fromRow, fromCol, toRow, toCol, playerColor) {
  if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false

  const piece = board[fromRow][fromCol]
  if (!piece || piece.color !== playerColor) return false

  const targetPiece = board[toRow][toCol]
  if (targetPiece && targetPiece.color === playerColor) return false

  const validMoves = getValidMovesForPiece(board, fromRow, fromCol, piece)
  return validMoves.some(move => move.row === toRow && move.col === toCol)
}

function getValidMovesForPiece(board, row, col, piece) {
  switch (piece.type) {
    case 'pawn':
      return getPawnMoves(board, row, col, piece.color)
    case 'rook':
      return getRookMoves(board, row, col, piece.color)
    case 'knight':
      return getKnightMoves(board, row, col, piece.color)
    case 'bishop':
      return getBishopMoves(board, row, col, piece.color)
    case 'queen':
      return getQueenMoves(board, row, col, piece.color)
    case 'king':
      return getKingMoves(board, row, col, piece.color)
    default:
      return []
  }
}

function getPawnMoves(board, row, col, color) {
  const moves = []
  const direction = color === 'white' ? -1 : 1
  const startRow = color === 'white' ? 6 : 1

  const newRow = row + direction
  if (newRow >= 0 && newRow < 8 && !board[newRow][col]) {
    moves.push({ row: newRow, col })

    if (row === startRow) {
      const doubleRow = row + (direction * 2)
      if (!board[doubleRow][col]) {
        moves.push({ row: doubleRow, col })
      }
    }
  }

  for (const colOffset of [-1, 1]) {
    const newCol = col + colOffset
    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const targetPiece = board[newRow][newCol]
      if (targetPiece && targetPiece.color !== color) {
        moves.push({ row: newRow, col: newCol })
      }
    }
  }

  return moves
}

function getRookMoves(board, row, col, color) {
  const moves = []
  const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]]

  for (const [dRow, dCol] of directions) {
    let newRow = row + dRow
    let newCol = col + dCol

    while (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const targetPiece = board[newRow][newCol]
      if (!targetPiece) {
        moves.push({ row: newRow, col: newCol })
      } else {
        if (targetPiece.color !== color) {
          moves.push({ row: newRow, col: newCol })
        }
        break
      }
      newRow += dRow
      newCol += dCol
    }
  }

  return moves
}

function getKnightMoves(board, row, col, color) {
  const moves = []
  const offsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1]
  ]

  for (const [dRow, dCol] of offsets) {
    const newRow = row + dRow
    const newCol = col + dCol

    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const targetPiece = board[newRow][newCol]
      if (!targetPiece || targetPiece.color !== color) {
        moves.push({ row: newRow, col: newCol })
      }
    }
  }

  return moves
}

function getBishopMoves(board, row, col, color) {
  const moves = []
  const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]]

  for (const [dRow, dCol] of directions) {
    let newRow = row + dRow
    let newCol = col + dCol

    while (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const targetPiece = board[newRow][newCol]
      if (!targetPiece) {
        moves.push({ row: newRow, col: newCol })
      } else {
        if (targetPiece.color !== color) {
          moves.push({ row: newRow, col: newCol })
        }
        break
      }
      newRow += dRow
      newCol += dCol
    }
  }

  return moves
}

function getQueenMoves(board, row, col, color) {
  return [...getRookMoves(board, row, col, color), ...getBishopMoves(board, row, col, color)]
}

function getKingMoves(board, row, col, color) {
  const moves = []
  const offsets = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1]
  ]

  for (const [dRow, dCol] of offsets) {
    const newRow = row + dRow
    const newCol = col + dCol

    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const targetPiece = board[newRow][newCol]
      if (!targetPiece || targetPiece.color !== color) {
        moves.push({ row: newRow, col: newCol })
      }
    }
  }

  return moves
}

export function movePiece(board, fromRow, fromCol, toRow, toCol) {
  const newBoard = board.map(row => [...row])
  newBoard[toRow][toCol] = newBoard[fromRow][fromCol]
  newBoard[fromRow][fromCol] = null
  return newBoard
}

export function isKingInCheck(board, kingRow, kingCol, kingColor) {
  const opponentColor = kingColor === 'white' ? 'black' : 'white'

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece && piece.color === opponentColor) {
        const moves = getValidMovesForPiece(board, row, col, piece)
        if (moves.some(move => move.row === kingRow && move.col === kingCol)) {
          return true
        }
      }
    }
  }

  return false
}

export function getAllValidMoves(board, fromRow, fromCol, playerColor) {
  const piece = board[fromRow][fromCol]
  if (!piece || piece.color !== playerColor) return []

  const possibleMoves = getValidMovesForPiece(board, fromRow, fromCol, piece)

  const validMoves = possibleMoves.filter(move => {
    const testBoard = movePiece(board, fromRow, fromCol, move.row, move.col)
    const kingPos = findKing(testBoard, playerColor)
    return !isKingInCheck(testBoard, kingPos.row, kingPos.col, playerColor)
  })

  return validMoves
}

function findKing(board, color) {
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
