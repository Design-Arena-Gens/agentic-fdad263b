export default function GameInfo({ gameState }) {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: '20px',
      padding: '15px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      color: 'white'
    }}>
      {gameState.winner ? (
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          🎉 {gameState.winner.charAt(0).toUpperCase() + gameState.winner.slice(1)} Wins! 🎉
        </div>
      ) : (
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
          Current Turn: {gameState.currentPlayer.charAt(0).toUpperCase() + gameState.currentPlayer.slice(1)}
        </div>
      )}
    </div>
  )
}
