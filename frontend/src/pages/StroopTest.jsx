import { useState, useEffect, useRef, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../utils/AuthContext'
import { testAPI } from '../services/api'
import './StroopTest.css'

const COLORS = ['rojo', 'azul', 'verde', 'amarillo']
const COLOR_MAP = {
  rojo: '#FF0000',
  azul: '#0000FF',
  verde: '#00FF00',
  amarillo: '#FFD700'
}

const ARROW_KEYS = {
  ArrowLeft: 0,
  ArrowUp: 1,
  ArrowRight: 2,
  ArrowDown: 3
}

function StroopTest() {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const [gameState, setGameState] = useState('intro') // intro, playing, finished
  const TIMER_DURATION = 45
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION)
  const timerRef = useRef(null)
  const resultsRef = useRef([])
  const gameStateRef = useRef('intro')

  const [word, setWord] = useState('')
  const [color, setColor] = useState('')
  const [startTime, setStartTime] = useState(null)

  const [results, setResults] = useState([])

  const generateQuestion = () => {
    const randomWord = COLORS[Math.floor(Math.random() * COLORS.length)]
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)]

    setWord(randomWord)
    setColor(randomColor)
    setStartTime(Date.now())
  }

  const handleAnswer = (answerIndex) => {
    if (gameStateRef.current !== 'playing') return

    const responseTime = (Date.now() - startTime) / 1000
    const correctAnswer = COLORS.indexOf(color)
    const isCorrect = answerIndex === correctAnswer

    const newResults = [...resultsRef.current, { correct: isCorrect, responseTime }]
    resultsRef.current = newResults
    setResults(newResults)
    generateQuestion()
  }

  const finishTest = async (allResults) => {
    gameStateRef.current = 'finished'
    setGameState('finished')
    clearInterval(timerRef.current)
    timerRef.current = null

    const totalCorrect = allResults.filter(r => r.correct).length
    const totalQuestions = allResults.length
    const avgResponseTime = totalQuestions > 0
      ? allResults.reduce((sum, r) => sum + r.responseTime, 0) / totalQuestions
      : 0

    const testResult = {
      total_time: TIMER_DURATION,
      correct_answers: totalCorrect,
      total_questions: totalQuestions,
      accuracy: totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0,
      phase_metrics: [{
        time: TIMER_DURATION,
        correct: totalCorrect,
        total: totalQuestions,
        accuracy: totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0
      }],
      avg_response_time: avgResponseTime
    }

    try {
      if (user) {
        await testAPI.submitAuthenticatedResult(testResult)
      } else {
        await testAPI.submitResult(testResult)
      }
    } catch (error) {
      console.error('Error submitting results:', error)
    }

  }

  const startTest = () => {
    resultsRef.current = []
    gameStateRef.current = 'playing'
    setResults([])
    setTimeLeft(TIMER_DURATION)
    setGameState('playing')
    generateQuestion()
  }

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameState === 'playing' && ARROW_KEYS.hasOwnProperty(e.key)) {
        e.preventDefault()
        handleAnswer(ARROW_KEYS[e.key])
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameState, startTime])

  useEffect(() => {
    if (gameState !== 'playing') return

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timerRef.current)
  }, [gameState])

  useEffect(() => {
    if (timeLeft === 0 && gameState === 'playing') {
      finishTest(resultsRef.current)
    }
  }, [timeLeft])

  if (gameState === 'intro') {
    return (
      <div className="stroop-test">
        <div className="intro">
          <h1>Test de Stroop</h1>
          <div className="instructions">
            <p>Tienes <strong>45 segundos</strong> para responder el mayor número de preguntas posible.</p>
            <p>Se mostrará una palabra de color. Debes identificar el <strong>color de la tinta</strong>, no la palabra escrita.</p>

            <h3>Controles:</h3>
            <div className="controls">
              <div className="control-item">
                <span className="key">←</span>
                <span className="color-label" style={{color: COLOR_MAP.rojo}}>Rojo</span>
              </div>
              <div className="control-item">
                <span className="key">↑</span>
                <span className="color-label" style={{color: COLOR_MAP.azul}}>Azul</span>
              </div>
              <div className="control-item">
                <span className="key">→</span>
                <span className="color-label" style={{color: COLOR_MAP.verde}}>Verde</span>
              </div>
              <div className="control-item">
                <span className="key">↓</span>
                <span className="color-label" style={{color: COLOR_MAP.amarillo}}>Amarillo</span>
              </div>
            </div>

            <button onClick={startTest} className="btn btn-primary btn-large">
              Comenzar
            </button>

            <button onClick={() => navigate('/')} className="btn btn-secondary">
              Volver
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === 'playing') {
    return (
      <div className="stroop-test">
        <div className="game-header">
          <div className="timer" style={{ color: timeLeft <= 10 ? '#dc3545' : 'inherit' }}>
            {timeLeft}s
          </div>
          <div className="question-count">Respondidas: {results.length}</div>
        </div>

        <div className="game-area">
          <div className="word-display" style={{ color: COLOR_MAP[color] }}>
            {word.toUpperCase()}
          </div>

          <div className="controls-reminder">
            <div className="control-item">
              <span className="key">←</span>
              <span className="color-label" style={{color: COLOR_MAP.rojo}}>Rojo</span>
            </div>
            <div className="control-item">
              <span className="key">↑</span>
              <span className="color-label" style={{color: COLOR_MAP.azul}}>Azul</span>
            </div>
            <div className="control-item">
              <span className="key">→</span>
              <span className="color-label" style={{color: COLOR_MAP.verde}}>Verde</span>
            </div>
            <div className="control-item">
              <span className="key">↓</span>
              <span className="color-label" style={{color: COLOR_MAP.amarillo}}>Amarillo</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === 'finished') {
    const totalCorrect = results.filter(r => r.correct).length
    const totalQuestions = results.length
    const accuracy = totalQuestions > 0 ? ((totalCorrect / totalQuestions) * 100).toFixed(2) : '0.00'
    const avgTime = totalQuestions > 0
      ? (results.reduce((sum, r) => sum + r.responseTime, 0) / totalQuestions).toFixed(2)
      : '0.00'

    return (
      <div className="stroop-test">
        <div className="results">
          <h1>¡Tiempo!</h1>
          <p className="test-duration">Respondiste en 45 segundos</p>

          <div className="summary">
            <div className="stat">
              <div className="stat-value">{totalCorrect}/{totalQuestions}</div>
              <div className="stat-label">Respuestas Correctas</div>
            </div>
            <div className="stat">
              <div className="stat-value">{accuracy}%</div>
              <div className="stat-label">Precisión</div>
            </div>
            <div className="stat">
              <div className="stat-value">{avgTime}s</div>
              <div className="stat-label">Tiempo Promedio</div>
            </div>
          </div>

          <div className="results-actions">
            <button onClick={startTest} className="btn btn-primary">
              Hacer de Nuevo
            </button>
            {user ? (
              <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
                Ver Historial
              </button>
            ) : (
              <button onClick={() => navigate('/register')} className="btn btn-secondary">
                Registrarse para Guardar Resultados
              </button>
            )}
            <button onClick={() => navigate('/')} className="btn btn-secondary">
              Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default StroopTest
