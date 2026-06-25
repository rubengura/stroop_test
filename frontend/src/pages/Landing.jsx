import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../utils/AuthContext'
import './Landing.css'

function Landing() {
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)

  return (
    <div className="landing">
      <div className="landing-header">
        <h1>Test de Stroop</h1>
        <div className="auth-buttons">
          {user ? (
            <>
              <span>Hola, {user.username}</span>
              <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
                Mi Perfil
              </button>
              <button onClick={logout} className="btn btn-secondary">
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="btn btn-secondary">
                Iniciar Sesión
              </button>
              <button onClick={() => navigate('/register')} className="btn btn-primary">
                Registrarse
              </button>
            </>
          )}
        </div>
      </div>

      <div className="landing-content">
        <div className="info-section">
          <h2>¿Qué es el Test de Stroop?</h2>
          <p>
            El test de Stroop es una prueba psicológica que mide la capacidad de atención selectiva
            y el control inhibitorio. Se te presentarán palabras de colores escritas en diferentes
            colores de tinta, y deberás identificar el color de la tinta, no la palabra escrita.
          </p>

          <h3>¿Cómo funciona?</h3>
          <ul>
            <li>Se mostrarán palabras de colores en la pantalla</li>
            <li>Usa las flechas del teclado para seleccionar el color de la tinta</li>
            <li>Intenta responder lo más rápido y preciso posible</li>
            <li>Al final verás tu puntuación y tiempos de respuesta</li>
          </ul>

          <h3>Controles:</h3>
          <div className="controls-info">
            <p><strong>←</strong> Flecha Izquierda</p>
            <p><strong>↑</strong> Flecha Arriba</p>
            <p><strong>→</strong> Flecha Derecha</p>
            <p><strong>↓</strong> Flecha Abajo</p>
          </div>
        </div>

        <div className="cta-section">
          <button onClick={() => navigate('/test')} className="btn btn-primary btn-large">
            Comenzar Test
          </button>
          {!user && (
            <p className="cta-note">
              Puedes hacer el test sin registrarte, pero si quieres guardar tu historial de resultados,
              <button onClick={() => navigate('/register')} className="link-button">
                regístrate aquí
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Landing
