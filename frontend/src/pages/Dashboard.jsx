import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../utils/AuthContext'
import { userAPI } from '../services/api'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)
  const [stats, setStats] = useState(null)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    loadDashboardData()
  }, [user, navigate])

  const loadDashboardData = async () => {
    try {
      const [statsData, resultsData] = await Promise.all([
        userAPI.getStats(),
        userAPI.getResults()
      ])

      setStats(statsData)
      setResults(resultsData)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (loading) {
    return <div className="dashboard">Cargando...</div>
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Mi Perfil</h1>
        <div className="header-actions">
          <button onClick={() => navigate('/test')} className="btn btn-primary">
            Hacer Test
          </button>
          <button onClick={() => navigate('/')} className="btn btn-secondary">
            Inicio
          </button>
          <button onClick={handleLogout} className="btn btn-secondary">
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="user-info">
        <h2>Hola, {user?.username}!</h2>
        <p>{user?.email}</p>
      </div>

      {stats && stats.total_tests > 0 ? (
        <>
          <div className="stats-section">
            <h2>Estadísticas Generales</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{stats.total_tests}</div>
                <div className="stat-label">Tests Realizados</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.average_accuracy}%</div>
                <div className="stat-label">Precisión Promedio</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.best_accuracy}%</div>
                <div className="stat-label">Mejor Precisión</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.average_time}s</div>
                <div className="stat-label">Tiempo Promedio</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.fastest_time}s</div>
                <div className="stat-label">Tiempo Más Rápido</div>
              </div>
            </div>
          </div>

          <div className="results-section">
            <h2>Historial de Tests</h2>
            <div className="results-table">
              {results.map((result, index) => (
                <div key={result.id} className="result-row">
                  <div className="result-header">
                    <span className="result-number">Test #{results.length - index}</span>
                    <span className="result-date">
                      {new Date(result.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>

                  <div className="result-summary">
                    <div className="result-stat">
                      <span className="label">Precisión:</span>
                      <span className="value">{result.accuracy.toFixed(2)}%</span>
                    </div>
                    <div className="result-stat">
                      <span className="label">Correctas:</span>
                      <span className="value">{result.correct_answers}/{result.total_questions}</span>
                    </div>
                    <div className="result-stat">
                      <span className="label">Tiempo Total:</span>
                      <span className="value">{result.total_time.toFixed(2)}s</span>
                    </div>
                    <div className="result-stat">
                      <span className="label">Tiempo Promedio:</span>
                      <span className="value">{result.avg_response_time.toFixed(2)}s</span>
                    </div>
                  </div>

                  <div className="phase-metrics">
                    <h4>Resumen:</h4>
                    <div className="phases-grid">
                      {result.phase_metrics.map((phase, idx) => (
                        <div key={idx} className="phase-metric">
                          <div className="phase-details">
                            <span>Precisión: {phase.accuracy.toFixed(2)}%</span>
                            <span>Tiempo: {phase.time.toFixed(2)}s</span>
                            <span>Correctas: {phase.correct}/{phase.total}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="no-results">
          <h2>Aún no has realizado ningún test</h2>
          <p>¡Comienza ahora y mide tu capacidad de atención selectiva!</p>
          <button onClick={() => navigate('/test')} className="btn btn-primary btn-large">
            Hacer mi Primer Test
          </button>
        </div>
      )}
    </div>
  )
}

export default Dashboard
